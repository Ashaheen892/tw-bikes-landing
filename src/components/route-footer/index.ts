import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { flag, getCollectionItems, getConfig, linkHref, localizedString, t, unwrapValue, watchLocale } from "../../utils/config.js";
import { announceBar, announceCss, announceTone } from "../../utils/announce.js";
import { clearDocks, syncDocks, type DockNodes } from "../../utils/dock.js";
import { currentTone, schemeOf } from "../../utils/landing.js";
import { baseCss, injectFonts, injectStyles, sectionStyle } from "../../utils/styles.js";

const css = `.bc-foot { position: relative; background: var(--bc-section-bg, #16181d); color: #e8e8ea; padding-block: 56px 24px; font-size: .92rem; }
.bc-foot::before { content: ""; position: absolute; top: 0; inset-inline: 0; height: 8px; background: repeating-linear-gradient(-60deg, var(--accent) 0 14px, var(--accent-2) 14px 28px); }
.bc-foot a { color: inherit; }
.bc-route { position: relative; display: grid; gap: 30px; padding-inline-start: 34px; }
.bc-route::before { content: ""; position: absolute; top: 8px; bottom: 8px; inset-inline-start: 9px; border-inline-start: 3px dashed #ff5a1f; }
@container (min-width: 900px) {
  .bc-route { grid-template-columns: 1.4fr repeat(3, 1fr); padding-inline-start: 0; padding-top: 34px; }
  .bc-route::before { top: 9px; bottom: auto; inset-inline: 8px; border-inline-start: 0; border-top: 3px dashed #ff5a1f; }
}
.bc-stop { position: relative; display: grid; gap: 8px; align-content: start; }
.bc-stop > i { position: absolute; top: 0; inset-inline-start: -34px; width: 22px; height: 22px; border-radius: 50%; background: #16181d; border: 4px solid #ffd23f; }
@container (min-width: 900px) { .bc-stop > i { top: -34px; inset-inline-start: 0; } }
.bc-stop-start > i { background: #ff5a1f; border-color: #ff5a1f; }
.bc-stop-end > i { border-radius: 0; background: repeating-conic-gradient(#fff 0 25%, #16181d 0 50%) 0 0 / 8px 8px; border-color: #fff; }
.bc-flogo { font-family: var(--display); font-size: 2rem; line-height: 1.2; color: #ffd23f; }
.bc-flogo img { height: 44px; width: auto; }
.bc-stop small { opacity: .7; text-transform: uppercase; letter-spacing: .1em; }
.bc-stop p { opacity: .8; }
.bc-stop h5 { margin: 0 0 4px; font-size: 1rem; font-weight: 800; color: #ffd23f; }
.bc-stop > a:hover { color: #ff5a1f; }
.bc-social { display: flex; flex-wrap: wrap; gap: 6px; }
.bc-social a { display: grid; place-items: center; width: 40px; height: 40px; background: rgba(255,255,255,.1); transform: skewX(-10deg); }
.bc-social a:hover { background: #ff5a1f; }
.bc-social svg { width: 17px; height: 17px; display: block; transform: skewX(10deg); }
.bc-pay { display: flex; flex-wrap: wrap; gap: 6px; }
.bc-pay img { width: 32px; height: 32px; background: #fff; padding: 3px; }
.bc-pay span { padding: 3px 8px; border: 1px solid rgba(255,255,255,.3); font-size: .72rem; }
.bc-foot-copy { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 24px; margin-top: 34px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.12); font-size: .78rem; opacity: .8; }
.bc-totop, .bc-top { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 40px; padding: 6px 18px; border: 0; background: #ffd23f; color: #16181d; font-weight: 800; transform: skewX(-12deg); cursor: pointer; font-family: var(--sans); }
.bc-top { display: none; }
.bc-dock { position: fixed; z-index: 80; display: inline-flex; align-items: center; justify-content: center; gap: .4rem; min-width: 3.4rem; min-height: 3.4rem; padding: .35rem 1rem; border: 0; border-radius: 0; background: #ff5a1f; color: #fff; clip-path: polygon(10% 0, 100% 0, 90% 100%, 0 100%); font-family: var(--font-main, inherit); font-size: .82rem; font-weight: 800; cursor: pointer; text-decoration: none; }
.bc-dock--top { background: #ffd23f; color: #16181d; }
.bc-dock[hidden] { display: none; }
.bc-dock svg { width: 1.3rem; height: 1.3rem; display: block; }
.bc-dock--wa { width: 3.8rem; padding: 0; }`;

