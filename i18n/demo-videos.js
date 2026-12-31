(function () {
  "use strict";

  const localizedVideoIds = {
    shopify: {
      cs: "AVnW85tKCwc",
      da: "qqh1LP80nmU",
      de: "ywAPi2i1oH0",
      en: "YatKWIlsqCc",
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
  const targetedOutreachVideoIds = {
    woocommerce: {
      cs: "JmW_YoqkXwM",
      da: "q146nShJtnE",
      de: "QYFE-GJE2Ig",
      en: "eBisbjuEMXg",
      es: "91BvWZgEkgg",
      fi: "nkcSoSr5bWc",
      fr: "c5QTVZJQtMw",
      it: "SxGwLUMQFCg",
      ja: "QQgd4znnxX0",
      ko: "XUVfW4FPCgE",
      nb: "0A-tI19zaSQ",
      nl: "iMcSyOQ0KVc",
      pl: "DjnKA77ce6o",
      "pt-BR": "nzaDB37lMsg",
      "pt-PT": "wzFunGPbn1w",
      sv: "k-tJI9P0Vgc",
      th: "HEAJFb03Xuo",
      tr: "sQWi4lyWCc8",
      "zh-Hans": "QSS95IoRXVE",
      "zh-Hant": "zlSm2_7DXYE",
    },
    shopify: {
      cs: "dihSBJN0ous",
      da: "oZdRqfyyO-4",
      de: "_HKdIIUDfEE",
      en: "x1Fp2MoMtKw",
      es: "s9Gomj4h3KM",
      fi: "PEfO8y2OUrc",
      fr: "ysav4BddR5M",
      it: "StClBTMDJzA",
      ja: "Ih9bMN-EZ8k",
      ko: "XJjz4PvVXXk",
      nb: "yRPde_nOcIs",
      nl: "zOuTzBtjvbI",
      pl: "Df7qzzK2QDk",
      "pt-BR": "rZteppWST2o",
      "pt-PT": "eYyUNS3GBTA",
      sv: "GLqQQ2ksunQ",
      th: "iB_e1PqxwgM",
      tr: "Np_1iH33y_Y",
      "zh-Hans": "cTtIjRphCpA",
      "zh-Hant": "k5xdA6jLSDs",
    },
  };
  const englishUrls = new WeakMap();
  const videoIdPattern = /^[A-Za-z0-9_-]{11}$/;

  function updateVideo(player, watchLink, embedUrl, watchUrl) {
    if (player.getAttribute("src") !== embedUrl) {
      player.setAttribute("src", embedUrl);
    }
    if (watchLink.getAttribute("href") !== watchUrl) {
      watchLink.setAttribute("href", watchUrl);
    }
  }

  function youtubeUrls(videoId) {
    return {
      embed: `https://www.youtube.com/embed/${videoId}`,
      watch: `https://www.youtube.com/watch?v=${videoId}`,
    };
  }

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
      const urls = hasLocalizedVideo ? youtubeUrls(videoId) : fallback;
      updateVideo(player, watchLink, urls.embed, urls.watch);
    });

    const outreachDemos = document.querySelector(".targeted-outreach-demos");
    if (!outreachDemos) return;

    outreachDemos
      .querySelectorAll("[data-targeted-outreach-platform]")
      .forEach((demo) => {
        const videos = targetedOutreachVideoIds[demo.dataset.targetedOutreachPlatform];
        const videoId = videos?.[locale];
        const player = demo.querySelector("iframe");
        const watchLink = demo.querySelector("a");

        demo.hidden = typeof videoId !== "string" || !videoIdPattern.test(videoId);
        if (demo.hidden) {
          player.removeAttribute("src");
          watchLink.removeAttribute("href");
          return;
        }

        const urls = youtubeUrls(videoId);
        updateVideo(player, watchLink, urls.embed, urls.watch);
      });
    outreachDemos.hidden = !outreachDemos.querySelector("article:not([hidden])");
  });
})();
