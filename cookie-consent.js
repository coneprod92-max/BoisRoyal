
(function () {
  'use strict';

  const PIXEL_ID = '2492585571545030';
  const CONSENT_KEY = 'boisroyal_cookie_consent';
  const CONSENT_VERSION = 1;

  let pixelLoaded = false;

  function getConsent() {
    try {
      const saved = JSON.parse(localStorage.getItem(CONSENT_KEY));

      if (saved && saved.version === CONSENT_VERSION) {
        return saved;
      }
    } catch (error) {}

    return null;
  }

  function saveConsent(marketing) {
    const previous = getConsent();
    const wasMarketingAccepted = previous && previous.marketing;

    const consent = {
      version: CONSENT_VERSION,
      necessary: true,
      marketing: Boolean(marketing),
      date: new Date().toISOString()
    };

    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
    } catch (error) {
      console.warn('Impossible de mémoriser le consentement.');
    }

    if (consent.marketing) {
      loadMetaPixel();
      renderBanner(false);
      return;
    }

    if (wasMarketingAccepted) {
      // Suppression au mieux des cookies Meta accessibles.
      ['/', location.pathname].forEach(function (path) {
        ['_fbp', '_fbc'].forEach(function (name) {
          document.cookie =
            name + '=; Max-Age=0; path=' + path + '; SameSite=Lax';
        });
      });

      // Recharge la page pour empêcher une nouvelle initialisation.
      window.location.reload();
      return;
    }

    renderBanner(false);
  }

  function loadMetaPixel() {
    if (pixelLoaded || typeof window.fbq === 'function') return;

    pixelLoaded = true;

    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;

      n = f.fbq = function () {
        n.callMethod ?
          n.callMethod.apply(n, arguments) :
          n.queue.push(arguments);
      };

      if (!f._fbq) f._fbq = n;

      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];

      t = b.createElement(e);
      t.async = true;
      t.src = v;

      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(
      window,
      document,
      'script',
      'https://connect.facebook.net/en_US/fbevents.js'
    );

    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  function addStyles() {
    if (document.getElementById('br-cookie-style')) return;

    const style = document.createElement('style');
    style.id = 'br-cookie-style';

    style.textContent = `
      #br-cookie-banner {
        position: fixed;
        z-index: 999999;
        bottom: 18px;
        left: 18px;
        width: min(440px, calc(100% - 36px));
        padding: 22px;
        background: #30221B;
        color: #F4EBDD;
        border: 1px solid rgba(244,235,221,.2);
        border-radius: 16px;
        box-shadow: 0 15px 50px rgba(0,0,0,.28);
        font: 14px/1.6 Arial, sans-serif;
      }

      #br-cookie-banner h3 {
        margin: 0 0 9px;
        font: 700 20px Georgia, serif;
        color: #F4EBDD;
      }

      #br-cookie-banner p {
        margin: 0 0 16px;
        color: #E7D9C9;
        font-size: 13px;
      }

      #br-cookie-banner .br-cookie-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      #br-cookie-banner button {
        flex: 1;
        min-width: 100px;
        padding: 11px 12px;
        border: 1px solid #D96B2B;
        border-radius: 8px;
        background: #D96B2B;
        color: white;
        font-weight: 700;
        font-size: 12px;
        cursor: pointer;
      }

      #br-cookie-banner button.br-secondary {
        background: transparent;
        color: #F4EBDD;
        border-color: #8C7767;
      }

      #br-cookie-banner button:hover,
      #br-cookie-settings:hover {
        opacity: .85;
      }

      #br-cookie-banner .br-cookie-options {
        margin: 14px 0;
        padding: 12px;
        border: 1px solid #766253;
        border-radius: 8px;
      }

      #br-cookie-banner .br-cookie-options label {
        display: flex;
        align-items: center;
        gap: 9px;
        color: #F4EBDD;
        font-size: 13px;
        cursor: pointer;
      }

      #br-cookie-banner input {
        accent-color: #D96B2B;
        width: 17px;
        height: 17px;
      }

      #br-cookie-settings {
        position: fixed;
        z-index: 999998;
        bottom: 12px;
        left: 12px;
        padding: 9px 13px;
        border: 1px solid #D96B2B;
        border-radius: 8px;
        background: #30221B;
        color: #F4EBDD;
        font: 700 12px Arial, sans-serif;
        cursor: pointer;
      }

      @media(max-width:480px) {
        #br-cookie-banner {
          bottom: 10px;
          left: 10px;
          width: calc(100% - 20px);
          padding: 18px;
        }

        #br-cookie-banner button {
          min-width: 90px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function renderBanner(showPreferences) {
    if (!document.body) return;

    addStyles();

    const existing = document.getElementById('br-cookie-banner');
    if (existing) existing.remove();

    let settings = document.getElementById('br-cookie-settings');

    if (!settings) {
      settings = document.createElement('button');
      settings.id = 'br-cookie-settings';
      settings.type = 'button';
      settings.textContent = 'Gestion des cookies';
      settings.addEventListener('click', function () {
        renderBanner(true);
      });

      document.body.appendChild(settings);
    }

    if (!showPreferences && getConsent()) return;

    const banner = document.createElement('div');
    banner.id = 'br-cookie-banner';
    document.body.appendChild(banner);

    if (showPreferences) {
      const saved = getConsent();

      banner.innerHTML = `
        <h3>Personnaliser mes choix</h3>

        <p>
          Choisissez les cookies que vous souhaitez autoriser.
          Les cookies nécessaires restent toujours actifs.
        </p>

        <div class="br-cookie-options">
          <label>
            <input type="checkbox" checked disabled>
            Cookies nécessaires (toujours actifs)
          </label>

          <label style="margin-top:12px">
            <input
              type="checkbox"
              id="br-marketing"
              ${saved && saved.marketing ? 'checked' : ''}
            >
            Cookies publicitaires Meta
          </label>
        </div>

        <div class="br-cookie-actions">
          <button type="button" id="br-cookie-save">
            Enregistrer mes choix
          </button>

          <button type="button" class="br-secondary" id="br-cookie-accept">
            Tout accepter
          </button>

          <button type="button" class="br-secondary" id="br-cookie-reject">
            Tout refuser
          </button>
        </div>
      `;

      document.getElementById('br-cookie-save')
        .addEventListener('click', function () {
          saveConsent(
            document.getElementById('br-marketing').checked
          );
        });

      document.getElementById('br-cookie-accept')
        .addEventListener('click', function () {
          saveConsent(true);
        });

      document.getElementById('br-cookie-reject')
        .addEventListener('click', function () {
          saveConsent(false);
        });

      return;
    }

    banner.innerHTML = `
      <h3>Votre confidentialité compte</h3>

      <p>
        BoisRoyal utilise des cookies nécessaires au fonctionnement
        du site. Avec votre accord, des cookies publicitaires Meta
        nous aident à mesurer nos campagnes et à améliorer nos
        publicités.
        Vous pouvez accepter, refuser ou personnaliser votre choix.
      </p>

      <div class="br-cookie-actions">
        <button type="button" id="br-cookie-accept">
          Tout accepter
        </button>

        <button type="button" class="br-secondary" id="br-cookie-reject">
          Tout refuser
        </button>

        <button type="button" class="br-secondary" id="br-cookie-custom">
          Personnaliser
        </button>
      </div>
    `;

    document.getElementById('br-cookie-accept')
      .addEventListener('click', function () {
        saveConsent(true);
      });

    document.getElementById('br-cookie-reject')
      .addEventListener('click', function () {
        saveConsent(false);
      });

    document.getElementById('br-cookie-custom')
      .addEventListener('click', function () {
        renderBanner(true);
      });
  }

  function initialize() {
    const consent = getConsent();

    if (consent && consent.marketing) {
      loadMetaPixel();
    }

    renderBanner(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }

  window.BoisRoyalCookieConsent = {
    openSettings: function () {
      renderBanner(true);
    }
  };

})();
