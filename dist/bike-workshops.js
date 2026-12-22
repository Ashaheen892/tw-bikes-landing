var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function linkHref(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value.trim();
  if (Array.isArray(value)) return linkHref(value[0]);
  if (typeof value == "object") {
    const obj = value;
    if (obj.url) return linkHref(obj.url);
    if ("value" in obj) return linkHref(obj.value);
    if (obj.href) return linkHref(obj.href);
  }
  return "";
}
__name(linkHref, "linkHref");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "bc-dark" : scheme === "light" ? "bc-light" : "bc-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Reem+Kufi+Fun:wght@400;500;600;700&family=Tajawal:wght@400;500;700;800&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("bc-kit-font", on), document.getElementById("bc-fonts")) return;
  const link = document.createElement("link");
  link.id = "bc-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("bc-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--bc-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".bc-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".bc-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#16181d; --ink-soft:#3b3e47; --muted:#7b7f8a; --line:#e0ded7; --page:#f4f3ef; --card:#ffffff; --soft:#e9e7e0; --soft-2:#d8d5cb; --accent:#ff5a1f; --accent-2:#ffd23f;", DARK = "--ink:#f1f1f3; --ink-soft:#cfd0d6; --muted:#9a9ca6; --line:rgba(241,241,243,.12); --page:#0f1013; --card:#1a1c21; --soft:#23262d; --soft-2:#2e323b; --accent:#ff7a45; --accent-2:#ffd23f;", baseCss = `
html[data-lp-editing="0"] .bc-empty, html[data-lp-editing="0"] .bc-hint { display: none !important; }
.bc-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.bc-host) { background: #f4f3ef; }
.component-card:has(> .bc-host:not(:empty)) { min-height: 0; }
.bc-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--bc-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
.bc-root.bc-light { ${LIGHT} }
.bc-root.bc-dark { ${DARK} }
.bc-root *, .bc-root *::before, .bc-root *::after { box-sizing: border-box; }
.bc-root img { max-width: 100%; display: block; }
.bc-root :where(a) { color: inherit; text-decoration: none; }
.bc-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.bc-root :where(ul, ol) { padding: 0; list-style: none; }
.bc-root :where(button, a, input, select, textarea) { font: inherit; }
.bc-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.bc-sec { padding-block: clamp(56px, 8vw, 112px); }
.bc-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.bc-head.is-start { margin-inline: 0; text-align: start; }
.bc-lead { color: var(--muted); margin-top: 10px; }
.bc-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.bc-root a.bc-btn, .bc-root button.bc-btn { color: var(--color-primary-reverse, #fff); }
.bc-root a.bc-btn.ghost, .bc-root button.bc-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.bc-root a.bc-btn.ghost:hover, .bc-root button.bc-btn.ghost:hover { border-color: var(--ink); }
.bc-root a.bc-btn.light, .bc-root button.bc-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.bc-btn:focus-visible, .bc-root a:focus-visible, .bc-root button:focus-visible, .bc-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.bc-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.bc-rev.in { opacity: 1; transform: none; }
.bc-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.bc-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.bc-hint { font-size: .72rem; color: var(--muted); }
.bc-kicker { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 8px; color: var(--accent); font-size: .92rem; font-weight: 800; text-transform: uppercase; }
.bc-kicker::before { content: ""; width: 34px; height: 8px; background: repeating-linear-gradient(-60deg, var(--accent) 0 5px, transparent 5px 9px); }
.bc-h2 { font-family: var(--display); font-weight: 700; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.3; }
.bc-btn { border-radius: 0; padding-inline: 28px; font-weight: 800; transform: skewX(-12deg); }
.bc-btn:hover { transform: skewX(-12deg) translateY(-2px); }
.bc-rh .bc-kicker { color: var(--accent-2); }
.bc-rh .bc-kicker::before { background: repeating-linear-gradient(-60deg, var(--accent-2) 0 5px, transparent 5px 9px); }
@media (prefers-reduced-motion: reduce) {
  .bc-rev { opacity: 1; transform: none; transition: none; }
  .bc-root *, .bc-root *::before, .bc-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function emptyCopy() {
  return html`<p class="bc-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="bc-head ${extra}">
    ${kicker ? html`<p class="bc-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="bc-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="bc-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
function mount(host, id, css2) {
  host.classList.add("bc-host"), injectFonts(), injectStyles("bc-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.bc-wk { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px; }
.bc-wk-nut { display: grid; justify-items: center; align-content: center; gap: 4px; width: 160px; aspect-ratio: 1 / 1.1; padding: 16px; background: var(--card); color: var(--ink); text-align: center; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); }
.bc-wk-nut figure { width: 60px; height: 60px; border-radius: 50%; overflow: hidden; background: var(--soft); box-shadow: inset 0 0 0 4px var(--line); }
.bc-wk-nut img { width: 100%; height: 100%; object-fit: cover; }
.bc-wk-nut figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 1.6rem; color: var(--accent); }
.bc-wk-nut small { color: var(--muted); font-size: .74rem; }`, _BikeWorkshops = class _BikeWorkshops extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "bc-bike-workshops", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) })).filter((row) => row.name || row.logo), inner = /* @__PURE__ */ __name((row) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`, "inner");
    return html`<section id="brands" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bc-wk">${items.map((row, at) => row.url ? html`<a class="bc-wk-nut bc-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>` : html`<div class="bc-wk-nut bc-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_BikeWorkshops, "BikeWorkshops");
let BikeWorkshops = _BikeWorkshops;
__decorateClass([
  property({ type: Object })
], BikeWorkshops.prototype, "config");
typeof BikeWorkshops < "u" && BikeWorkshops.registerSallaComponent("salla-bike-workshops");
export {
  BikeWorkshops as default
};
