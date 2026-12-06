import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, linesOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bc-tp-tabs { display: flex; flex-wrap: wrap; gap: 0; margin-bottom: 22px; }
.bc-tp-tabs button { padding: 12px 24px; margin-inline-end: -2px; border: 2px solid var(--ink); background: none; color: var(--ink); font: inherit; font-weight: 800; transform: skewX(-12deg); cursor: pointer; }
.bc-tp-tabs button.is-on { background: #16181d; color: var(--accent-2); }
.bc-tp-card { display: grid; gap: 0; background: var(--card); }
@container (min-width: 860px) { .bc-tp-card { grid-template-columns: 1.2fr 1fr; } }
.bc-tp-card figure { min-height: 300px; background: var(--soft); }
.bc-tp-card img { width: 100%; height: 100%; object-fit: cover; }
.bc-tp-info { display: grid; gap: 12px; align-content: center; padding: clamp(20px, 4vw, 40px); }
.bc-tp-info h3 { font-family: var(--display); font-size: 2rem; }
.bc-tp-info li { padding: 8px 0; border-bottom: 1px dashed var(--line); }
.bc-tp-info li::before { content: "▶"; margin-inline-end: 10px; color: var(--accent); font-size: .7rem; }
.bc-tp-info strong { font-size: 1.5rem; }`;

export default class TerrainPick extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-terrain-pick", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), bike: localizedString(row.bike), points: linesOf(localizedString(row.points)), price: numOf(row.price), image: row.image })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="terrain" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="bc-tp-tabs bc-rev" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; }}>${row.name}</button>`)}</div>
        <div class="bc-tp-card bc-rev" style="--i:1" role="tabpanel">
          <figure>${img(item.image, item.bike)}</figure>
          <div class="bc-tp-info"><h3>${item.bike}</h3><ul>${item.points.map((point) => html`<li>${point}</li>`)}</ul>${item.price ? html`<strong>${t({ ar: "يبدأ من ", en: "From " })}${priceText(item.price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
