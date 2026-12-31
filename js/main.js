(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-motion");
  }

  /* Scroll progress rail + floating island shrink */
  var nav = document.getElementById("island-nav");
  var rail = document.getElementById("scroll-rail-fill");
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY;
      if (nav) nav.classList.toggle("is-scrolled", y > 24);
      if (rail && !reduceMotion) {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
        rail.style.transform = "scaleX(" + ratio + ")";
      }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu sheet */
  var menuOpen = document.getElementById("menu-open");
  var menuClose = document.getElementById("menu-close");
  var menu = document.getElementById("mobile-menu");

  if (menuOpen && menuClose && menu) {
    var closeMenu = function () {
      menu.hidden = true;
      menuOpen.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      menuOpen.focus();
    };
    menuOpen.addEventListener("click", function () {
      menu.hidden = false;
      menuOpen.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      menuClose.focus();
    });
    menuClose.addEventListener("click", closeMenu);
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a[href]")) {
        menu.hidden = true;
        menuOpen.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
    document.addEventListener("keydown", function (e) {
      if (!menu.hidden && e.key === "Escape") closeMenu();
    });
  }

  /* Staggered card drop observer */
  if (!reduceMotion && "IntersectionObserver" in window) {
    var drops = document.querySelectorAll("[data-drop]");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    drops.forEach(function (el) { observer.observe(el); });
  }

  /* Subtle 3D tilt on desktop */
  if (!reduceMotion && window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll("[data-tilt]").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(1000px) rotateX(" + (-py * 4.5).toFixed(2) + "deg) rotateY(" + (px * 4.5).toFixed(2) + "deg)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  /* FAQ Accordion */
  var triggers = document.querySelectorAll(".faq-trigger");
  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var isOpen = trigger.getAttribute("aria-expanded") === "true";
      triggers.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        var p = document.getElementById(other.getAttribute("aria-controls"));
        if (p) p.hidden = true;
      });
      if (!isOpen) {
        trigger.setAttribute("aria-expanded", "true");
        var target = document.getElementById(trigger.getAttribute("aria-controls"));
        if (target) target.hidden = false;
      }
    });
  });

  /* Sticky mobile bar */
  var stickyBar = document.getElementById("sticky-book-bar");
  var hero = document.querySelector(".hero");
  var enquiry = document.getElementById("enquiry");
  var footer = document.querySelector(".site-footer");

  if (stickyBar && hero && "IntersectionObserver" in window) {
    var hIn = true, eIn = false, fIn = false;
    var sync = function () {
      stickyBar.classList.toggle("is-hidden", hIn || eIn || fIn);
    };
    new IntersectionObserver(function (en) { hIn = en[0].isIntersecting; sync(); }, { threshold: 0.12 }).observe(hero);
    if (enquiry) new IntersectionObserver(function (en) { eIn = en[0].isIntersecting; sync(); }, { threshold: 0.08 }).observe(enquiry);
    if (footer) new IntersectionObserver(function (en) { fIn = en[0].isIntersecting; sync(); }, { threshold: 0.05 }).observe(footer);
  }
})();
