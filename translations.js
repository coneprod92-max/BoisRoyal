
/* =========================================================
   BOISROYAL â€” MOTEUR DE TRADUCTION
   Langues : FranÃ§ais, Anglais, Allemand, Espagnol,
             NÃ©erlandais, TchÃ¨que et Slovaque
   ========================================================= */

(function () {
  "use strict";

  const LANGUAGES = {
    fr: { name: "FranÃ§ais", flag: "ðŸ‡«ðŸ‡·" },
    en: { name: "English", flag: "ðŸ‡¬ðŸ‡§" },
    de: { name: "Deutsch", flag: "ðŸ‡©ðŸ‡ª" },
    es: { name: "EspaÃ±ol", flag: "ðŸ‡ªðŸ‡¸" },
    nl: { name: "Nederlands", flag: "ðŸ‡³ðŸ‡±" },
    cs: { name: "ÄŒeÅ¡tina", flag: "ðŸ‡¨ðŸ‡¿" },
    sk: { name: "SlovenÄina", flag: "ðŸ‡¸ðŸ‡°" }
  };

  const TRANSLATIONS = {
    fr: {
      "language.label": "Langue",
      "common.loading": "Chargement...",
      "common.error": "Une erreur est survenue.",
      "common.success": "OpÃ©ration rÃ©ussie.",
      "common.close": "Fermer",
      "common.cancel": "Annuler",
      "common.validate": "Valider",
      "common.continue": "Continuer",
      "common.back": "Retour",
      "common.see_more": "Voir plus",
      "common.learn_more": "En savoir plus",
      "common.currency": "FCFA",
      "common.required": "Champ obligatoire",
      "common.optional": "Facultatif",
      "common.send": "Envoyer",
      "common.search": "Rechercher",
      "common.or": "ou",
      "common.yes": "Oui",
      "common.no": "Non",
      "nav.home": "Accueil",
      "nav.products": "Nos produits",
      "nav.quote": "Demander un devis",
      "nav.tracking": "Suivre ma commande",
      "nav.contact": "Contact",
      "nav.cart": "Mon panier",
      "hero.title": "Le bois de qualitÃ©, livrÃ© chez vous",
      "hero.subtitle": "Des produits de qualitÃ© pour vos besoins en bois et charbon.",
      "hero.button": "DÃ©couvrir nos produits",
      "products.title": "Nos produits",
      "products.subtitle": "DÃ©couvrez notre sÃ©lection de produits.",
      "products.empty": "Aucun produit disponible pour le moment.",
      "products.view": "Voir le produit",
      "products.add": "Ajouter au panier",
      "products.price": "Prix",
      "products.unavailable": "Indisponible",
      "products.charcoal": "Charbon",
      "products.wood": "Bois",
      "products.fuel": "Combustible",
      "products.category": "CatÃ©gorie",
      "products.details": "DÃ©tails du produit",
      "products.quantity": "QuantitÃ© disponible",
      "products.unit": "UnitÃ©",
      "products.starting_price": "Ã€ partir de",
      "cart.title": "Mon panier",
      "cart.empty": "Votre panier est vide.",
      "cart.total": "Total",
      "cart.remove": "Supprimer",
      "cart.checkout": "Commander",
      "cart.quantity": "QuantitÃ©",
      "cart.continue": "Continuer mes achats",
      "cart.subtotal": "Sous-total",
      "cart.delivery": "Livraison",
      "cart.update": "Mettre Ã  jour",
      "quote.title": "Demander un devis",
      "quote.subtitle": "Recevez une proposition adaptÃ©e Ã  vos besoins.",
      "quote.name": "Nom complet",
      "quote.email": "Adresse e-mail",
      "quote.phone": "TÃ©lÃ©phone",
      "quote.address": "Adresse de livraison",
      "quote.message": "Votre message",
      "quote.submit": "Envoyer ma demande",
      "quote.success": "Votre demande a bien Ã©tÃ© envoyÃ©e.",
      "quote.error": "Impossible d'envoyer votre demande.",
      "quote.product": "Produit souhaitÃ©",
      "quote.quantity": "QuantitÃ© souhaitÃ©e",
      "quote.placeholder": "DÃ©crivez votre besoin...",
      "delivery.title": "Livraison",
      "delivery.subtitle": "Nous organisons la livraison selon votre adresse.",
      "delivery.address": "Adresse de livraison",
      "reviews.title": "Avis de nos clients",
      "reviews.empty": "Aucun avis pour le moment.",
      "reviews.name": "Votre nom",
      "reviews.message": "Votre avis",
      "reviews.submit": "Publier mon avis",
      "reviews.success": "Merci pour votre avis !",
      "reviews.rating": "Votre note",
      "footer.rights": "Tous droits rÃ©servÃ©s.",
      "footer.legal": "Mentions lÃ©gales",
      "footer.privacy": "ConfidentialitÃ©",
      "footer.terms": "Conditions gÃ©nÃ©rales",
      "footer.contact": "Contactez-nous",
      "tracking.title": "Suivre ma commande",
      "tracking.subtitle": "Consultez l'Ã©tat d'avancement de votre commande.",
      "tracking.number": "NumÃ©ro de commande",
      "tracking.search": "Rechercher ma commande",
      "tracking.not_found": "Aucune commande trouvÃ©e avec ces informations.",
      "tracking.status": "Statut",
      "contact.title": "Contactez-nous",
      "contact.name": "Votre nom",
      "contact.email": "Votre adresse e-mail",
      "contact.message": "Votre message",
      "contact.submit": "Envoyer le message"
    },

    en: {
      "language.label": "Language",
      "common.loading": "Loading...",
      "common.error": "An error occurred.",
      "common.success": "Operation successful.",
      "common.close": "Close",
      "common.cancel": "Cancel",
      "common.validate": "Confirm",
      "common.continue": "Continue",
      "common.back": "Back",
      "common.see_more": "See more",
      "common.learn_more": "Learn more",
      "common.currency": "XOF",
      "common.required": "Required field",
      "common.optional": "Optional",
      "common.send": "Send",
      "common.search": "Search",
      "common.or": "or",
      "common.yes": "Yes",
      "common.no": "No",
      "nav.home": "Home",
      "nav.products": "Our products",
      "nav.quote": "Request a quote",
      "nav.tracking": "Track my order",
      "nav.contact": "Contact",
      "nav.cart": "My cart",
      "hero.title": "Quality wood, delivered to your door",
      "hero.subtitle": "Quality products for all your wood and charcoal needs.",
      "hero.button": "Discover our products",
      "products.title": "Our products",
      "products.subtitle": "Discover our selection of products.",
      "products.empty": "No products available at the moment.",
      "products.view": "View product",
      "products.add": "Add to cart",
      "products.price": "Price",
      "products.unavailable": "Unavailable",
      "products.charcoal": "Charcoal",
      "products.wood": "Wood",
      "products.fuel": "Fuel",
      "products.category": "Category",
      "products.details": "Product details",
      "products.quantity": "Available quantity",
      "products.unit": "Unit",
      "products.starting_price": "Starting at",
      "cart.title": "My cart",
      "cart.empty": "Your cart is empty.",
      "cart.total": "Total",
      "cart.remove": "Remove",
      "cart.checkout": "Place order",
      "cart.quantity": "Quantity",
      "cart.continue": "Continue shopping",
      "cart.subtotal": "Subtotal",
      "cart.delivery": "Delivery",
      "cart.update": "Update",
      "quote.title": "Request a quote",
      "quote.subtitle": "Receive an offer tailored to your needs.",
      "quote.name": "Full name",
      "quote.email": "Email address",
      "quote.phone": "Phone",
      "quote.address": "Delivery address",
      "quote.message": "Your message",
      "quote.submit": "Send my request",
      "quote.success": "Your request has been sent successfully.",
      "quote.error": "Unable to send your request.",
      "quote.product": "Product requested",
      "quote.quantity": "Requested quantity",
      "quote.placeholder": "Describe what you need...",
      "delivery.title": "Delivery",
      "delivery.subtitle": "We arrange delivery according to your address.",
      "delivery.address": "Delivery address",
      "reviews.title": "Customer reviews",
      "reviews.empty": "No reviews yet.",
      "reviews.name": "Your name",
      "reviews.message": "Your review",
      "reviews.submit": "Publish my review",
      "reviews.success": "Thank you for your review!",
      "reviews.rating": "Your rating",
      "footer.rights": "All rights reserved.",
      "footer.legal": "Legal notice",
      "footer.privacy": "Privacy policy",
      "footer.terms": "Terms and conditions",
      "footer.contact": "Contact us",
      "tracking.title": "Track my order",
      "tracking.subtitle": "Check the progress of your order.",
      "tracking.number": "Order number",
      "tracking.search": "Find my order",
      "tracking.not_found": "No order found with these details.",
      "tracking.status": "Status",
      "contact.title": "Contact us",
      "contact.name": "Your name",
      "contact.email": "Your email address",
      "contact.message": "Your message",
      "contact.submit": "Send message"
    },

    de: {
      "language.label": "Sprache",
      "common.loading": "Wird geladen...",
      "common.error": "Ein Fehler ist aufgetreten.",
      "common.success": "Vorgang erfolgreich.",
      "common.close": "SchlieÃŸen",
      "common.cancel": "Abbrechen",
      "common.validate": "BestÃ¤tigen",
      "common.continue": "Weiter",
      "common.back": "ZurÃ¼ck",
      "common.see_more": "Mehr anzeigen",
      "common.learn_more": "Mehr erfahren",
      "common.currency": "XOF",
      "common.required": "Pflichtfeld",
      "common.optional": "Optional",
      "common.send": "Senden",
      "common.search": "Suchen",
      "common.or": "oder",
      "common.yes": "Ja",
      "common.no": "Nein",
      "nav.home": "Startseite",
      "nav.products": "Unsere Produkte",
      "nav.quote": "Angebot anfordern",
      "nav.tracking": "Bestellung verfolgen",
      "nav.contact": "Kontakt",
      "nav.cart": "Mein Warenkorb",
      "hero.title": "QualitÃ¤tsbrennholz direkt zu Ihnen nach Hause",
      "hero.subtitle": "Hochwertige Produkte fÃ¼r Ihren Bedarf an Holz und Holzkohle.",
      "hero.button": "Produkte entdecken",
      "products.title": "Unsere Produkte",
      "products.subtitle": "Entdecken Sie unsere Produktauswahl.",
      "products.empty": "Derzeit sind keine Produkte verfÃ¼gbar.",
      "products.view": "Produkt ansehen",
      "products.add": "In den Warenkorb",
      "products.price": "Preis",
      "products.unavailable": "Nicht verfÃ¼gbar",
      "products.charcoal": "Holzkohle",
      "products.wood": "Holz",
      "products.fuel": "Brennstoff",
      "products.category": "Kategorie",
      "products.details": "Produktdetails",
      "products.quantity": "VerfÃ¼gbare Menge",
      "products.unit": "Einheit",
      "products.starting_price": "Ab",
      "cart.title": "Mein Warenkorb",
      "cart.empty": "Ihr Warenkorb ist leer.",
      "cart.total": "Gesamt",
      "cart.remove": "Entfernen",
      "cart.checkout": "Bestellen",
      "cart.quantity": "Menge",
      "cart.continue": "Weiter einkaufen",
      "cart.subtotal": "Zwischensumme",
      "cart.delivery": "Lieferung",
      "cart.update": "Aktualisieren",
      "quote.title": "Angebot anfordern",
      "quote.subtitle": "Erhalten Sie ein auf Ihre BedÃ¼rfnisse zugeschnittenes Angebot.",
      "quote.name": "VollstÃ¤ndiger Name",
      "quote.email": "E-Mail-Adresse",
      "quote.phone": "Telefon",
      "quote.address": "Lieferadresse",
      "quote.message": "Ihre Nachricht",
      "quote.submit": "Anfrage senden",
      "quote.success": "Ihre Anfrage wurde erfolgreich gesendet.",
      "quote.error": "Ihre Anfrage konnte nicht gesendet werden.",
      "quote.product": "GewÃ¼nschtes Produkt",
      "quote.quantity": "GewÃ¼nschte Menge",
      "quote.placeholder": "Beschreiben Sie Ihren Bedarf...",
      "delivery.title": "Lieferung",
      "delivery.subtitle": "Wir organisieren die Lieferung entsprechend Ihrer Adresse.",
      "delivery.address": "Lieferadresse",
      "reviews.title": "Kundenbewertungen",
      "reviews.empty": "Noch keine Bewertungen.",
      "reviews.name": "Ihr Name",
      "reviews.message": "Ihre Bewertung",
      "reviews.submit": "Bewertung verÃ¶ffentlichen",
      "reviews.success": "Vielen Dank fÃ¼r Ihre Bewertung!",
      "reviews.rating": "Ihre Bewertung",
      "footer.rights": "Alle Rechte vorbehalten.",
      "footer.legal": "Impressum",
      "footer.privacy": "Datenschutz",
      "footer.terms": "Allgemeine GeschÃ¤ftsbedingungen",
      "footer.contact": "Kontaktieren Sie uns",
      "tracking.title": "Bestellung verfolgen",
      "tracking.subtitle": "PrÃ¼fen Sie den Status Ihrer Bestellung.",
      "tracking.number": "Bestellnummer",
      "tracking.search": "Bestellung suchen",
      "tracking.not_found": "Keine Bestellung mit diesen Angaben gefunden.",
      "tracking.status": "Status",
      "contact.title": "Kontaktieren Sie uns",
      "contact.name": "Ihr Name",
      "contact.email": "Ihre E-Mail-Adresse",
      "contact.message": "Ihre Nachricht",
      "contact.submit": "Nachricht senden"
    },

    es: {
      "language.label": "Idioma",
      "common.loading": "Cargando...",
      "common.error": "Se ha producido un error.",
      "common.success": "OperaciÃ³n realizada correctamente.",
      "common.close": "Cerrar",
      "common.cancel": "Cancelar",
      "common.validate": "Confirmar",
      "common.continue": "Continuar",
      "common.back": "Volver",
      "common.see_more": "Ver mÃ¡s",
      "common.learn_more": "MÃ¡s informaciÃ³n",
      "common.currency": "XOF",
      "common.required": "Campo obligatorio",
      "common.optional": "Opcional",
      "common.send": "Enviar",
      "common.search": "Buscar",
      "common.or": "o",
      "common.yes": "SÃ­",
      "common.no": "No",
      "nav.home": "Inicio",
      "nav.products": "Nuestros productos",
      "nav.quote": "Solicitar presupuesto",
      "nav.tracking": "Seguir mi pedido",
      "nav.contact": "Contacto",
      "nav.cart": "Mi carrito",
      "hero.title": "LeÃ±a de calidad, entregada en su domicilio",
      "hero.subtitle": "Productos de calidad para todas sus necesidades de madera y carbÃ³n.",
      "hero.button": "Descubrir productos",
      "products.title": "Nuestros productos",
      "products.subtitle": "Descubra nuestra selecciÃ³n de productos.",
      "products.empty": "No hay productos disponibles por el momento.",
      "products.view": "Ver producto",
      "products.add": "AÃ±adir al carrito",
      "products.price": "Precio",
      "products.unavailable": "No disponible",
      "products.charcoal": "CarbÃ³n vegetal",
      "products.wood": "Madera",
      "products.fuel": "Combustible",
      "products.category": "CategorÃ­a",
      "products.details": "Detalles del producto",
      "products.quantity": "Cantidad disponible",
      "products.unit": "Unidad",
      "products.starting_price": "Desde",
      "cart.title": "Mi carrito",
      "cart.empty": "Su carrito estÃ¡ vacÃ­o.",
      "cart.total": "Total",
      "cart.remove": "Eliminar",
      "cart.checkout": "Realizar pedido",
      "cart.quantity": "Cantidad",
      "cart.continue": "Seguir comprando",
      "cart.subtotal": "Subtotal",
      "cart.delivery": "Entrega",
      "cart.update": "Actualizar",
      "quote.title": "Solicitar presupuesto",
      "quote.subtitle": "Reciba una propuesta adaptada a sus necesidades.",
      "quote.name": "Nombre completo",
      "quote.email": "Correo electrÃ³nico",
      "quote.phone": "TelÃ©fono",
      "quote.address": "DirecciÃ³n de entrega",
      "quote.message": "Su mensaje",
      "quote.submit": "Enviar mi solicitud",
      "quote.success": "Su solicitud se ha enviado correctamente.",
      "quote.error": "No se pudo enviar su solicitud.",
      "quote.product": "Producto solicitado",
      "quote.quantity": "Cantidad solicitada",
      "quote.placeholder": "Describa lo que necesita...",
      "delivery.title": "Entrega",
      "delivery.subtitle": "Organizamos la entrega segÃºn su direcciÃ³n.",
      "delivery.address": "DirecciÃ³n de entrega",
      "reviews.title": "Opiniones de nuestros clientes",
      "reviews.empty": "TodavÃ­a no hay opiniones.",
      "reviews.name": "Su nombre",
      "reviews.message": "Su opiniÃ³n",
      "reviews.submit": "Publicar mi opiniÃ³n",
      "reviews.success": "Â¡Gracias por su opiniÃ³n!",
      "reviews.rating": "Su valoraciÃ³n",
      "footer.rights": "Todos los derechos reservados.",
      "footer.legal": "Aviso legal",
      "footer.privacy": "Privacidad",
      "footer.terms": "TÃ©rminos y condiciones",
      "footer.contact": "ContÃ¡ctenos",
      "tracking.title": "Seguir mi pedido",
      "tracking.subtitle": "Consulte el estado de su pedido.",
      "tracking.number": "NÃºmero de pedido",
      "tracking.search": "Buscar mi pedido",
      "tracking.not_found": "No se encontrÃ³ ningÃºn pedido con estos datos.",
      "tracking.status": "Estado",
      "contact.title": "ContÃ¡ctenos",
      "contact.name": "Su nombre",
      "contact.email": "Su correo electrÃ³nico",
      "contact.message": "Su mensaje",
      "contact.submit": "Enviar mensaje"
    },

    nl: {
      "language.label": "Taal",
      "common.loading": "Laden...",
      "common.error": "Er is een fout opgetreden.",
      "common.success": "Actie geslaagd.",
      "common.close": "Sluiten",
      "common.cancel": "Annuleren",
      "common.validate": "Bevestigen",
      "common.continue": "Doorgaan",
      "common.back": "Terug",
      "common.see_more": "Meer bekijken",
      "common.learn_more": "Meer informatie",
      "common.currency": "XOF",
      "common.required": "Verplicht veld",
      "common.optional": "Optioneel",
      "common.send": "Verzenden",
      "common.search": "Zoeken",
      "common.or": "of",
      "common.yes": "Ja",
      "common.no": "Nee",
      "nav.home": "Home",
      "nav.products": "Onze producten",
      "nav.quote": "Offerte aanvragen",
      "nav.tracking": "Mijn bestelling volgen",
      "nav.contact": "Contact",
      "nav.cart": "Mijn winkelwagen",
      "hero.title": "Kwaliteitshout bij u thuis bezorgd",
      "hero.subtitle": "Kwaliteitsproducten voor al uw behoeften aan hout en houtskool.",
      "hero.button": "Ontdek onze producten",
      "products.title": "Onze producten",
      "products.subtitle": "Ontdek ons productassortiment.",
      "products.empty": "Er zijn momenteel geen producten beschikbaar.",
      "products.view": "Product bekijken",
      "products.add": "Toevoegen aan winkelwagen",
      "products.price": "Prijs",
      "products.unavailable": "Niet beschikbaar",
      "products.charcoal": "Houtskool",
      "products.wood": "Hout",
      "products.fuel": "Brandstof",
      "products.category": "Categorie",
      "products.details": "Productdetails",
      "products.quantity": "Beschikbare hoeveelheid",
      "products.unit": "Eenheid",
      "products.starting_price": "Vanaf",
      "cart.title": "Mijn winkelwagen",
      "cart.empty": "Uw winkelwagen is leeg.",
      "cart.total": "Totaal",
      "cart.remove": "Verwijderen",
      "cart.checkout": "Bestellen",
      "cart.quantity": "Aantal",
      "cart.continue": "Verder winkelen",
      "cart.subtotal": "Subtotaal",
      "cart.delivery": "Bezorging",
      "cart.update": "Bijwerken",
      "quote.title": "Offerte aanvragen",
      "quote.subtitle": "Ontvang een voorstel op maat van uw behoeften.",
      "quote.name": "Volledige naam",
      "quote.email": "E-mailadres",
      "quote.phone": "Telefoon",
      "quote.address": "Bezorgadres",
      "quote.message": "Uw bericht",
      "quote.submit": "Mijn aanvraag verzenden",
      "quote.success": "Uw aanvraag is succesvol verzonden.",
      "quote.error": "Uw aanvraag kon niet worden verzonden.",
      "quote.product": "Gewenst product",
      "quote.quantity": "Gewenste hoeveelheid",
      "quote.placeholder": "Beschrijf wat u nodig heeft...",
      "delivery.title": "Bezorging",
      "delivery.subtitle": "Wij regelen de bezorging op basis van uw adres.",
      "delivery.address": "Bezorgadres",
      "reviews.title": "Klantbeoordelingen",
      "reviews.empty": "Nog geen beoordelingen.",
      "reviews.name": "Uw naam",
      "reviews.message": "Uw beoordeling",
      "reviews.submit": "Mijn beoordeling plaatsen",
      "reviews.success": "Bedankt voor uw beoordeling!",
      "reviews.rating": "Uw beoordeling",
      "footer.rights": "Alle rechten voorbehouden.",
      "footer.legal": "Juridische informatie",
      "footer.privacy": "Privacybeleid",
      "footer.terms": "Algemene voorwaarden",
      "footer.contact": "Neem contact met ons op",
      "tracking.title": "Mijn bestelling volgen",
      "tracking.subtitle": "Bekijk de voortgang van uw bestelling.",
      "tracking.number": "Bestelnummer",
      "tracking.search": "Mijn bestelling zoeken",
      "tracking.not_found": "Geen bestelling gevonden met deze gegevens.",
      "tracking.status": "Status",
      "contact.title": "Neem contact met ons op",
      "contact.name": "Uw naam",
      "contact.email": "Uw e-mailadres",
      "contact.message": "Uw bericht",
      "contact.submit": "Bericht verzenden"
    },

    cs: {
      "language.label": "Jazyk",
      "common.loading": "NaÄÃ­tÃ¡nÃ­...",
      "common.error": "DoÅ¡lo k chybÄ›.",
      "common.success": "Operace byla ÃºspÄ›Å¡nÃ¡.",
      "common.close": "ZavÅ™Ã­t",
      "common.cancel": "ZruÅ¡it",
      "common.validate": "Potvrdit",
      "common.continue": "PokraÄovat",
      "common.back": "ZpÄ›t",
      "common.see_more": "Zobrazit vÃ­ce",
      "common.learn_more": "Zjistit vÃ­ce",
      "common.currency": "XOF",
      "common.required": "PovinnÃ© pole",
      "common.optional": "NepovinnÃ©",
      "common.send": "Odeslat",
      "common.search": "Hledat",
      "common.or": "nebo",
      "common.yes": "Ano",
      "common.no": "Ne",
      "nav.home": "DomÅ¯",
      "nav.products": "NaÅ¡e produkty",
      "nav.quote": "PoÅ¾Ã¡dat o cenovou nabÃ­dku",
      "nav.tracking": "Sledovat objednÃ¡vku",
      "nav.contact": "Kontakt",
      "nav.cart": "MÅ¯j koÅ¡Ã­k",
      "hero.title": "KvalitnÃ­ dÅ™evo aÅ¾ k vaÅ¡im dveÅ™Ã­m",
      "hero.subtitle": "KvalitnÃ­ produkty pro vÅ¡echny vaÅ¡e potÅ™eby v oblasti dÅ™eva a dÅ™evÄ›nÃ©ho uhlÃ­.",
      "hero.button": "Objevte naÅ¡e produkty",
      "products.title": "NaÅ¡e produkty",
      "products.subtitle": "Objevte naÅ¡i nabÃ­dku produktÅ¯.",
      "products.empty": "MomentÃ¡lnÄ› nejsou k dispozici Å¾Ã¡dnÃ© produkty.",
      "products.view": "Zobrazit produkt",
      "products.add": "PÅ™idat do koÅ¡Ã­ku",
      "products.price": "Cena",
      "products.unavailable": "NedostupnÃ©",
      "products.charcoal": "DÅ™evÄ›nÃ© uhlÃ­",
      "products.wood": "DÅ™evo",
      "products.fuel": "Palivo",
      "products.category": "Kategorie",
      "products.details": "Podrobnosti o produktu",
      "products.quantity": "DostupnÃ© mnoÅ¾stvÃ­",
      "products.unit": "Jednotka",
      "products.starting_price": "Od",
      "cart.title": "MÅ¯j koÅ¡Ã­k",
      "cart.empty": "VÃ¡Å¡ koÅ¡Ã­k je prÃ¡zdnÃ½.",
      "cart.total": "Celkem",
      "cart.remove": "Odstranit",
      "cart.checkout": "Objednat",
      "cart.quantity": "MnoÅ¾stvÃ­",
      "cart.continue": "PokraÄovat v nÃ¡kupu",
      "cart.subtotal": "MezisouÄet",
      "cart.delivery": "DoruÄenÃ­",
      "cart.update": "Aktualizovat",
      "quote.title": "PoÅ¾Ã¡dat o cenovou nabÃ­dku",
      "quote.subtitle": "ZÃ­skejte nabÃ­dku pÅ™izpÅ¯sobenou vaÅ¡im potÅ™ebÃ¡m.",
      "quote.name": "CelÃ© jmÃ©no",
      "quote.email": "E-mailovÃ¡ adresa",
      "quote.phone": "Telefon",
      "quote.address": "DoruÄovacÃ­ adresa",
      "quote.message": "VaÅ¡e zprÃ¡va",
      "quote.submit": "Odeslat Å¾Ã¡dost",
      "quote.success": "VaÅ¡e Å¾Ã¡dost byla ÃºspÄ›Å¡nÄ› odeslÃ¡na.",
      "quote.error": "Å½Ã¡dost se nepodaÅ™ilo odeslat.",
      "quote.product": "PoÅ¾adovanÃ½ produkt",
      "quote.quantity": "PoÅ¾adovanÃ© mnoÅ¾stvÃ­",
      "quote.placeholder": "PopiÅ¡te, co potÅ™ebujete...",
      "delivery.title": "DoruÄenÃ­",
      "delivery.subtitle": "DoruÄenÃ­ zajistÃ­me podle vaÅ¡Ã­ adresy.",
      "delivery.address": "DoruÄovacÃ­ adresa",
      "reviews.title": "HodnocenÃ­ zÃ¡kaznÃ­kÅ¯",
      "reviews.empty": "ZatÃ­m Å¾Ã¡dnÃ¡ hodnocenÃ­.",
      "reviews.name": "VaÅ¡e jmÃ©no",
      "reviews.message": "VaÅ¡e hodnocenÃ­",
      "reviews.submit": "ZveÅ™ejnit hodnocenÃ­",
      "reviews.success": "DÄ›kujeme za vaÅ¡e hodnocenÃ­!",
      "reviews.rating": "VaÅ¡e hodnocenÃ­",
      "footer.rights": "VÅ¡echna prÃ¡va vyhrazena.",
      "footer.legal": "PrÃ¡vnÃ­ informace",
      "footer.privacy": "Ochrana soukromÃ­",
      "footer.terms": "ObchodnÃ­ podmÃ­nky",
      "footer.contact": "Kontaktujte nÃ¡s",
      "tracking.title": "Sledovat objednÃ¡vku",
      "tracking.subtitle": "Zkontrolujte stav svÃ© objednÃ¡vky.",
      "tracking.number": "ÄŒÃ­slo objednÃ¡vky",
      "tracking.search": "Vyhledat objednÃ¡vku",
      "tracking.not_found": "S tÄ›mito Ãºdaji nebyla nalezena Å¾Ã¡dnÃ¡ objednÃ¡vka.",
      "tracking.status": "Stav",
      "contact.title": "Kontaktujte nÃ¡s",
      "contact.name": "VaÅ¡e jmÃ©no",
      "contact.email": "VÃ¡Å¡ e-mail",
      "contact.message": "VaÅ¡e zprÃ¡va",
      "contact.submit": "Odeslat zprÃ¡vu"
    },

    sk: {
      "language.label": "Jazyk",
      "common.loading": "NaÄÃ­tava sa...",
      "common.error": "Vyskytla sa chyba.",
      "common.success": "OperÃ¡cia bola ÃºspeÅ¡nÃ¡.",
      "common.close": "ZavrieÅ¥",
      "common.cancel": "ZruÅ¡iÅ¥",
      "common.validate": "PotvrdiÅ¥",
      "common.continue": "PokraÄovaÅ¥",
      "common.back": "SpÃ¤Å¥",
      "common.see_more": "ZobraziÅ¥ viac",
      "common.learn_more": "ZistiÅ¥ viac",
      "common.currency": "EUR",
      "common.required": "PovinnÃ© pole",
      "common.optional": "VoliteÄ¾nÃ©",
      "common.send": "OdoslaÅ¥",
      "common.search": "HÄ¾adaÅ¥",
      "common.or": "alebo",
      "common.yes": "Ãno",
      "common.no": "Nie",
      "nav.home": "Domov",
      "nav.products": "NaÅ¡e produkty",
      "nav.quote": "PoÅ¾iadaÅ¥ o cenovÃº ponuku",
      "nav.tracking": "SledovaÅ¥ objednÃ¡vku",
      "nav.contact": "Kontakt",
      "nav.cart": "MÃ´j koÅ¡Ã­k",
      "hero.title": "KvalitnÃ© drevo doruÄenÃ© aÅ¾ k vÃ¡m domov",
      "hero.subtitle": "KvalitnÃ© produkty pre vÅ¡etky vaÅ¡e potreby v oblasti palivovÃ©ho dreva a drevenÃ©ho uhlia.",
      "hero.button": "Objavte naÅ¡e produkty",
      "products.title": "NaÅ¡e produkty",
      "products.subtitle": "Objavte naÅ¡u ponuku produktov.",
      "products.empty": "MomentÃ¡lne nie sÃº k dispozÃ­cii Å¾iadne produkty.",
      "products.view": "ZobraziÅ¥ produkt",
      "products.add": "PridaÅ¥ do koÅ¡Ã­ka",
      "products.price": "Cena",
      "products.unavailable": "NedostupnÃ©",
      "products.charcoal": "DrevenÃ© uhlie",
      "products.wood": "Drevo",
      "products.fuel": "Palivo",
      "products.category": "KategÃ³ria",
      "products.details": "Podrobnosti o produkte",
      "products.quantity": "DostupnÃ© mnoÅ¾stvo",
      "products.unit": "Jednotka",
      "products.starting_price": "Od",
      "cart.title": "MÃ´j koÅ¡Ã­k",
      "cart.empty": "VÃ¡Å¡ koÅ¡Ã­k je prÃ¡zdny.",
      "cart.total": "Celkom",
      "cart.remove": "OdstrÃ¡niÅ¥",
      "cart.checkout": "PoÅ¾iadaÅ¥ o objednÃ¡vku",
      "cart.quantity": "MnoÅ¾stvo",
      "cart.continue": "PokraÄovaÅ¥ v nÃ¡kupe",
      "cart.subtotal": "MedzisÃºÄet",
      "cart.delivery": "DoruÄenie",
      "cart.update": "AktualizovaÅ¥",
      "quote.title": "PoÅ¾iadaÅ¥ o cenovÃº ponuku",
      "quote.subtitle": "ZÃ­skajte ponuku prispÃ´sobenÃº vaÅ¡im potrebÃ¡m.",
      "quote.name": "CelÃ© meno",
      "quote.email": "E-mailovÃ¡ adresa",
      "quote.phone": "TelefÃ³n",
      "quote.address": "Adresa doruÄenia",
      "quote.message": "VaÅ¡a sprÃ¡va",
      "quote.submit": "OdoslaÅ¥ Å¾iadosÅ¥",
      "quote.success": "VaÅ¡a Å¾iadosÅ¥ bola ÃºspeÅ¡ne odoslanÃ¡.",
      "quote.error": "Å½iadosÅ¥ sa nepodarilo odoslaÅ¥.",
      "quote.product": "PoÅ¾adovanÃ½ produkt",
      "quote.quantity": "PoÅ¾adovanÃ© mnoÅ¾stvo",
      "quote.placeholder": "OpÃ­Å¡te, Äo potrebujete...",
      "delivery.title": "DoruÄenie",
      "delivery.subtitle": "DoruÄenie zabezpeÄÃ­me podÄ¾a vaÅ¡ej adresy.",
      "delivery.address": "Adresa doruÄenia",
      "reviews.title": "Recenzie zÃ¡kaznÃ­kov",
      "reviews.empty": "ZatiaÄ¾ Å¾iadne recenzie.",
      "reviews.name": "VaÅ¡e meno",
      "reviews.message": "VaÅ¡a recenzia",
      "reviews.submit": "ZverejniÅ¥ recenziu",
      "reviews.success": "ÄŽakujeme za vaÅ¡u recenziu!",
      "reviews.rating": "VaÅ¡e hodnotenie",
      "footer.rights": "VÅ¡etky prÃ¡va vyhradenÃ©.",
      "footer.legal": "PrÃ¡vne informÃ¡cie",
      "footer.privacy": "Ochrana sÃºkromia",
      "footer.terms": "VÅ¡eobecnÃ© obchodnÃ© podmienky",
      "footer.contact": "Kontaktujte nÃ¡s",
      "tracking.title": "SledovaÅ¥ objednÃ¡vku",
      "tracking.subtitle": "Skontrolujte stav svojej objednÃ¡vky.",
      "tracking.number": "ÄŒÃ­slo objednÃ¡vky",
      "tracking.search": "VyhÄ¾adaÅ¥ objednÃ¡vku",
      "tracking.not_found": "PodÄ¾a tÃ½chto Ãºdajov sa nenaÅ¡la Å¾iadna objednÃ¡vka.",
      "tracking.status": "Stav",
      "contact.title": "Kontaktujte nÃ¡s",
      "contact.name": "VaÅ¡e meno",
      "contact.email": "VaÅ¡a e-mailovÃ¡ adresa",
      "contact.message": "VaÅ¡a sprÃ¡va",
      "contact.submit": "OdoslaÅ¥ sprÃ¡vu"
    }
  };

  const STORAGE_KEY = "boisroyal_language";

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return LANGUAGES[saved] ? saved : "fr";
    } catch (error) {
      return "fr";
    }
  }

  let currentLanguage = getSavedLanguage();

  function translate(key, fallback) {
    const dictionary = TRANSLATIONS[currentLanguage] || TRANSLATIONS.fr;
    return dictionary[key] || TRANSLATIONS.fr[key] || fallback || key;
  }

  function applyTranslations(root) {
    const container = root || document;

    container.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.getAttribute("data-i18n");
      element.textContent = translate(key, element.textContent);
    });

    container.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
      const key = element.getAttribute("data-i18n-placeholder");
      element.setAttribute(
        "placeholder",
        translate(key, element.getAttribute("placeholder"))
      );
    });

    container.querySelectorAll("[data-i18n-title]").forEach(element => {
      const key = element.getAttribute("data-i18n-title");
      element.setAttribute(
        "title",
        translate(key, element.getAttribute("title"))
      );
    });

    container.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
      const key = element.getAttribute("data-i18n-aria-label");
      element.setAttribute("aria-label", translate(key));
    });
  }

  function updateLanguageSelectors() {
    document.querySelectorAll("[data-language-selector]").forEach(select => {
      select.value = currentLanguage;
    });

    document.querySelectorAll("[data-current-language]").forEach(element => {
      element.textContent = LANGUAGES[currentLanguage].flag;
    });
  }

  function setLanguage(language) {
    if (!LANGUAGES[language]) return;

    currentLanguage = language;

    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      console.warn("Impossible de sauvegarder la langue.");
    }

    document.documentElement.lang = language;
    applyTranslations();
    updateLanguageSelectors();

    document.dispatchEvent(
      new CustomEvent("boisroyal:languageChanged", {
        detail: { language: currentLanguage }
      })
    );
  }

  function createLanguageSelector() {
    const select = document.createElement("select");

    select.setAttribute("data-language-selector", "");
    select.setAttribute("aria-label", translate("language.label"));

    Object.entries(LANGUAGES).forEach(([code, language]) => {
      const option = document.createElement("option");
      option.value = code;
      option.textContent = `${language.flag} ${language.name}`;
      select.appendChild(option);
    });

    select.value = currentLanguage;

    select.addEventListener("change", () => {
      setLanguage(select.value);
    });

    return select;
  }
