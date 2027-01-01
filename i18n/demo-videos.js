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
      cs: "OOceigpoU0I",
      da: "9IcCz0RXizw",
      de: "ApFlOuNu5No",
      en: "1VvCnt6qtQo",
      es: "NEOcqzQyEpE",
      fi: "ux3YHq342pI",
      fr: "jl1Wt7Ee1Vg",
      it: "AfsQpyY_lW4",
      ja: "OhVlfXN4a38",
      ko: "XUVfW4FPCgE",
      nb: "0A-tI19zaSQ",
      nl: "iMcSyOQ0KVc",
      pl: "DjnKA77ce6o",
      "pt-BR": "nzaDB37lMsg",
      "pt-PT": "gaNTi8IC2FA",
      sv: "XO3uDKxBLUI",
      th: "HEAJFb03Xuo",
      tr: "K9_zulEcleM",
      "zh-Hans": "QSS95IoRXVE",
      "zh-Hant": "zlSm2_7DXYE",
    },
    shopify: {
      cs: "jxEvBnI4vB4",
      da: "-qm716HKZ2g",
      de: "ONYwG948YHI",
      en: "SPbPwu_R0Lw",
      es: "_HH8h_vut0o",
      fi: "PhS8DR0-Y_E",
      fr: "EMXI7jd8GdY",
      it: "pes5weVTmsE",
      ja: "3G7Y8d4zm8c",
      ko: "DMpnp7fPDjI",
      nb: "Sd5TVPOggVE",
      nl: "Jl_gs5_3EIQ",
      pl: "64ftk8JQs7s",
      "pt-BR": "Gm9Bxwzsnlw",
      "pt-PT": "DnpKU6FTnS0",
      sv: "Xggz1Fykd2o",
      th: "lOiSUWpeVk4",
      tr: "0hT_jv0-VG0",
      "zh-Hans": "v2hgmfbRsPs",
      "zh-Hant": "v2i5SK-gNp4",
    },
  };
  const conversationVideoIds = {
    cs: "b9CmmMfTUAU",
    da: "4Fm1yYUL27Q",
    de: "K6geP9LiJ_0",
    en: "IUm60M7kfPw",
    es: "jMstkR0K0qs",
    fi: "4skWfjM7aDA",
    fr: "GNw87Zq62KI",
    it: "6ay6mKih8WM",
    ja: "Z_psq674Rzw",
    ko: "0PrLe9Hf9TI",
    nb: "t90CVBF2tsU",
    nl: "yUeNEj0KifA",
    pl: "ZIiuM-8oZVo",
    "pt-BR": "mFFoF_8DluM",
    "pt-PT": "t2Miq48GA6s",
    sv: "XX2YaOt9H8c",
    th: "LXAohOcKEDo",
    tr: "yHLyXgY6zJg",
    "zh-Hans": "GU0uS3OJQGs",
    "zh-Hant": "_P56_2SkRIY",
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

  function updateLocalizedDemo(demo, videoId) {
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

    const conversationDemo = document.querySelector("[data-conversation-demo]");
    if (conversationDemo) {
      updateLocalizedDemo(conversationDemo, conversationVideoIds[locale]);
    }

    const outreachDemos = document.querySelector(".targeted-outreach-demos");
    if (!outreachDemos) return;

    outreachDemos
      .querySelectorAll("[data-targeted-outreach-platform]")
      .forEach((demo) => {
        const videos = targetedOutreachVideoIds[demo.dataset.targetedOutreachPlatform];
        updateLocalizedDemo(demo, videos?.[locale]);
      });
    outreachDemos.hidden = !outreachDemos.querySelector("article:not([hidden])");
  });
})();
