import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, numOf, localDigits, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bc-cs { display: grid; gap: 18px; }
@container (min-width: 860px) { .bc-cs { grid-template-columns: 1fr 1fr 1fr; } }
.bc-cs-in { padding: 24px; background: #16181d; color: #fff; }
@container (min-width: 860px) { .bc-cs-in { grid-column: 1 / -1; } }
.bc-cs-in label { display: grid; gap: 10px; font-weight: 700; }
.bc-cs-in input { accent-color: var(--accent-2); }
.bc-cs-box { display: grid; gap: 4px; padding: 24px; background: var(--card); border-top: 8px solid var(--accent); }
.bc-cs-box:nth-child(3) { border-color: var(--accent-2); }
.bc-cs-box:nth-child(4) { border-color: var(--ink); }
.bc-cs-box b { font-family: var(--display); font-size: 2.4rem; line-height: 1.1; }
.bc-cs-box small { color: var(--muted); }`;

export default class CommuteSaver extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private km = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-commute-saver", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const km = this.km || numOf(cfg.start_km, 8);
    const days = numOf(cfg.days, 220);
    const yearKm = km * 2 * days;
    const money = Math.round(yearKm * numOf(cfg.cost_per_km, 0.35));
    const co2 = Math.round(yearKm * 0.17);
    const kcal = Math.round(yearKm * 28);
    return html`<section id="saver" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">
        ${heading(cfg)}
        <div class="bc-cs bc-rev" aria-live="polite">
          <div class="bc-cs-in"><label>${t({ ar: `المسافة إلى العمل: ${localDigits(km)} كم`, en: `Distance to work: ${km} km` })}<input type="range" min="1" max="30" .value=${String(km)} @input=${(e: Event) => { this.km = Number((e.target as HTMLInputElement).value); }} /></label></div>
          <div class="bc-cs-box"><b>${priceText(money)}</b><small>${t({ ar: "توفير وقود وصيانة في السنة", en: "fuel and upkeep saved a year" })}</small></div>
          <div class="bc-cs-box"><b>${localDigits(co2)}</b><small>${t({ ar: "كغ انبعاثات أقل", en: "kg less emissions" })}</small></div>
          <div class="bc-cs-box"><b>${localDigits(kcal)}</b><small>${t({ ar: "سعرة تحرقها", en: "calories burned" })}</small></div>
        </div>
        ${localizedString(cfg.note) ? html`<p class="bc-hint" style="margin-top:12px">${localizedString(cfg.note)}</p>` : nothing}
      </div>
    </section>`;
  }
}