function socialIcon(name: string) {
  if (name === "instagram") return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"></rect><circle cx="12" cy="12" r="3.2"></circle><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none"></circle></svg>`;
  if (name === "snapchat") return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 4c2.4 0 4 1.8 4 4.2 0 1.2-.2 2 .4 2.6.3.3.8.4 1.1.6.4.3.3 1-.2 1.2-.8.3-1.3.2-1.7.6-.3.3-.4.8-.2 1.4.2.5-.2.9-.8.9-.7 0-1.1.4-1.6.7-.4.2-.7.2-1 .2s-.6 0-1-.2c-.5-.3-.9-.7-1.6-.7-.6 0-1-.4-.8-.9.2-.6.1-1.1-.2-1.4-.4-.4-.9-.3-1.7-.6-.5-.2-.6-.9-.2-1.2.3-.2.8-.3 1.1-.6.6-.6.4-1.4.4-2.6C8 5.8 9.6 4 12 4Z"></path></svg>`;
  if (name === "tiktok") return html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 6c.6 2.2 2 3.6 4 4v2.2c-1.4 0-2.7-.4-4-1.2v5.2a5.2 5.2 0 1 1-5.2-5.2c.3 0 .6 0 .8.1v2.3a2.9 2.9 0 1 0 2 2.8V6H14Z"></path></svg>`;
  if (name === "whatsapp") return html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 4.2A7.8 7.8 0 0 0 5.3 16l-.7 3.2 3.3-.7A7.8 7.8 0 1 0 12 4.2Zm3.7 10.3c-.2.5-1 .9-1.4 1-.4.1-.8.1-1.3-.1-.3-.1-.7-.2-1.2-.5-2.1-1.1-3.4-3.2-3.5-3.4-.1-.2-.9-1.2-.9-2.3s.6-1.6.8-1.8c.2-.2.4-.3.6-.3h.4c.2 0 .3 0 .5.4.2.5.6 1.6.7 1.7.1.2 0 .3-.1.5l-.3.4c-.1.1-.2.2 0 .4.2.3.7 1 1.5 1.6.6.5 1.1.6 1.3.5l.4-.3c.2-.1.3-.1.5 0 .2.2 1 .8 1.1 1 .1.1.1.3 0 .5Z"></path></svg>`;
  if (name === "youtube") return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="7" width="17" height="11" rx="2.5"></rect><path d="m11 10 4 2.2-4 2.2V10Z" fill="currentColor" stroke="none"></path></svg>`;
  if (name === "x") return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>`;
  return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="7"></circle></svg>`;
}

export default class RouteFooter extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private storeName = "";
  @state() private dark = false;
  @state() private raised = false;
  @state() private atFooter = false;
  private stop = () => {};
  private docks: DockNodes = { wa: null, top: null };
  private seen?: IntersectionObserver;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.classList.add("bc-host");
    injectFonts();
    injectStyles("bc-base", baseCss);
    injectStyles("bc-announce", announceCss("bc", "gear"));
    injectStyles("bc-route-footer", css);
    const stopLocale = watchLocale(this);
    const onTone = () => { this.dark = currentTone() === "dark"; };
    window.addEventListener("bc-tone", onTone);
    this.dark = currentTone() === "dark";
    this.stop = () => {
      stopLocale();
      window.removeEventListener("bc-tone", onTone);
    };
    document.addEventListener("scroll", this.onScroll, { capture: true, passive: true });
    const api = (window as any).Salla;
    const read = () => {
      this.storeName = api?.config?.get("store.name") || "";
    };
    read();
    api?.onReady?.().then(read);
    this.onScroll();
  }

  disconnectedCallback() {
    this.stop();
    document.removeEventListener("scroll", this.onScroll, { capture: true });
    this.seen?.disconnect();
    clearDocks(this.docks);
    super.disconnectedCallback();
  }

  protected updated() {
    this.docks = syncDocks(getConfig(this.config), "bc", this.docks, this.toTop, { hideTop: this.atFooter, topText: true });
    const button = this.querySelector(".bc-totop");
    this.seen?.disconnect();
    if (!button) {
      this.atFooter = false;
      return;
    }
    this.seen = new IntersectionObserver(([entry]) => {
      this.atFooter = entry.isIntersecting;
    }, { threshold: 0.5 });
    this.seen.observe(button);
  }

  private shown(value: unknown): boolean {
    if (value == null || value === "") return true;
    return flag(value);
  }

  private onScroll = (event?: Event) => {
    const target = event?.target;
    const nested = target instanceof Element ? target.scrollTop : 0;
    const top = Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0, nested);
    const next = top > 360;
    if (next !== this.raised) this.raised = next;
  };

  private toTop = (event: Event) => {
    event.preventDefault();
    const docs = [document];
    try {
      if (window.parent && window.parent !== window) docs.push(window.parent.document);
    } catch { /* the parent page is a different site */ }
    const nodes = new Set<Element>();
    docs.forEach((doc) => {
      nodes.add(doc.documentElement);
      if (doc.body) nodes.add(doc.body);
      if (doc.scrollingElement) nodes.add(doc.scrollingElement);
      doc.querySelectorAll("*").forEach((el) => {
        if (el.scrollTop > 0) nodes.add(el);
      });
    });
    let node: Element | null = this;
    while (node) {
      nodes.add(node);
      node = node.parentElement;
    }
    nodes.forEach((el) => {
      try { el.scrollTo({ top: 0, behavior: "smooth" }); } catch { el.scrollTop = 0; }
    });
  };

  render() {
    const cfg = getConfig(this.config);
    const brand = localizedString(cfg.brand) || this.storeName || t({ ar: "المتجر", en: "Store" });
    const showTop = this.shown(cfg.show_top);
    const topLabel = localizedString(cfg.top_label) || t({ ar: "العودة للأعلى", en: "Back to top" });
    const mark = localizedString(cfg.mark);
    const columns = [1, 2].map((index) => ({
      title: localizedString(cfg[`col${index}_title`]),
      links: getCollectionItems<Record<string, any>>(cfg[`col${index}`], `col${index}`)
        .map((item) => ({ label: localizedString(item.label), url: linkHref(item.url) || "#" }))
        .filter((item) => item.label),
    })).filter((column) => column.title || column.links.length);
    const socialTitle = localizedString(cfg.col3_title);
    const socials = getCollectionItems<Record<string, any>>(cfg.social, "social")
      .map((item) => ({
        network: String(unwrapValue(item.network) || "instagram"),
        url: linkHref(item.url) || "#",
        label: ({
          instagram: t({ ar: "إنستغرام", en: "Instagram" }),
          snapchat: t({ ar: "سناب شات", en: "Snapchat" }),
          tiktok: t({ ar: "تيك توك", en: "TikTok" }),
          whatsapp: t({ ar: "واتساب", en: "WhatsApp" }),
          x: t({ ar: "إكس", en: "X" }),
          youtube: t({ ar: "يوتيوب", en: "YouTube" }),
        } as Record<string, string>)[String(unwrapValue(item.network) || "instagram")] || t({ ar: "تواصل", en: "Social" }),
      }))
      .filter((item) => item.url);
    const pays = getCollectionItems<Record<string, any>>(cfg.payments, "payments")
      .map((item) => ({ image: String(item.image || ""), label: localizedString(item.label) }))
      .filter((item) => item.image || item.label);
    const logo = (this.dark && cfg.logo_dark) || cfg.logo;

    return html`${announceBar(cfg, "bc", `bc-root ${schemeOf(cfg)}`, announceTone(cfg))}
    <footer class=${`bc-root bc-foot ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bc-wrap">
        <div class="bc-route">
          <div class="bc-stop bc-stop-start">
            <i aria-hidden="true"></i>
            <a href="#" class="bc-flogo">${logo ? html`<img src=${logo} alt=${brand} />` : html`${brand}`}</a>
            ${mark ? html`<small>${mark}</small>` : nothing}
            ${localizedString(cfg.about) ? html`<p>${localizedString(cfg.about)}</p>` : nothing}
          </div>
          ${columns.map((column) => html`<div class="bc-stop">
            <i aria-hidden="true"></i>
            ${column.title ? html`<h5>${column.title}</h5>` : nothing}
            ${column.links.map((link) => html`<a href=${link.url}>${link.label}</a>`)}
          </div>`)}
          <div class="bc-stop bc-stop-end">
            <i aria-hidden="true"></i>
            ${socialTitle ? html`<h5>${socialTitle}</h5>` : nothing}
            <div class="bc-social">${socials.map((item) => html`<a href=${item.url} aria-label=${item.label} target="_blank" rel="noopener noreferrer">${socialIcon(item.network)}</a>`)}</div>
            ${pays.length ? html`<div class="bc-pay">${pays.map((pay) => pay.image ? html`<img src=${pay.image} alt=${pay.label} width="32" height="32" title=${pay.label} />` : html`<span>${pay.label}</span>`)}</div>` : nothing}
          </div>
        </div>
        <div class="bc-foot-copy"><span>${localizedString(cfg.copyright)}</span><span>${localizedString(cfg.legal)}</span>${showTop ? html`<button type="button" class="bc-totop" @click=${this.toTop}>${topLabel} <span aria-hidden="true">↑</span></button>` : nothing}</div>
      </div>
    </footer>`;
  }
}
