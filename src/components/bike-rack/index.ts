import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bc-br-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
.bc-br-chips button { padding: 8px 16px; border: 0; border-radius: 0; background: var(--soft); color: var(--ink); font: inherit; font-weight: 700; clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%); cursor: pointer; }
.bc-br-chips button.is-on { background: var(--accent); color: #fff; }
.bc-br { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
.bc-br-item { position: relative; display: grid; gap: 8px; padding-bottom: 16px; background: var(--card); }
.bc-br-item figure { aspect-ratio: 4 / 3; overflow: hidden; background: var(--soft); }
.bc-br-item img { width: 100%; height: 100%; object-fit: cover; }
.bc-br-item > * { margin-inline: 16px; }
.bc-br-item > figure { margin: 0; }
.bc-br-item em { position: absolute; top: 12px; inset-inline-start: 0; padding: 4px 14px; background: #16181d; color: var(--accent-2); font-style: normal; font-size: .76rem; font-weight: 800; }
.bc-br-item b { font-family: var(--display); font-size: 1.25rem; }
.bc-br-item strong { color: var(--accent); }`;

export default class BikeRack extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private tag = "";

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-bike-rack", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), tag: localizedString(row.tag), price: numOf(row.price), image: row.image })).filter((row) => row.name);
    const tags = [...new Set(items.map((row) => row.tag).filter(Boolean))];
    const shown = this.tag ? items.filter((row) => row.tag === this.tag) : items;
    return html`<section id="bikes" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">
        ${heading(cfg)}
        ${items.length ? html`${tags.length > 1 ? html`<div class="bc-br-chips bc-rev"><button type="button" class=${this.tag ? "" : "is-on"} @click=${() => { this.tag = ""; }}>${t({ ar: "الكل", en: "All" })}</button>${tags.map((tag) => html`<button type="button" class=${this.tag === tag ? "is-on" : ""} @click=${() => { this.tag = tag; }}>${tag}</button>`)}</div>` : nothing}
        <div class="bc-br">${shown.map((row, i) => html`<article class="bc-br-item bc-rev" style=${`--i:${i % 4}`}><figure>${img(row.image, row.name)}</figure>${row.tag ? html`<em>${row.tag}</em>` : nothing}<b>${row.name}</b>${row.price ? html`<strong>${priceText(row.price)}</strong>` : nothing}</article>`)}</div>
        <div style="text-align:center;margin-top:22px">${renderCta(cfg.button, String(cfg.url || ""))}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
