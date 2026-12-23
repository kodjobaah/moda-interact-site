(function () {
  "use strict";

  const main = document.querySelector("[data-pricing-endpoint]");
  const plans = document.querySelector("#plans");
  const packs = document.querySelector("#packs");
  const planGrid = document.querySelector("#plan-grid");
  const packGrid = document.querySelector("#pack-grid");
  const promotions = document.querySelector("#promotions");
  const promotionGrid = document.querySelector("#promotion-grid");
  const promotionTemplate = document.querySelector("#promotion-template");
  const planTemplate = document.querySelector("#plan-template");
  const packTemplate = document.querySelector("#pack-template");
  const loading = document.querySelector("#pricing-loading");
  const error = document.querySelector("#pricing-error");
  const { translate, getLocale } = window.ModaI18n;
  let currentRequest;
  let promotionRequest;

  function formatAmount(amountMinor, currency, locale) {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      currencyDisplay: "code",
      minimumFractionDigits: 0,
    }).format(amountMinor / 100);
  }

  function renderPlan(plan, locale, number) {
    const card = planTemplate.content.cloneNode(true);
    card
      .querySelector("article")
      .classList.toggle("featured-plan", plan.featured);
    card.querySelector("h3").textContent = translate(locale, plan.displayName);
    card.querySelector("p").textContent = plan.description;
    const price = card.querySelector(".plan-price");
    price.textContent = formatAmount(
      plan.recurringAmountMinor,
      plan.currency,
      locale,
    );
    if (plan.planKind === "PAID_METERED") {
      const period = document.createElement("span");
      period.className = "price-period";
      period.textContent = translate(locale, "Every 30 days");
      price.append(" ", period);
    }
    card.querySelector(".allowance-number").textContent = number.format(
      plan.includedRecoveryCredits,
    );
    card.querySelector(".allowance-copy").textContent = translate(
      locale,
      plan.allowancePeriod === "LIFETIME"
        ? "Lifetime recovery credits"
        : "Recovery credits every 30 days",
    );
    const highlights = card.querySelector(".plan-feature-list");
    for (const highlight of plan.highlights) {
      const feature = document.createElement("div");
      feature.className = "plan-feature";
      const title = document.createElement("strong");
      const description = document.createElement("span");
      title.textContent = highlight.title;
      description.textContent = highlight.description;
      feature.append(title, description);
      highlights.append(feature);
    }
    if (!highlights.childElementCount) highlights.remove();
    return card;
  }

  function renderPacks(plan, locale, number) {
    const card = packTemplate.content.cloneNode(true);
    card.querySelector("h3").textContent = translate(locale, plan.displayName);
    const list = card.querySelector("ul");
    for (const pack of plan.topUps) {
      const row = document.createElement("li");
      row.className = "pack-bar";
      const label = document.createElement("span");
      const price = document.createElement("strong");
      label.textContent = translate(locale, "{n} recovery credits").replace(
        "{n}",
        number.format(pack.credits),
      );
      price.textContent = formatAmount(pack.amountMinor, pack.currency, locale);
      row.append(label, price);
      list.append(row);
    }
    return card;
  }

  async function loadPricing(locale) {
    currentRequest?.abort();
    const request = new AbortController();
    currentRequest = request;
    const timeout = window.setTimeout(() => request.abort(), 8000);
    loading.hidden = false;
    error.hidden = true;
    plans.hidden = true;
    packs.hidden = true;

    try {
      const url = new URL(main.dataset.pricingEndpoint);
      url.searchParams.set("locale", locale);
      const response = await fetch(url, {
        signal: request.signal,
        credentials: "omit",
      });
      if (currentRequest !== request) return;
      if (!response.ok) throw new Error("Pricing request failed");

      const catalogue = await response.json();
      if (currentRequest !== request) return;
      if (
        catalogue.schemaVersion !== 1 ||
        catalogue.locale !== locale ||
        !Array.isArray(catalogue.plans) ||
        catalogue.plans.length === 0
      ) {
        throw new Error("Pricing catalogue unavailable");
      }

      const number = new Intl.NumberFormat(locale);
      planGrid.replaceChildren(
        ...catalogue.plans.map((plan) => renderPlan(plan, locale, number)),
      );
      const withPacks = catalogue.plans.filter((plan) => plan.topUps.length);
      packGrid.replaceChildren(
        ...withPacks.map((plan) => renderPacks(plan, locale, number)),
      );
      plans.hidden = false;
      packs.hidden = withPacks.length === 0;
    } catch {
      if (currentRequest === request) error.hidden = false;
    } finally {
      window.clearTimeout(timeout);
      if (currentRequest === request) loading.hidden = true;
    }
  }

  async function loadPromotions(locale) {
    promotionRequest?.abort();
    const request = new AbortController();
    promotionRequest = request;
    const timeout = window.setTimeout(() => request.abort(), 8000);
    promotions.hidden = true;
    promotionGrid.replaceChildren();

    try {
      const url = new URL(main.dataset.promotionsEndpoint);
      url.searchParams.set("locale", locale);
      const response = await fetch(url, {
        signal: request.signal,
        credentials: "omit",
      });
      if (!response.ok) return;

      const catalogue = await response.json();
      if (
        promotionRequest !== request ||
        catalogue.schemaVersion !== 1 ||
        catalogue.locale !== locale ||
        !Array.isArray(catalogue.promotions) ||
        catalogue.promotions.length === 0
      ) {
        return;
      }

      const number = new Intl.NumberFormat(locale);
      const date = new Intl.DateTimeFormat(locale, {
        dateStyle: "medium",
        timeStyle: "short",
      });
      const cards = catalogue.promotions.map((promotion) => {
        const card = promotionTemplate.content.cloneNode(true);
        card.querySelector("h3").textContent = promotion.title;
        card.querySelector("p").textContent = promotion.description;
        const details = [
          translate(locale, "{n} recovery credits").replace(
            "{n}",
            number.format(promotion.recoveryCredits),
          ),
        ];
        if (promotion.planName) {
          details.unshift(translate(locale, promotion.planName));
        }
        details.push(
          translate(locale, "Claims close {date}").replace(
            "{date}",
            date.format(new Date(promotion.claimClosesAt)),
          ),
        );
        card.querySelector("strong").textContent = details.join(" · ");
        return card;
      });
      promotionGrid.replaceChildren(...cards);
      promotions.hidden = false;
    } catch {
      // Pricing is still available when the promotions catalogue cannot load.
    } finally {
      window.clearTimeout(timeout);
    }
  }

  document.querySelector("#pricing-retry").addEventListener("click", () => {
    void loadPricing(getLocale());
  });
  window.addEventListener("moda:language-changed", ({ detail: { locale } }) => {
    void loadPricing(locale);
    void loadPromotions(locale);
  });
})();
