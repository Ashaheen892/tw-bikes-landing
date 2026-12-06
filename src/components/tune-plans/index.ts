import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, linesOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bc-tn { display: grid; gap: 16px; }
@container (min-width: 860px) { .bc-tn { grid-template-columns: repeat(var(--n), 1fr); align-items: stretch; } }
.bc-tn-plan { display: grid; gap: 12px; align-content: start; padding: 24px; border: 3px solid var(--line); background: var(--card); text-align: start; color: var(--ink); font: inherit; cursor: pointer; }
.bc-tn-plan.is-on { border-color: var(--accent); box-shadow: 8px 8px 0 var(--accent); }
.bc-tn-plan h3 { font-family: var(--display); font-size: 1.6rem; }
.bc-tn-plan strong { font-size: 2rem; }
.bc-tn-plan li { padding: 4px 0; }
.bc-tn-plan li::before { content: "✓"; margin-inline-end: 8px; color: var(--accent); font-weight: 800; }`;

export default class TunePlans extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 1;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-tune-plans", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), price: numOf(row.price), points: linesOf(localizedString(row.points)) })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    return html`<section id="service" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bc-tn" style=${`--n:${items.length}`} role="radiogroup">${items.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === at ? "true" : "false"} class=${`bc-tn-plan bc-rev ${i === at ? "is-on" : ""}`} style=${`--i:${i}`} @click=${() => { this.at = i; }}><h3>${row.name}</h3><strong>${priceText(row.price)}</strong><ul>${row.points.map((point) => html`<li>${point}</li>`)}</ul></button>`)}</div>
        <div style="text-align:center;margin-top:22px">${renderCta(cfg.button, String(cfg.url || ""))}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
