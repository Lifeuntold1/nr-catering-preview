/* N&R Catering & Events v4: Hero Image Carousel + GSAP + ScrollTrigger + Lenis */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  /* 1. Full-bleed Hero Background Carousel with live 01 / 03 counter */
  var slides = document.querySelectorAll(".hero-slide");
  var dots = document.querySelectorAll(".hero-dot");
  var counterEl = document.getElementById("hero-counter");
  var currentSlide = 0;
  var timer = null;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach(function (s, i) {
      s.classList.toggle("is-active", i === currentSlide);
    });
    dots.forEach(function (d, i) {
      d.setAttribute("aria-current", String(i === currentSlide));
    });
    if (counterEl) {
      counterEl.textContent = "0" + (currentSlide + 1) + " / 0" + slides.length;
    }
  }

  function startCarousel() {
    if (reduceMotion || slides.length < 2) return;
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(function () {
      showSlide(currentSlide + 1);
    }, 4800);
  }

  dots.forEach(function (dot, idx) {
    dot.addEventListener("click", function () {
      showSlide(idx);
      startCarousel();
    });
  });

  if (slides.length) {
    showSlide(0);
    startCarousel();
  }

  /* 2. Interactive 3D Flip Event Pass */
  var flipBtn = document.getElementById("event-pass-flip");
  if (flipBtn) {
    flipBtn.addEventListener("click", function () {
      var flipped = flipBtn.classList.toggle("is-flipped");
      flipBtn.setAttribute("aria-pressed", String(flipped));
    });
  }

  if (reduceMotion || !hasGSAP) {
    return;
  }

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out", duration: 0.8 });

  /* Lenis smooth scroll synced to GSAP ticker */
  if (typeof window.Lenis !== "undefined") {
    var lenis = new window.Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.94
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
    window.__LENIS__ = lenis;
  }

  /* 3. Hero: Line-by-line split reveal */
  var heroLines = document.querySelectorAll("[data-split-lines] .split-line-inner");
  if (heroLines.length) {
    gsap.from(heroLines, {
      yPercent: 112,
      opacity: 0,
      duration: 0.95,
      stagger: 0.11,
      ease: "power4.out",
      clearProps: "transform,opacity"
    });
  }

  gsap.from("[data-hero-fade]", {
    y: 22,
    opacity: 0,
    duration: 0.85,
    stagger: 0.1,
    delay: 0.2,
    ease: "power3.out",
    clearProps: "transform,opacity"
  });

  /* 4. Promise words light up on scroll (high-contrast floor 0.42 -> 1.0) */
  var litWords = gsap.utils.toArray(".lit-word");
  if (litWords.length) {
    gsap.fromTo(
      litWords,
      { opacity: 0.42 },
      {
        opacity: 1,
        stagger: 0.06,
        ease: "none",
        scrollTrigger: {
          trigger: ".lit-statement",
          start: "top 82%",
          end: "bottom 42%",
          scrub: 0.6
        }
      }
    );
  }

  /* 5. Eight Square Service Cards arrive ONE BY ONE as user scrolls, with light glow */
  var sqCards = gsap.utils.toArray(".sq-service-card");
  if (sqCards.length) {
    gsap.set(sqCards, { opacity: 0.14, scale: 0.84, y: 36 });
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#services",
        start: "top 72%",
        end: "bottom 70%",
        scrub: 0.65
      }
    });
    sqCards.forEach(function (card, i) {
      tl.to(card, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.35,
        ease: "power3.out",
        onStart: function () { card.classList.add("is-glow"); },
        onReverseComplete: function () { card.classList.remove("is-glow"); },
        onComplete: function () {
          window.setTimeout(function () { card.classList.remove("is-glow"); }, 480);
        }
      }, i * 0.28);
    });
  }

  /* 6. Opposite-Direction Gallery Columns */
  var mm = gsap.matchMedia();
  mm.add("(min-width: 768px)", function () {
    var colLeft = document.querySelector(".opp-col--left");
    var colMid = document.querySelector(".opp-col--mid");
    var colRight = document.querySelector(".opp-col--right");
    if (colLeft && colMid && colRight) {
      gsap.fromTo(
        [colLeft, colRight],
        { y: 40 },
        {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: "#gallery",
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        }
      );
      gsap.fromTo(
        colMid,
        { y: -40 },
        {
          y: 40,
          ease: "none",
          scrollTrigger: {
            trigger: "#gallery",
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        }
      );
    }
  });

  /* 7. Gold Table Line draws scrubbed to scroll */
  document.querySelectorAll(".table-line").forEach(function (line) {
    gsap.fromTo(
      line,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: line,
          start: "top 88%",
          end: "top 58%",
          scrub: 0.6
        }
      }
    );
  });

  /* 7b. Packages cards stagger + FAQ reveal */
  var pkgCards = gsap.utils.toArray("#packages .bezel");
  if (pkgCards.length) {
    gsap.from(pkgCards, {
      y: 34,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      ease: "power3.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: "#packages",
        start: "top 82%",
        once: true
      }
    });
  }

  var faqItems = gsap.utils.toArray("#faq .faq-item");
  if (faqItems.length) {
    gsap.from(faqItems, {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: "#faq",
        start: "top 84%",
        once: true
      }
    });
  }

  /* 8. Giant rising footer wordmark */
  var wordmark = document.querySelector(".wordmark-giant");
  if (wordmark) {
    gsap.fromTo(
      wordmark,
      { yPercent: 48, opacity: 0.08 },
      {
        yPercent: 0,
        opacity: 0.24,
        ease: "none",
        scrollTrigger: {
          trigger: ".site-footer",
          start: "top 92%",
          end: "bottom bottom",
          scrub: 0.9
        }
      }
    );
  }

  window.addEventListener("load", function () {
    ScrollTrigger.refresh();
  });
})();
