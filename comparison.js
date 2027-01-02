(function () {
  "use strict";

  const data = window.MODA_COMPARISON;
  const table = document.querySelector("#comparison-matrix");
  if (!data || !table) return;

  const scroll = document.querySelector("#comparison-scroll");
  const controls = document.querySelector("#comparison-controls");
  const search = document.querySelector("#comparison-search");
  const group = document.querySelector("#comparison-group");
  const key = document.querySelector("#comparison-key");
  const result = document.querySelector("#comparison-result");
  const status = {
    yes: ["✓", "Documented"],
    partial: ["◐", "Partial or integration-dependent"],
    unknown: ["□", "Unverified"],
    limited: ["×", "Documented limitation"],
  };
  let locale = document.documentElement.lang || "en";

  function translate(source) {
    return window.MODA_TRANSLATIONS?.messages?.[locale]?.[source] || source;
  }

  function createStatus(code, showLabel) {
    const item = document.createElement("span");
    const [symbol, english] = status[code];
    const label = translate(english);
    const icon = document.createElement("span");
    icon.className = "feature-status feature-status--" + code;
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = symbol;
    item.appendChild(icon);
    const text = document.createElement("span");
    if (!showLabel) {
      text.className = "comparison-visually-hidden";
      item.title = label;
    }
    text.textContent = label;
    item.appendChild(text);
    return item;
  }

  function renderKey() {
    const list = document.createElement("ul");
    Object.keys(status).forEach((code) => {
      const item = document.createElement("li");
      item.appendChild(createStatus(code, true));
      list.appendChild(item);
    });
    key.replaceChildren(list);
  }

  function companyCell(name, reference) {
    const heading = document.createElement("th");
    heading.className = "feature-company";
    heading.scope = "row";
    heading.textContent = name;
    if (reference) heading.classList.add("feature-reference-company");
    return heading;
  }

  function updateHeaderHeight() {
    const heading = table.tHead?.rows[0];
    if (!heading) return;
    const height = heading.getBoundingClientRect().height;
    scroll.style.setProperty("--matrix-heading-height", height + "px");
  }

  function renderMatrix() {
    const available = data.features
      .map((feature, index) => ({ ...feature, index }))
      .filter((feature) => group.value === "all" || group.value === feature.group);
    const query = search.value.trim().toLocaleLowerCase(locale);
    const [reference, ...competitors] = data.products;
    const matches = competitors.filter(([name]) =>
      name.toLocaleLowerCase(locale).includes(query),
    );

    const header = document.createElement("thead");
    const row = header.insertRow();
    const company = document.createElement("th");
    company.className = "feature-company";
    company.scope = "col";
    company.textContent = translate("Company or plugin");
    row.appendChild(company);
    available.forEach(({ label }) => {
      const heading = document.createElement("th");
      heading.scope = "col";
      heading.textContent = translate(label);
      row.appendChild(heading);
    });

    const body = document.createElement("tbody");
    [reference, ...matches].forEach(([name, marks], index) => {
      const product = body.insertRow();
      if (index === 0) product.className = "feature-reference";
      product.appendChild(companyCell(name, index === 0));
      available.forEach(({ index: featureIndex }) => {
        product.insertCell().appendChild(createStatus(marks[featureIndex], false));
      });
    });
    table.replaceChildren(header, body);
    scroll.scrollTop = 0;
    updateHeaderHeight();
    result.hidden = !query;
    result.textContent = matches.length
      ? translate("Matches ({count})").replace("{count}", matches.length.toLocaleString(locale))
      : translate("No matching competitors.");
  }

  function applyLanguage(nextLocale) {
    locale = nextLocale;
    renderKey();
    renderMatrix();
  }

  controls.hidden = false;
  scroll.hidden = false;
  window.addEventListener("moda:language-changed", (event) => {
    applyLanguage(event.detail.locale);
  });
  search.addEventListener("input", renderMatrix);
  group.addEventListener("change", () => {
    scroll.scrollLeft = 0;
    renderMatrix();
  });
  if ("ResizeObserver" in window) {
    new ResizeObserver(updateHeaderHeight).observe(table);
  }
  window.addEventListener("resize", updateHeaderHeight);
  applyLanguage(locale);
})();
