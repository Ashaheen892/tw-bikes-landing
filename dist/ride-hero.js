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
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "bc-btn ghost" : tone === "light" ? "bc-btn light" : "bc-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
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
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading="lazy" decoding="async" />` : html`<span class="bc-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function priceText(amount) {
  const sar = `${localDigits(Math.round(amount).toLocaleString("en-US"))} ${t({ ar: "ر.س", en: "SAR" })}`, api = window.Salla;
  if (api != null && api.money)
    try {
      const formatted = String(api.money(amount)).trim();
      if (/(?:ر\.?\s?س|\bSAR\b|\bSR\b)/.test(formatted) && !/(?:ج\.?\s?م|EGP|USD|\$|AED|د\.?\s?إ)/.test(formatted)) return formatted;
    } catch {
    }
  return sar;
}
__name(priceText, "priceText");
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
const css = `.bc-rh { position: relative; display: grid; overflow: hidden; padding: 0; background: #16181d; color: #fff; }
@container (min-width: 960px) { .bc-rh { grid-template-columns: 1fr 1.1fr; min-height: 620px; } }
.bc-rh-copy { position: relative; z-index: 1; display: grid; align-content: center; gap: 16px; justify-items: start; padding: clamp(36px, 6vw, 80px) clamp(22px, 5vw, 70px); }
.bc-rh-title { font-family: var(--display); font-size: clamp(2.6rem, 6vw, 4.6rem); line-height: 1.2; }
.bc-rh-title em { font-style: normal; display: inline-block; padding: 0 12px; background: var(--accent); transform: skewX(-12deg); }
.bc-rh-text { color: rgba(255,255,255,.78); max-width: 44ch; }
.bc-rh-specs { display: flex; flex-wrap: wrap; gap: 0; }
.bc-rh-specs span { padding: 8px 18px; border: 2px solid rgba(255,255,255,.25); margin-inline-end: -2px; transform: skewX(-12deg); font-size: .86rem; font-weight: 700; }
.bc-rh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.bc-rh-buy strong { font-size: 1.8rem; color: var(--accent-2); }
.bc-rh-pic { position: relative; min-height: 340px; }
@container (min-width: 960px) { .bc-rh-pic { clip-path: polygon(16% 0, 100% 0, 100% 100%, 0 100%); } html[dir="rtl"] .bc-rh-pic { clip-path: polygon(0 0, 84% 0, 100% 100%, 0 100%); } }
.bc-rh-pic img, .bc-rh-pic .bc-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.bc-rh-speed { position: absolute; bottom: 0; inset-inline: 0; height: 12px; background: repeating-linear-gradient(-60deg, var(--accent) 0 14px, var(--accent-2) 14px 28px); }`, _RideHero = class _RideHero extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "bc-ride-hero", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), title = localizedString(cfg.title), price = numOf(cfg.price), specs = rows(cfg, "specs").map((row) => localizedString(row.label)).filter(Boolean);
    return html`<section class=${`bc-root bc-rh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-rh-copy bc-rev">
        ${localizedString(cfg.kicker) ? html`<p class="bc-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
        <h1 class="bc-rh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
        ${localizedString(cfg.text) ? html`<p class="bc-rh-text">${localizedString(cfg.text)}</p>` : nothing}
        ${specs.length ? html`<div class="bc-rh-specs">${specs.map((spec) => html`<span>${spec}</span>`)}</div>` : nothing}
        <div class="bc-rh-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
      </div>
      <figure class="bc-rh-pic">${img(cfg.image, title)}</figure>
      <span class="bc-rh-speed" aria-hidden="true"></span>
    </section>`;
  }
};
__name(_RideHero, "RideHero");
let RideHero = _RideHero;
__decorateClass([
  property({ type: Object })
], RideHero.prototype, "config");
typeof RideHero < "u" && RideHero.registerSallaComponent("salla-ride-hero");
export {
  RideHero as default
};
