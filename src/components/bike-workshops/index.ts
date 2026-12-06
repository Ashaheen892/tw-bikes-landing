import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bc-wk { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px; }
.bc-wk-nut { display: grid; justify-items: center; align-content: center; gap: 4px; width: 160px; aspect-ratio: 1 / 1.1; padding: 16px; background: var(--card); color: var(--ink); text-align: center; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); }
.bc-wk-nut figure { width: 60px; height: 60px; border-radius: 50%; overflow: hidden; background: var(--soft); box-shadow: inset 0 0 0 4px var(--line); }
.bc-wk-nut img { width: 100%; height: 100%; object-fit: cover; }
.bc-wk-nut figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 1.6rem; color: var(--accent); }
.bc-wk-nut small { color: var(--muted); font-size: .74rem; }`;

export default class BikeWorkshops extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-bike-workshops", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bc-wk">${items.map((row, at) => row.url
          ? html`<a class="bc-wk-nut bc-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="bc-wk-nut bc-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
