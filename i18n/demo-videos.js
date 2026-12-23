(function () {
  "use strict";

  const localizedVideoIds = {
    shopify: {
      cs: "AVnW85tKCwc",
      da: "qqh1LP80nmU",
      de: "ywAPi2i1oH0",
      en: "_M-a9leJd94",
      es: "AOlGHjwCz2M",
      fi: "ur84V-LwIW8",
      fr: "LHru9hVF7co",
      it: "Ge1Hy5XjLj8",
      ja: "PEgN9l9hdKk",
      ko: "Wacq0uV99RE",
      nb: "Q6ukSbKyPIo",
      nl: "ejiwYzcQLeY",
      pl: "e_GDLd6gjXM",
      "pt-BR": "fqgdEZdSSOw",
      "pt-PT": "KZiobhXzAIs",
      sv: "lbFh7Kit3xM",
      th: "mkpodmKvNP4",
      tr: "8x1Tbr_4VsM",
      "zh-Hans": "stqDz9A5Kp4",
      "zh-Hant": "2pn3qlXQJk0",
    },
    woocommerce: {
      cs: "l88KyLoiTyE",
      da: "HrqBYP4ronA",
      de: "e71xg7v6s_o",
      es: "REUh_ydgTOc",
      fi: "1ovgt7lFuXE",
      fr: "kKh-P_ZykAM",
      it: "57NqFpIw8BU",
      ja: "YfsgrOs7xMc",
      ko: "k8rUDw6iXJE",
      nb: "WKQOUv1dM7o",
      nl: "Y6lzsKCR9N4",
      pl: "2YXfDh4lUbs",
      "pt-BR": "-URFRa-u-ZE",
      "pt-PT": "6ec6gJ-dz2Q",
      sv: "51G1TW4J-ZE",
      th: "XDrZuT2OKTU",
      tr: "-lgiKvcac4g",
      "zh-Hans": "9pxUG4YhW74",
      "zh-Hant": "Xu1pWECcKhE",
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
