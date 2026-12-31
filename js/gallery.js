(function () {
  "use strict";

  var ITEMS = [
    {
      src: "assets/img/buffet-chafing-dishes-1.webp",
      alt: "Sample photo of buffet chafing dishes set for an event",
      caption: "Buffet service"
    },
    {
      src: "assets/img/decor-table-balloon-arch.webp",
      alt: "Sample photo of a decorated event table with balloon arch",
      caption: "Décor detail"
    },
    {
      src: "assets/img/buffet-chafing-dishes-2.webp",
      alt: "Sample photo of buffet service dishes ready for guests",
      caption: "Event table setup"
    }
  ];

  var lightbox = document.getElementById("lightbox");
  var imgEl = document.getElementById("lightbox-img");
  var captionEl = document.getElementById("lightbox-caption");
  var closeBtn = document.getElementById("lightbox-close");
  var prevBtn = document.getElementById("lightbox-prev");
  var nextBtn = document.getElementById("lightbox-next");
  if (!lightbox || !imgEl || !closeBtn) return;

  var currentIndex = 0;
  var lastTrigger = null;

  function render() {
    var item = ITEMS[currentIndex];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    captionEl.textContent = item.caption + " (" + (currentIndex + 1) + " / " + ITEMS.length + ")";
  }

  function openLightbox(index, trigger) {
    currentIndex = index;
    lastTrigger = trigger || null;
    render();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  }

  function step(delta) {
    currentIndex = (currentIndex + delta + ITEMS.length) % ITEMS.length;
    render();
  }

  document.querySelectorAll("[data-lightbox-index]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-lightbox-index"), 10) || 0;
      openLightbox(idx, btn);
    });
  });

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", function () { step(-1); });
  nextBtn.addEventListener("click", function () { step(1); });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", function (event) {
    if (lightbox.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      step(-1);
    } else if (event.key === "ArrowRight") {
      step(1);
    }
  });
})();
