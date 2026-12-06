import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bc-cr { display: grid; gap: 24px; }
@container (min-width: 880px) { .bc-cr { grid-template-columns: 1fr 1.4fr; align-items: center; } }
.bc-cr-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; }
.bc-cr-bib { display: grid; gap: 4px; padding: 16px; background: #fff; color: #16181d; border: 2px solid #16181d; text-align: center; box-shadow: inset 0 10px 0 var(--accent); }
.bc-cr-bib img { max-height: 34px; width: auto; margin-inline: auto; }
.bc-cr-bib b { margin-top: 8px; font-family: var(--display); font-size: 1.15rem; }
.bc-cr-bib small { font-size: .74rem; color: #555; }`;

export default class BikeCrew extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-bike-crew", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap bc-cr">
        <div class="bc-rev">
          ${localizedString(cfg.kicker) ? html`<p class="bc-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="bc-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p class="bc-lead">${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="bc-cr-grid bc-rev" style="--i:1">${items.map((row) => row.url
          ? html`<a class="bc-cr-bib" href=${row.url}>${inner(row)}</a>`
          : html`<div class="bc-cr-bib">${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
