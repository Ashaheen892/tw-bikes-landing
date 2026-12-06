import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bc-lg { display: grid; gap: 12px; max-width: 900px; margin-inline: auto; }
.bc-lg-row { display: grid; grid-template-columns: 110px 1fr; gap: 18px; align-items: center; padding: 18px; background: var(--card); border-inline-start: 6px solid var(--accent); }
.bc-lg-km { display: grid; justify-items: center; padding: 10px; background: #16181d; color: var(--accent-2); font-family: ui-monospace, monospace; }
.bc-lg-km b { font-size: 1.6rem; }
.bc-lg-km small { font-size: .7rem; color: #fff; }
.bc-lg-row p { margin-bottom: 6px; }
.bc-lg-row cite { font-style: normal; font-weight: 700; }
.bc-lg-row cite small { color: var(--muted); font-weight: 400; }`;

export default class RiderLog extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-rider-log", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ text: localizedString(row.text), name: localizedString(row.name), km: numOf(row.km), route: localizedString(row.route) })).filter((row) => row.text);
    return html`<section id="riders" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bc-lg">${items.map((row, i) => html`<article class="bc-lg-row bc-rev" style=${`--i:${i % 4}`}>
          <div class="bc-lg-km"><b>${localDigits(row.km)}</b><small>${t({ ar: "كم", en: "km" })}</small></div>
          <div><p>${row.text}</p><cite>${row.name}${row.route ? html` <small>· ${row.route}</small>` : nothing}</cite></div>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
