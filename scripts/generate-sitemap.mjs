
import {
  readFile,
  writeFile,
  readdir,
  unlink
} from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;
const SITE_URL = "https://boisroyal.net";

const ROOT_DIR = fileURLToPath(new URL("../", import.meta.url));

const TEMPLATE_PATH = path.join(ROOT_DIR, "produit.html");
const SITEMAP_PATH = path.join(ROOT_DIR, "sitemap.xml");

const GENERATED_MARKER = "<!-- BOISROYAL GENERATED PRODUCT PAGE -->";

if (!SUPABASE_URL || !SUPABASE_KEY) {
  throw new Error("Les variables Supabase sont absentes.");
}

const escapeHtml = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const escapeXml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

const cleanText = (value) =>
  String(value ?? "").replace(/\s+/g, " ").trim();

const truncate = (value, maxLength) => {
  const text = cleanText(value);

  if (text.length <= maxLength) return text;

  return text.slice(0, maxLength - 1).trimEnd() + "…";
};

const absoluteImageUrl = (image) => {
  if (!image) return "";

  if (/^https?:\/\//i.test(image)) {
    return image;
  }

  return `${SITE_URL}/${String(image).replace(/^\/+/, "")}`;
};

const replaceMeta = (html, attribute, key, content) => {
  const escapedContent = escapeHtml(content);
  const pattern = new RegExp(
    `<meta\\s+${attribute}=["']${key}["'][^>]*>`,
    "i"
  );

  const replacement =
    `<meta ${attribute}="${key}" content="${escapedContent}">`;

  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }

  return html.replace("</head>", `  ${replacement}\n</head>`);
};

const removeMeta = (html, attribute, key) => {
  const pattern = new RegExp(
    `<meta\\s+${attribute}=["']${key}["'][^>]*>\\s*`,
    "i"
  );

  return html.replace(pattern, "");
};

const setElementContent = (html, id, content) => {
  const openingTagPattern = new RegExp(
    `<([a-z][a-z0-9:-]*)\\b(?=[^>]*\\bid=["']${id}["'])[^>]*>`,
    "i"
  );

  const match = openingTagPattern.exec(html);

  if (!match) {
    throw new Error(`Élément HTML introuvable : #${id}`);
  }

  const tagName = match[1];
  const closingTag = `</${tagName}>`;
  const closingIndex = html.indexOf(
    closingTag,
    match.index + match[0].length
  );

  if (closingIndex === -1) {
    throw new Error(`Balise fermante introuvable pour : #${id}`);
  }

  const start = match.index + match[0].length;

  return (
    html.slice(0, start) +
    escapeHtml(content) +
    html.slice(closingIndex)
  );
};

const setHidden = (html, id, hidden) => {
  const pattern = new RegExp(
    `(<[a-z][^>]*\\bid=["']${id}["'][^>]*)(>)`,
    "i"
  );

  if (!pattern.test(html)) {
    throw new Error(`Élément HTML introuvable : #${id}`);
  }

  return html.replace(pattern, (_, opening, closing) => {
    const cleanOpening = opening.replace(
      /\s+hidden(?:=["'][^"']*["'])?/i,
      ""
    );

    return `${cleanOpening}${hidden ? " hidden" : ""}${closing}`;
  });
};

