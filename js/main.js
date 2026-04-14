(function () {
  "use strict";

  var rawRoot = document.body.getAttribute("data-root");
  var root = rawRoot === null || rawRoot === "" ? "" : rawRoot.replace(/\/?$/, "/");

  function path(rel) {
    return root + rel;
  }

  var navItems = [
    { href: "index.html", key: "home", label: "Home" },
    { href: "services.html", key: "services", label: "Services" },
    { href: "doctors.html", key: "doctors", label: "Doctors" },
    { href: "pricing.html", key: "pricing", label: "Pricing" },
    { href: "contact.html", key: "contact", label: "Contact" },
  ];

  var activeKey = document.body.getAttribute("data-nav") || "home";

  function navClass(key) {
    return key === activeKey ? " is-active" : "";
  }

  var iconSearch =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>';
  var iconPin =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';
  var iconUser =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

  function renderHeader() {
    var desktop = navItems
      .map(function (item) {
        var c = navClass(item.key).trim();
        var cls = c ? ' class="' + c + '"' : "";
        return "<a href=\"" + path(item.href) + "\"" + cls + ">" + item.label + "</a>";
      })
      .join("");

    var mobile = navItems
      .map(function (item) {
        return (
          '<a href="' +
          path(item.href) +
          '" class="nav-mobile-link' +
          navClass(item.key) +
          '">' +
          item.label +
          "</a>"
        );
      })
      .join("");

    return (
      '<header class="site-header">' +
      '<a href="#content" class="skip-link">Skip to content</a>' +
      '<div class="header-top">' +
      '<div class="wrap header-top__wrap">' +
      '<div class="header-top__locations">' +
      '<a class="header-top__loc" href="' +
      path("contact.html") +
      '">' +
      iconPin +
      " Downtown</a>" +
      '<a class="header-top__loc" href="' +
      path("contact.html") +
      '">' +
      iconPin +
      " Santa Monica</a>" +
      "</div>" +
      '<button type="button" class="header-top__search" aria-label="Search website">' +
      iconSearch +
      "</button>" +
      '<div class="header-top__hours"><span>Mon-Sun</span> 8:00 AM - 7:00 PM</div>' +
      '<a class="header-top__phone" href="tel:+13235550148">+1 (323) 555-0148</a>' +
      '<div class="header-top__ctas">' +
      '<a class="btn btn--callback" href="' +
      path("contact.html") +
      '">Request a call</a>' +
      '<a class="btn btn--online" href="' +
      path("contact.html") +
      '">Book online</a>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="header-main">' +
      '<div class="wrap site-header__inner">' +
      '<a class="logo" href="' +
      path("index.html") +
      '">Dental<span>Studio</span></a>' +
      '<nav class="nav-desktop" aria-label="Main menu">' +
      desktop +
      "</nav>" +
      '<a class="header-patient" href="' +
      path("contact.html") +
      '">' +
      iconUser +
      " Patient hub</a>" +
      '<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav-mobile" aria-label="Open menu">' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>' +
      "</button>" +
      "</div>" +
      "</div>" +
      '<nav id="nav-mobile" class="nav-mobile" aria-label="Mobile menu" hidden>' +
      mobile +
      '<a class="btn btn--callback" style="width:100%;margin-top:.5rem;justify-content:center" href="' +
      path("contact.html") +
      '">Request a call</a>' +
      '<a class="btn btn--online" style="width:100%;margin-top:.5rem;justify-content:center" href="' +
      path("contact.html") +
      '">Book online</a>' +
      "</nav>" +
      "</header>"
    );
  }

  function renderFooter() {
    return (
      '<footer class="site-footer site-footer--pro">' +
      '<div class="footer-pro-top wrap">' +
      '<div class="footer-pro-brand">' +
      '<p class="footer-title footer-title--pro">Dental<span class="footer-title__accent">Studio</span></p>' +
      '<p class="footer-tagline">Full-service dental center in Los Angeles: therapy, orthodontics, and implantology.</p>' +
      '<div class="footer-pro-contact-row">' +
      '<a class="footer-pro-contact-pill" href="tel:+13235550148">' +
      '<span class="footer-pro-contact-pill__icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>' +
      "<span><small>Phone</small>+1 (323) 555-0148</span></a>" +
      '<a class="footer-pro-contact-pill" href="mailto:hello@dentalstudio.ru">' +
      '<span class="footer-pro-contact-pill__icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>' +
      "<span><small>E-mail</small>hello@dentalstudio.ru</span></a>" +
      "</div>" +
      "</div>" +
      '<div class="footer-pro-newsletter">' +
      "<p class=\"footer-pro-newsletter__title\">Monthly smile newsletter</p>" +
      '<form class="footer-pro-newsletter__form" id="footer-newsletter-form" action="#" method="post">' +
      '<label class="visually-hidden" for="footer-email">E-mail</label>' +
      '<input id="footer-email" name="email" type="email" required placeholder="Enter your email" autocomplete="email" />' +
      '<button type="submit" class="btn btn--primary">Subscribe</button>' +
      "</form>" +
      '<p class="footer-pro-newsletter__ok" id="footer-newsletter-ok" hidden>Thanks for subscribing!</p>' +
      "</div>" +
      "</div>" +
      '<div class="footer-pro-links wrap">' +
      '<div class="footer-pro-col"><p class="footer-pro-col__h">Services</p><ul>' +
      '<li><a href="' +
      path("services/therapy.html") +
      '">Therapy</a></li>' +
      '<li><a href="' +
      path("services/orthodontics.html") +
      '">Orthodontics</a></li>' +
      '<li><a href="' +
      path("services/implant.html") +
      '">Implants</a></li>' +
      "</ul></div>" +
      '<div class="footer-pro-col"><p class="footer-pro-col__h">Clinic</p><ul>' +
      '<li><a href="' +
      path("doctors.html") +
      '">Doctors</a></li>' +
      '<li><a href="' +
      path("pricing.html") +
      '">Pricing</a></li>' +
      '<li><a href="' +
      path("contact.html") +
      '">Contact</a></li>' +
      "</ul></div>" +
      '<div class="footer-pro-col"><p class="footer-pro-col__h">Explore</p><ul>' +
      '<li><a href="' +
      path("index.html") +
      '">Home</a></li>' +
      '<li><a href="' +
      path("services.html") +
      '">All services</a></li>' +
      "</ul></div>" +
      '<div class="footer-pro-social">' +
      '<a href="#" class="footer-social" aria-label="VKontakte">VK</a>' +
      '<a href="#" class="footer-social" aria-label="Telegram">TG</a>' +
      "</div>" +
      "</div>" +
      '<div class="footer-pro-addresses wrap">' +
      '<div class="footer-pro-address"><span class="footer-pro-address__icon" aria-hidden="true">' +
      iconPin +
      "</span><div><strong>Westwood</strong><br/>1450 Westwood Blvd, Los Angeles</div></div>" +
      '<div class="footer-pro-address"><span class="footer-pro-address__icon" aria-hidden="true">' +
      iconPin +
      "</span><div><strong>Santa Monica</strong><br/>Open daily: 8:00 AM - 7:00 PM</div></div>" +
      "</div>" +
      '<div class="site-footer__bottom">' +
      '<div class="site-footer__bottom-inner wrap footer-pro-legal">' +
      "<p>© " +
      new Date().getFullYear() +
      " DentalStudio. Information is provided for general reference and does not constitute a public offer.</p>" +
      '<p class="footer-pro-warning">Medical contraindications may apply. Please consult your dentist.</p>' +
      "</div>" +
      "</div>" +
      "</footer>"
    );
  }

  function injectFab() {
    if (document.getElementById("fab-dock")) return;
    var dock = document.createElement("div");
    dock.id = "fab-dock";
    dock.className = "fab-dock";
    dock.setAttribute("aria-label", "Quick contact");
    dock.innerHTML =
      '<a class="fab fab--accent" href="' +
      path("contact.html") +
      '" title="Message the clinic" aria-label="Clinic chat"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></a>' +
      '<a class="fab fab--telegram" href="https://t.me/" target="_blank" rel="noopener noreferrer" title="Telegram" aria-label="Telegram"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg></a>';
    document.body.appendChild(dock);
  }

  var headerEl = document.getElementById("site-header");
  var footerEl = document.getElementById("site-footer");
  if (headerEl) headerEl.innerHTML = renderHeader();
  if (footerEl) footerEl.innerHTML = renderFooter();

  injectFab();

  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.getElementById("nav-mobile");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("is-open");
      if (open) mobileNav.removeAttribute("hidden");
      else mobileNav.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        mobileNav.classList.remove("is-open");
        mobileNav.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  var form = document.getElementById("contact-form");
  if (form) {
    var success = document.getElementById("form-success");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (success) {
        success.classList.add("is-visible");
        success.textContent = "Thank you! We received your request and will contact you during business hours.";
      }
      form.reset();
    });
  }

  var nw = document.getElementById("footer-newsletter-form");
  var nwOk = document.getElementById("footer-newsletter-ok");
  if (nw && nwOk) {
    nw.addEventListener("submit", function (e) {
      e.preventDefault();
      nwOk.hidden = false;
      nw.reset();
    });
  }

  requestAnimationFrame(function () {
    document.body.classList.add("is-loaded");
  });
})();
