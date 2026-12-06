import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.bc-pt { position: relative; display: grid; gap: 20px; padding: clamp(28px, 5vw, 50px); background: var(--accent); color: #fff; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%); }
@container (min-width: 820px) { .bc-pt { grid-template-columns: 1fr 1fr; align-items: center; } }
.bc-pt .bc-h2, .bc-pt .bc-kicker { color: inherit; }
.bc-pt-hours { margin-top: 8px; font-weight: 800; color: var(--accent-2); }
.bc-pt-acts { display: grid; gap: 8px; }
.bc-pt-acts a { display: grid; gap: 2px; padding: 14px 20px; background: #16181d; color: #fff; transform: skewX(-8deg); }
.bc-pt-acts a > * { transform: skewX(8deg); }
.bc-pt-acts small { color: var(--accent-2); font-weight: 700; font-size: .76rem; }
.bc-pt-acts b { overflow-wrap: anywhere; }`;

export default class BikePit extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-bike-pit", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`bc-root bc-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="bc-wrap">
        <div class="bc-pt bc-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="bc-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="bc-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="bc-pt-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="bc-pt-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
