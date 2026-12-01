/* ==========================================================================
   [NOM DE L'ENTREPRISE] — Script unique du site (JavaScript sans dépendance)
   1. Menu mobile
   2. Filtres de la page Réalisations
   3. Comparateurs avant / après
   4. Formulaire de devis (envoi via Formspree)
   5. Carte OpenStreetMap chargée au clic
   6. Année automatique dans le pied de page
   ========================================================================== */
(function () {
  "use strict";

  /* 1. Menu mobile ---------------------------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    var closeMenu = function () {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1100) closeMenu();
    });
  }

  /* 2. Filtres Réalisations ------------------------------------------------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      document.querySelectorAll(".project").forEach(function (p) {
        var cats = (p.getAttribute("data-category") || "").split(" ");
        p.hidden = !(cat === "tous" || cats.indexOf(cat) !== -1);
      });
    });
  });

  /* 3. Avant / après -------------------------------------------------------- */
  document.querySelectorAll(".ba").forEach(function (ba) {
    var range = ba.querySelector(".ba__range");
    if (!range) return;
    var update = function () {
      ba.style.setProperty("--pos", range.value + "%");
    };
    range.addEventListener("input", update);
    update();
  });

  /* 4. Formulaire de devis -------------------------------------------------- */
  var form = document.querySelector("#devis-form");
  if (form) {
    var status = form.querySelector(".form-status");
    var showStatus = function (msg, type) {
      status.textContent = msg;
      status.className = "form-status form-status--" + type;
      status.hidden = false;
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      // Champ piège anti-robots : rempli = envoi ignoré
      if (form.querySelector('[name="_gotcha"]').value) return;

      // Tant que l'identifiant Formspree n'est pas renseigné (voir README)
      if (form.action.indexOf("VOTRE_ID_FORMSPREE") !== -1) {
        showStatus(
          "Le formulaire n'est pas encore activé. Appelez-nous directement ou écrivez-nous par email.",
          "info"
        );
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = "Envoi en cours…";

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          window.location.href = "merci.html";
        })
        .catch(function () {
          btn.disabled = false;
          btn.textContent = "Envoyer ma demande de devis";
          showStatus(
            "L'envoi a échoué. Vérifiez votre connexion ou appelez-nous directement.",
            "error"
          );
        });
    });
  }

  /* 5. Carte OpenStreetMap (aucun cookie tant qu'on ne clique pas) --------- */
  var mapBtn = document.querySelector("[data-map-src]");
  if (mapBtn) {
    mapBtn.addEventListener("click", function () {
      var box = mapBtn.closest(".map-box");
      var iframe = document.createElement("iframe");
      iframe.src = mapBtn.getAttribute("data-map-src");
      iframe.title = "Carte de la zone d'intervention";
      iframe.loading = "lazy";
      box.innerHTML = "";
      box.appendChild(iframe);
    });
  }

  /* 6. Année du copyright --------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
