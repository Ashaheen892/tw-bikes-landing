/** Editor hints ("add items in the settings") show in the Salla editor and local preview, never on the live page. */
function markEditing(): void {
  const root = document.documentElement;
  const read = () => {
    let on = true;
    try {
      const salla = (window as any).Salla;
      on = window.self !== window.top || salla?.config?.get?.("page.is_landing_page") !== true;
    } catch {
      on = true;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  };
  if (root.dataset.lpEditing) return;
  read();
  try { (window as any).Salla?.onReady?.(read); } catch { /* Salla is not on the page */ }
}

export function injectStyles(id: string, css: string): void {
  markEditing();
  let style = document.getElementById(id) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

const KIT_FONT = "https://fonts.googleapis.com/css2?family=Reem+Kufi+Fun:wght@400;500;600;700&family=Tajawal:wght@400;500;700;800&display=swap";

/** When on, sections use the collection typeface. When off, they inherit the Salla store font. */
export function setKitFont(on: boolean): void {
  document.documentElement.classList.toggle("bc-kit-font", on);
  const current = document.getElementById("bc-fonts");
  if (!on) {
    current?.remove();
    return;
  }
  if (current) return;
  const link = document.createElement("link");
  link.id = "bc-fonts";
  link.rel = "stylesheet";
  link.href = KIT_FONT;
  document.head.appendChild(link);
}

export function injectFonts(): void {
  if (!document.documentElement.classList.contains("bc-kit-font")) return;
  setKitFont(true);
}

export function sectionStyle(cfg: Record<string, any>): string {
  return cfg.bg_color ? `--bc-section-bg:${cfg.bg_color}` : "";
}

export function watchReveal(host: HTMLElement): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    host.querySelectorAll(".bc-rev").forEach((el) => el.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  const scan = () => host.querySelectorAll(".bc-rev:not(.in)").forEach((el) => io.observe(el));
  const mo = new MutationObserver(scan);
  mo.observe(host, { childList: true, subtree: true });
  scan();
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

const LIGHT = `--ink:#16181d; --ink-soft:#3b3e47; --muted:#7b7f8a; --line:#e0ded7; --page:#f4f3ef; --card:#ffffff; --soft:#e9e7e0; --soft-2:#d8d5cb; --accent:#ff5a1f; --accent-2:#ffd23f;`;
const DARK = `--ink:#f1f1f3; --ink-soft:#cfd0d6; --muted:#9a9ca6; --line:rgba(241,241,243,.12); --page:#0f1013; --card:#1a1c21; --soft:#23262d; --soft-2:#2e323b; --accent:#ff7a45; --accent-2:#ffd23f;`;

export const baseCss = `
html[data-lp-editing="0"] .bc-empty, html[data-lp-editing="0"] .bc-hint { display: none !important; }
.bc-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.bc-host) { background: #f4f3ef; }
html.bc-mode-light { ${LIGHT} }
html.bc-mode-dark { ${DARK} }
html.bc-mode-dark body:has(.bc-host) { background: #0f1013; }
.component-card:has(> .bc-host:not(:empty)) { min-height: 0; }
.bc-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--bc-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.bc-kit-font .bc-root { --display:'Reem Kufi Fun', sans-serif; --sans:'Tajawal', system-ui, sans-serif; font-family: var(--sans); }
.bc-root.bc-light { ${LIGHT} }
.bc-root.bc-dark, html.bc-mode-dark .bc-root.bc-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.bc-mode-light) body:has(.bc-host) { background: #0f1013; }
  html:not(.bc-mode-light) .bc-root.bc-auto { ${DARK} }
}
.bc-root *, .bc-root *::before, .bc-root *::after { box-sizing: border-box; }
.bc-root img { max-width: 100%; display: block; }
.bc-root :where(a) { color: inherit; text-decoration: none; }
.bc-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.bc-root :where(ul, ol) { padding: 0; list-style: none; }
.bc-root :where(button, a, input, select, textarea) { font: inherit; }
.bc-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.bc-sec { padding-block: clamp(56px, 8vw, 112px); }
.bc-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.bc-head.is-start { margin-inline: 0; text-align: start; }
.bc-lead { color: var(--muted); margin-top: 10px; }
.bc-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.bc-root a.bc-btn, .bc-root button.bc-btn { color: var(--color-primary-reverse, #fff); }
.bc-root a.bc-btn.ghost, .bc-root button.bc-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.bc-root a.bc-btn.ghost:hover, .bc-root button.bc-btn.ghost:hover { border-color: var(--ink); }
.bc-root a.bc-btn.light, .bc-root button.bc-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.bc-btn:focus-visible, .bc-root a:focus-visible, .bc-root button:focus-visible, .bc-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.bc-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.bc-rev.in { opacity: 1; transform: none; }
.bc-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.bc-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.bc-hint { font-size: .72rem; color: var(--muted); }
.bc-kicker { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 8px; color: var(--accent); font-size: .92rem; font-weight: 800; text-transform: uppercase; }
.bc-kicker::before { content: ""; width: 34px; height: 8px; background: repeating-linear-gradient(-60deg, var(--accent) 0 5px, transparent 5px 9px); }
.bc-h2 { font-family: var(--display); font-weight: 700; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.3; }
.bc-btn { border-radius: 0; padding-inline: 28px; font-weight: 800; transform: skewX(-12deg); }
.bc-btn:hover { transform: skewX(-12deg) translateY(-2px); }
.bc-rh .bc-kicker { color: var(--accent-2); }
.bc-rh .bc-kicker::before { background: repeating-linear-gradient(-60deg, var(--accent-2) 0 5px, transparent 5px 9px); }
@media (prefers-reduced-motion: reduce) {
  .bc-rev { opacity: 1; transform: none; transition: none; }
  .bc-root *, .bc-root *::before, .bc-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
