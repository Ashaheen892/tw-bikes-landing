import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bc-fs { display: grid; gap: 24px; align-items: center; padding: clamp(22px, 4vw, 40px); background: var(--card); border-inline-start: 10px solid var(--accent); }
@container (min-width: 860px) { .bc-fs { grid-template-columns: 1fr 1fr; } }
.bc-fs label { display: grid; gap: 12px; font-weight: 700; }
.bc-fs input { width: 100%; accent-color: var(--accent); }
.bc-fs-cm { font-family: var(--display); font-size: 3rem; line-height: 1; }
.bc-fs-scale { display: flex; gap: 6px; }
.bc-fs-scale span { flex: 1; display: grid; place-items: center; height: 70px; background: var(--soft); transform: skewX(-12deg); font-weight: 800; font-size: 1.2rem; color: var(--muted); }
.bc-fs-scale span.is-on { background: var(--accent); color: #fff; }
.bc-fs-note { margin-top: 12px; color: var(--ink-soft); }`;

export default class FrameSizer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private cm = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-frame-sizer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ size: localizedString(row.size), from: numOf(row.from), to: numOf(row.to), note: localizedString(row.note) })).filter((row) => row.size);
    const cm = this.cm || numOf(cfg.start, 172);
    const hit = items.find((row) => cm >= row.from && cm <= row.to) || items[items.length - 1];
    return html`<section id="size" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">
        ${heading(cfg)}
        ${hit ? html`<div class="bc-fs bc-rev">
          <label>${t({ ar: "طولك", en: "Your height" })}<span class="bc-fs-cm">${localDigits(cm)} <small>${t({ ar: "سم", en: "cm" })}</small></span><input type="range" min="145" max="205" .value=${String(cm)} @input=${(e: Event) => { this.cm = Number((e.target as HTMLInputElement).value); }} /></label>
          <div aria-live="polite">
            <div class="bc-fs-scale">${items.map((row) => html`<span class=${row === hit ? "is-on" : ""}>${row.size}</span>`)}</div>
            <p class="bc-fs-note">${t({ ar: `المقاس المناسب: ${hit.size}`, en: `Your size: ${hit.size}` })}${hit.note ? ` — ${hit.note}` : ""}</p>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
