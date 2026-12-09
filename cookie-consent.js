
/*
 * BoisRoyal — Gestion de la confidentialité
 * Version sans bannière de cookies.
 *
 * Aucun cookie publicitaire, aucun stockage de consentement
 * et aucun chargement automatique du Pixel Meta.
 */

(function () {
  "use strict";

  window.BoisRoyalCookieConsent = {
    openSettings: function () {
      // La fenêtre de gestion des cookies est désactivée.
    },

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

  // Aucun bandeau de cookies.
  // Aucun Pixel Meta chargé.
})();
