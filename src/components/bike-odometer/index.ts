import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.bc-od { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; }
.bc-od-cell { display: grid; gap: 10px; padding: 20px; background: #16181d; color: #fff; }
.bc-od-cell b { justify-self: start; padding: 6px 14px; background: #000; color: var(--accent-2); font: 700 2.2rem/1.1 ui-monospace, monospace; letter-spacing: .12em; box-shadow: inset 0 0 0 2px rgba(255,255,255,.15); }
.bc-od-cell span { color: rgba(255,255,255,.75); font-size: .9rem; }
.bc-od-cell::after { content: ""; height: 6px; background: repeating-linear-gradient(-60deg, var(--accent) 0 14px, var(--accent-2) 14px 28px); }`;

export default class BikeOdometer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".bc-od-cell b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-bike-odometer", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bc-od">${items.map((row, at) => html`<div class="bc-od-cell bc-rev" style=${`--i:${at}`}><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
