(function () {
  "use strict";

  const localizedVideoIds = {
    shopify: {},
    woocommerce: {
      "pt-PT": "6ec6gJ-dz2Q",
    },
  };
  const englishUrls = new WeakMap();
  const videoIdPattern = /^[A-Za-z0-9_-]{11}$/;

  window.addEventListener("moda:language-changed", ({ detail: { locale } }) => {
    document.querySelectorAll("[data-demo-platform]").forEach((demo) => {
      const player = demo.querySelector("iframe[src]");
      const watchLink = demo.querySelector("a[href]");
      if (!player || !watchLink) return;

      if (!englishUrls.has(demo)) {
        englishUrls.set(demo, {
          embed: player.getAttribute("src"),
          watch: watchLink.getAttribute("href"),
        });
      }

      const fallback = englishUrls.get(demo);
      const videoId = localizedVideoIds[demo.dataset.demoPlatform]?.[locale];
      const hasLocalizedVideo =
        typeof videoId === "string" && videoIdPattern.test(videoId);
      const embedUrl = hasLocalizedVideo
        ? `https://www.youtube.com/embed/${videoId}`
        : fallback.embed;
      const watchUrl = hasLocalizedVideo
        ? `https://www.youtube.com/watch?v=${videoId}`
        : fallback.watch;

      if (player.getAttribute("src") !== embedUrl) {
        player.setAttribute("src", embedUrl);
      }
      if (watchLink.getAttribute("href") !== watchUrl) {
        watchLink.setAttribute("href", watchUrl);
      }
    });
  });
})();
