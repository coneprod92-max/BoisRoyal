
(function () {
  "use strict";

  const ENDPOINT =
    "https://evvblxiitorfdniqmqcf.supabase.co/functions/v1/boisroyal-analytics";

  const pagePath =
    location.pathname.replace(/\/+/g, "/").slice(0, 160) || "/";

  function cleanToken(value, maxLength) {
    if (typeof value !== "string") return "";

    return value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, "")
      .slice(0, maxLength);
  }

  function normalizeLabel(element) {
    const raw =
      element.getAttribute("data-analytics") ||
      element.getAttribute("aria-label") ||
      element.innerText ||
      element.textContent ||
      element.id ||
      "clic";

    return raw
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80) || "clic";
  }

  const params = new URLSearchParams(location.search);
  const utmSource = cleanToken(params.get("utm_source"), 120);
  const campaign = cleanToken(params.get("utm_campaign"), 80);

  let source = utmSource;

  if (!source) {
    try {
      const referrer = document.referrer
        ? new URL(document.referrer)
        : null;

      const host = referrer ? referrer.hostname.toLowerCase() : "";

      source = host
        ? (/(^|\.)boisroyal\.net$/.test(host)
            ? "interne"
            : cleanToken(host, 120))
        : "direct";
    } catch {
      source = "direct";
    }
  }

  function send(eventType, eventLabel = "") {
    const payload = {
      event_type: eventType,
      page_path: pagePath,
      event_label: eventLabel,
      source: source,
      campaign: campaign
    };

    console.info("[BoisRoyal Analytics] Envoi :", payload);

    fetch(ENDPOINT, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      keepalive: true,
      headers: {
        "Content-Type": "text/plain;charset=UTF-8"
      },
      body: JSON.stringify(payload)
    })
      .then(async function (response) {
        const result = await response.text();

        if (!response.ok) {
          console.error(
            "[BoisRoyal Analytics] Échec HTTP :",
            response.status,
            result
          );
          return;
        }

        console.info(
          "[BoisRoyal Analytics] Événement enregistré :",
          eventType,
          result
        );
      })
      .catch(function (error) {
        console.error(
          "[BoisRoyal Analytics] Erreur réseau :",
          error
        );
      });
  }

  // Enregistrement d'une page vue.
  send("page_view");

  // Enregistrement des clics sur les liens et boutons.
  document.addEventListener("click", function (event) {
    const element =
      event.target instanceof Element
        ? event.target.closest("a[href], button")
        : null;

    if (
      !element ||
      element.disabled ||
      element.hasAttribute("data-analytics-ignore")
    ) {
      return;
    }

    send("click", normalizeLabel(element));
  }, true);

  // Compatibilité avec les anciennes pages.
  // Aucun bandeau ni cookie n'est créé.
  window.BoisRoyalCookieConsent = {
    openSettings: function () {},
    getConsent: function () {
      return {
        necessary: true,
        marketing: false
      };
    },
    saveConsent: function () {
      return false;
    }
  };

  console.info("[BoisRoyal Analytics] Script initialisé.");

})();
