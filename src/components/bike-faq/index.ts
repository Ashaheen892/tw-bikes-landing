import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bc-fq { max-width: 880px; margin-inline: auto; display: grid; gap: 8px; padding-inline-start: 18px; background: repeating-linear-gradient(180deg, var(--ink) 0 10px, transparent 10px 16px) 0 0 / 6px 100% no-repeat; }
html[dir="rtl"] .bc-fq { background-position: 100% 0; }
.bc-fq details { background: var(--card); }
.bc-fq summary { list-style: none; display: flex; justify-content: space-between; gap: 14px; padding: 16px 20px; cursor: pointer; font-weight: 800; }
.bc-fq summary::-webkit-details-marker { display: none; }
.bc-fq summary::after { content: "+"; display: grid; place-items: center; flex: none; width: 28px; height: 28px; background: var(--accent); color: #fff; font-weight: 800; transform: skewX(-12deg); }
.bc-fq details[open] summary::after { content: "–"; background: #16181d; color: var(--accent-2); }
.bc-fq p { padding: 0 20px 18px; color: var(--ink-soft); }`;

export default class BikeFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-bike-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bc-fq">${items.map((row, at) => html`<details class="bc-rev" style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
