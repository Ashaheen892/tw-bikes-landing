import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.bc-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: bc-ofin .35s ease; }
@keyframes bc-ofin { from { opacity: 0; } }
.bc-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.bc-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.bc-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.bc-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.bc-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.bc-of-time b { font-variant-numeric: tabular-nums; }
.bc-of-note { display: block; opacity: .75; font-size: .76rem; }
.bc-of-pic img, .bc-of-pic .bc-ph { width: 100%; height: 100%; object-fit: cover; }

.bc-of-card { position: relative; display: grid; gap: 20px; align-items: center; max-width: 860px; margin-inline: auto; padding: clamp(40px, 5vw, 56px) clamp(24px, 4vw, 48px); background: #fff; color: #16181d; border: 3px solid #16181d; box-shadow: inset 0 18px 0 #ff5a1f, 10px 10px 0 #ffd23f; }
@container (min-width: 760px) { .bc-of-card { grid-template-columns: auto 1fr 190px; } }
.bc-of-pins { position: absolute; inset: 0; pointer-events: none; }
.bc-of-pins i { position: absolute; width: 14px; height: 14px; border-radius: 50%; background: #c7c7c7; box-shadow: inset 0 2px 2px rgba(0,0,0,.3); }
.bc-of-pins i:nth-child(1) { top: 28px; left: 14px; } .bc-of-pins i:nth-child(2) { top: 28px; right: 14px; }
.bc-of-pins i:nth-child(3) { bottom: 14px; left: 14px; } .bc-of-pins i:nth-child(4) { bottom: 14px; right: 14px; }
.bc-of-big { font: 800 clamp(3.8rem, 10vw, 6rem)/1 ui-monospace, monospace; color: #16181d; }
.bc-of-body { display: grid; gap: 10px; justify-items: start; }
.bc-of-kick { font-weight: 800; color: #ff5a1f; text-transform: uppercase; }
.bc-of-title { font-family: var(--display); font-size: clamp(1.8rem, 4vw, 2.5rem); line-height: 1.3; }
.bc-of-code { border: 2px solid #16181d; }
.bc-of-code code { color: #16181d; }
.bc-of-code button { background: #16181d; color: #ffd23f; }
.bc-of-pic { aspect-ratio: 1; overflow: hidden; clip-path: polygon(12% 0, 100% 0, 88% 100%, 0 100%); }`;

export default class BikeOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "bc-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bc-bike-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`bc-of-card ${inPop ? "is-pop" : "bc-rev"}`}>
      <span class="bc-of-pins" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      ${localizedString(cfg.percent) ? html`<p class="bc-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="bc-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="bc-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="bc-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="bc-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="bc-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="bc-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="bc-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="bc-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`bc-root bc-sec bc-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="bc-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="bc-of-popin"><button type="button" class="bc-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
