(function () {
  var EXTENSIONS = ["jpg", "jpeg", "png", "webp", "gif"];
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-file]"));
  var lightbox = document.getElementById("lightbox");
  var lightboxImage = lightbox ? lightbox.querySelector("img") : null;
  var lightboxCaption = lightbox ? lightbox.querySelector("figcaption") : null;
  var closeButton = lightbox ? lightbox.querySelector("[data-close]") : null;
  var lastFocus = null;

  function probe(url) {
    return new Promise(function (resolve) {
      var image = new Image();
      image.onload = function () { resolve(url); };
      image.onerror = function () { resolve(null); };
      image.src = url;
    });
  }

  function findArtwork(base) {
    var index = 0;
    function next() {
      if (index >= EXTENSIONS.length) return Promise.resolve(null);
      var url = "assets/work/" + base + "." + EXTENSIONS[index];
      index += 1;
      return probe(url).then(function (found) {
        return found || next();
      });
    }
    return next();
  }

  function captionFor(item) {
    var title = item.querySelector("strong");
    var detail = item.querySelector(".gallery-caption span");
    var text = title ? title.textContent.trim() : "";
    if (detail && detail.textContent.trim()) {
      text += (text ? " — " : "") + detail.textContent.trim();
    }
    return text;
  }

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImage) return;
    lastFocus = document.activeElement;
    lightboxImage.src = src;
    lightboxImage.alt = caption;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    if (closeButton) closeButton.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lightboxImage) lightboxImage.removeAttribute("src");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  items.forEach(function (item) {
    var base = item.getAttribute("data-file");
    var image = item.querySelector("img");
    if (!base || !image) return;

    findArtwork(base).then(function (url) {
      if (!url) return;
      image.src = url;
      image.hidden = false;
      item.classList.add("is-ready");
      item.classList.remove("is-empty");

      if (item.hasAttribute("data-lightbox")) {
        item.setAttribute("tabindex", "0");
        item.setAttribute("role", "button");
        item.setAttribute("aria-label", "View " + captionFor(item));
        function show() { openLightbox(url, captionFor(item)); }
        item.addEventListener("click", show);
        item.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            show();
          }
        });
      }
    });
  });

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox || event.target === closeButton) closeLightbox();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeLightbox();
    });
  }
})();