// Insérer la vraie image directement dans le HTML.
const setProductImage = (html, imageUrl, altText) => {
  const pattern = /<img\b(?=[^>]*\bid=["']productImage["'])[^>]*>/i;

  if (!pattern.test(html)) {
    throw new Error("Image du produit introuvable : #productImage");
  }

  return html.replace(pattern, (tag) => {
    const setAttribute = (source, name, value) => {
      const escapedValue = escapeHtml(value);
      const attributePattern = new RegExp(
        `\\s+${name}=["'][^"']*["']`,
        "i"
      );

      const replacement = ` ${name}="${escapedValue}"`;

      if (attributePattern.test(source)) {
        return source.replace(attributePattern, replacement);
      }

      return source.replace(/\s*\/?>$/, (ending) => {
        return `${replacement}${ending}`;
      });
    };

    let updatedTag = tag;

    updatedTag = setAttribute(updatedTag, "src", imageUrl);
    updatedTag = setAttribute(updatedTag, "alt", altText);
    updatedTag = setAttribute(updatedTag, "loading", "eager");
    updatedTag = setAttribute(updatedTag, "decoding", "async");

    return updatedTag;
  });
};

const endpoint = new URL(`${SUPABASE_URL}/rest/v1/br_products`);

endpoint.search = new URLSearchParams({
  select: "id,name,slug,category,description,price,unit,stock_quantity,image_url,created_at",
  is_active: "eq.true",
  order: "created_at.desc"
}).toString();

const response = await fetch(endpoint, {
  headers: {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    Accept: "application/json"
  }
});

if (!response.ok) {
  throw new Error(
    `Erreur Supabase (${response.status}) : ${await response.text()}`
  );
}

const products = await response.json();

const template = await readFile(TEMPLATE_PATH, "utf8");

const today = new Date().toISOString().slice(0, 10);

const urls = [
  {
    loc: `${SITE_URL}/`,
    lastmod: today,
    priority: "1.0"
  },
  {
    loc: `${SITE_URL}/bois-de-chauffage.html`,
    lastmod: today,
    priority: "0.9"
  },
  {
    loc: `${SITE_URL}/charbon-de-bois.html`,
    lastmod: today,
    priority: "0.9"
  }
];

const generatedFiles = new Set();
let generatedCount = 0;

for (const product of products) {
  if (!product.slug || !product.name) {
    console.warn("Produit ignoré : nom ou slug manquant.");
    continue;
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(product.slug)) {
    console.warn(`Slug ignoré car invalide : ${product.slug}`);
    continue;
  }

  const filename = `produit-${product.slug}.html`;
  const pageUrl = `${SITE_URL}/${filename}`;
  const filePath = path.join(ROOT_DIR, filename);

  const name = cleanText(product.name);
  const description = cleanText(product.description) ||
    `Découvrez ${name} chez BoisRoyal et demandez votre devis gratuit.`;

  const title = truncate(`${name} | BoisRoyal`, 65);
  const metaDescription = truncate(
    `${description} Demandez votre devis chez BoisRoyal.`,
    155
  );

  const imageUrl = absoluteImageUrl(product.image_url);

  const lastmod = product.created_at
    ? new Date(product.created_at).toISOString().slice(0, 10)
    : today;

  let html = template;

  // Marqueur permettant d'identifier les pages générées.
  html = html.replace(
    /<!doctype html[^>]*>/i,
    (doctype) => `${doctype}\n${GENERATED_MARKER}`
  );

  // Référencement statique.
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(title)}</title>`
  );

  html = replaceMeta(html, "name", "description", metaDescription);
  html = replaceMeta(html, "property", "og:title", title);
  html = replaceMeta(html, "property", "og:description", metaDescription);
  html = replaceMeta(html, "property", "og:url", pageUrl);
  html = replaceMeta(html, "name", "twitter:title", title);
  html = replaceMeta(html, "name", "twitter:description", metaDescription);

  html = html.replace(
    /<link\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${pageUrl}">`
  );

  if (imageUrl) {
    html = replaceMeta(html, "property", "og:image", imageUrl);
    html = replaceMeta(html, "name", "twitter:image", imageUrl);
  } else {
    html = removeMeta(html, "property", "og:image");
    html = removeMeta(html, "name", "twitter:image");
  }

  // Contenu visible dès le chargement HTML.
  html = setElementContent(html, "productName", name);
  html = setElementContent(html, "productDescription", description);

  // Image réelle du produit, intégrée dans le HTML initial.
  if (imageUrl) {
    html = setProductImage(html, imageUrl, name);
  }

  html = setHidden(html, "productContent", false);
  html = setHidden(html, "loading", true);

  // Le script existant retrouve le produit grâce au slug de la page.
  html = html.replace(
    /<body\b([^>]*)>/i,
    `<body$1 data-product-slug="${escapeHtml(product.slug)}">`
  );

  const oldSlugCode = "const slug = params.get(\"slug\");";
  const newSlugCode =
    "const slug = params.get(\"slug\") || document.body.dataset.productSlug;";

  if (!html.includes(oldSlugCode)) {
    throw new Error(
      "Impossible de retrouver le code de chargement du produit dans produit.html."
    );
  }

  html = html.replace(oldSlugCode, newSlugCode);

  // Le canonical reste propre même après le chargement JavaScript.
  html = html.replace(
    /const canonical = `https:\/\/boisroyal\.net\/produit\.html\?slug=\$\{encodeURIComponent\(product\.slug \|\| ""\)\}`;/,
    'const canonical = "https://boisroyal.net/produit-" + encodeURIComponent(product.slug || "") + ".html";'
  );

  // Données structurées pour les moteurs de recherche.
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    sku: truncate(product.slug, 50),
    brand: {
      "@type": "Brand",
      name: "BoisRoyal"
    },
    url: pageUrl
  };

  if (imageUrl) {
    structuredData.image = [imageUrl];
  }

  const price = Number(product.price);

  if (Number.isFinite(price) && price > 0) {
    structuredData.offers = {
      "@type": "Offer",
      price: price.toString(),
      priceCurrency: "EUR",
      url: pageUrl
    };
  }

  html = html.replace(
    "</head>",
    `  <script type="application/ld+json">${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>\n</head>`
  );

  await writeFile(filePath, html, "utf8");

  generatedFiles.add(filename);
  generatedCount++;

  urls.push({
    loc: pageUrl,
    lastmod,
    priority: "0.8"
  });

  console.log(`Page générée : ${filename}`);
}

// Supprimer uniquement les anciennes pages générées par ce script.
const rootFiles = await readdir(ROOT_DIR);

for (const filename of rootFiles) {
  if (
    /^produit-[a-z0-9-]+\.html$/i.test(filename) &&
    !generatedFiles.has(filename)
  ) {
    const filePath = path.join(ROOT_DIR, filename);
    const oldContent = await readFile(filePath, "utf8");

    if (oldContent.includes(GENERATED_MARKER)) {
      await unlink(filePath);
      console.log(`Ancienne page supprimée : ${filename}`);
    }
  }
}

// Génération du sitemap.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${escapeXml(url.loc)}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;

await writeFile(SITEMAP_PATH, sitemap, "utf8");

console.log(
  `Terminé : ${generatedCount} page(s) produit générée(s) et ${urls.length} URL(s) dans le sitemap.`
);