async function translateText(text, targetLanguage) {
  const original = String(text || "").trim();

  if (!original || !targetLanguage || targetLanguage === "fr") {
    return original;
  }

  const supportedLanguages = ["en", "de", "es", "nl", "cs", "sk"];

  if (!supportedLanguages.includes(targetLanguage)) {
    return original;
  }

  const cacheKey = "boisroyal_translation_" + targetLanguage + "_" + original;

  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) return cached;
  } catch (error) {}

  try {
    const chunks = [];
    let remaining = original;

    while (remaining.length > 0) {
      let chunk = remaining.slice(0, 400);

      if (remaining.length > 400) {
        const lastSpace = chunk.lastIndexOf(" ");
        if (lastSpace > 200) {
          chunk = chunk.slice(0, lastSpace);
        }
      }

      chunks.push(chunk);
      remaining = remaining.slice(chunk.length).trim();
    }

    const translatedChunks = [];

    for (const chunk of chunks) {
      const params = new URLSearchParams({
        q: chunk,
        langpair: "fr|" + targetLanguage
      });

      const response = await fetch(
        "https://api.mymemory.translated.net/get?" + params.toString()
      );

      if (!response.ok) return original;

      const result = await response.json();

      if (result.responseStatus !== 200 ||
          !result.responseData?.translatedText) {
        return original;
      }

      translatedChunks.push(result.responseData.translatedText);
    }

    const translated = translatedChunks.join(" ");

    try {
      localStorage.setItem(cacheKey, translated);
    } catch (error) {}

    return translated;

  } catch (error) {
    console.warn("BoisRoyal : traduction automatique indisponible.", error);
    return original;
  }
}
  window.BoisRoyalI18n = {
    languages: LANGUAGES,
    translations: TRANSLATIONS,
    t: translate, translateText,
    setLanguage,
    getLanguage: () => currentLanguage,
    apply: applyTranslations,
    createSelector: createLanguageSelector
  };
  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.lang = currentLanguage;
    applyTranslations();
    updateLanguageSelectors();
    document.querySelectorAll("[data-language-selector]").forEach(select => {
      select.addEventListener("change", () => {
        setLanguage(select.value);
      });
    });
  });
})();
