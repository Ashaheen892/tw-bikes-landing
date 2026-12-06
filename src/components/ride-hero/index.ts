import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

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
.bc-rh-speed { position: absolute; bottom: 0; inset-inline: 0; height: 12px; background: repeating-linear-gradient(-60deg, var(--accent) 0 14px, var(--accent-2) 14px 28px); }`;

export default class RideHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-ride-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const specs = rows<Record<string, any>>(cfg, "specs").map((row) => localizedString(row.label)).filter(Boolean);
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
}
