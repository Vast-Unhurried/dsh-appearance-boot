window.__ModuleLoader__.load({
  id: '@local/dsh-appearance-boot',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });

    const CSS = `
/* ── Appearance & Boot · the still-water skin ─────────────────────────────
   The skin is not a page: it owns the application's neutral materials and one
   shared school of ASCII jellyfish behind the whole frame. Light is paper;
   dark is graphite. The shell keeps every behaviour and every control. */

/* ── palette ─────────────────────────────────────────────────────────────── */
body[data-dsh-appearance-boot],
.jelly-settings{
  --jelly-skin-ground:#f9fafb;
  --jelly-skin-sheet:#ffffff;
  --jelly-skin-sheet-2:#f1f3f5;
  --jelly-skin-paper:#ffffff;
  --jelly-skin-ink:#0f1115;
  --jelly-skin-ink-2:#61666b;
  --jelly-skin-ink-3:#6b7076;
  --jelly-skin-rule:rgba(15,17,21,.08);
  --jelly-skin-rule-2:rgba(15,17,21,.16);
  --jelly-skin-window:#0f1115;
  --jelly-skin-window-ink:#f9fafb;
  --jelly-skin-accent:#2c2c2e;
  --jelly-skin-accent-soft:rgba(44,44,46,.06);
  --jelly-skin-verm:#d92d20;
  --jelly-skin-ok:#2e7d4f;
  --jelly-skin-today:#9a6700;
  --jelly-skin-focus:#0f1115;
  --jelly-skin-bubble:rgba(15,17,21,.05);
  --jelly-skin-hover:rgba(15,17,21,.045);
  --jelly-skin-jelly-red:#b23a2e;
  --jelly-skin-jelly-red-bright:#8e251c;
  --jelly-skin-jelly-orange:#b25a1b;
  --jelly-skin-jelly-orange-bright:#8d3d0d;
  --jelly-skin-jelly-yellow:#8d6a12;
  --jelly-skin-jelly-yellow-bright:#6e510a;
  --jelly-skin-jelly-green:#2f714f;
  --jelly-skin-jelly-green-bright:#1e5638;
  --jelly-skin-jelly-blue:#345b8c;
  --jelly-skin-jelly-blue-bright:#23446f;
  --jelly-skin-jelly-purple:#5c4583;
  --jelly-skin-jelly-purple-bright:#453066;
  --jelly-skin-jelly-bubble:rgba(60,110,130,.38);
  --jelly-skin-jelly-teal:#2f6b7d;
  --jelly-skin-text:system-ui,-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
}
body[data-dsh-appearance-boot][data-ds-dark-theme],
body[data-ds-dark-theme] .jelly-settings{
  --jelly-skin-ground:#151517;
  --jelly-skin-sheet:#1b1b1c;
  --jelly-skin-sheet-2:#232324;
  --jelly-skin-paper:#1b1b1c;
  --jelly-skin-ink:#f9fafb;
  --jelly-skin-ink-2:#adb2b8;
  --jelly-skin-ink-3:#81858c;
  --jelly-skin-rule:rgba(249,250,251,.08);
  --jelly-skin-rule-2:rgba(249,250,251,.16);
  --jelly-skin-window:#f5f6f7;
  --jelly-skin-window-ink:#0f1115;
  --jelly-skin-accent:#ebeef2;
  --jelly-skin-accent-soft:rgba(235,238,242,.10);
  --jelly-skin-verm:#f25a5a;
  --jelly-skin-ok:#7bd39f;
  --jelly-skin-today:#f7ad31;
  --jelly-skin-focus:#f9fafb;
  --jelly-skin-bubble:rgba(245,246,247,.07);
  --jelly-skin-hover:rgba(245,246,247,.055);
  --jelly-skin-jelly-red:#ff6b5a;
  --jelly-skin-jelly-red-bright:#ffb4a8;
  --jelly-skin-jelly-orange:#ff9a4d;
  --jelly-skin-jelly-orange-bright:#ffd0a8;
  --jelly-skin-jelly-yellow:#f2cf5e;
  --jelly-skin-jelly-yellow-bright:#fff0a8;
  --jelly-skin-jelly-green:#7bc7a3;
  --jelly-skin-jelly-green-bright:#b4ffd0;
  --jelly-skin-jelly-blue:#87b4ff;
  --jelly-skin-jelly-blue-bright:#c3d8ff;
  --jelly-skin-jelly-purple:#c39cf0;
  --jelly-skin-jelly-purple-bright:#ead4ff;
  --jelly-skin-jelly-bubble:rgba(140,205,225,.4);
  --jelly-skin-jelly-teal:#7fc4d4;
}

/* ── the system shell through still water ───────────────────────────────── */
body[data-dsh-appearance-boot]{
  background-color:var(--jelly-skin-ground);
  color:var(--jelly-skin-ink);
  font-family:var(--jelly-skin-text);
}
body[data-dsh-appearance-boot] header{
  border-bottom:1px solid var(--jelly-skin-rule);
  background:transparent!important;
  box-shadow:none;
}
body[data-dsh-appearance-boot] button,
body[data-dsh-appearance-boot] input,
body[data-dsh-appearance-boot] textarea,
body[data-dsh-appearance-boot] select{font-family:var(--jelly-skin-text);border-radius:0}
body[data-dsh-appearance-boot] [data-composer-card],
body[data-dsh-appearance-boot] [data-composer-card] *,
body[data-dsh-appearance-boot] [role="dialog"],
body[data-dsh-appearance-boot] [role="menu"],
body[data-dsh-appearance-boot] [role="listbox"],
body[data-dsh-appearance-boot] [role="alertdialog"],
body[data-dsh-appearance-boot] [class*="card"],
body[data-dsh-appearance-boot] [class*="Card"],
body[data-dsh-appearance-boot] [class*="badge"],
body[data-dsh-appearance-boot] [class*="Badge"],
body[data-dsh-appearance-boot] [class*="pill"],
body[data-dsh-appearance-boot] [class*="Pill"],
body[data-dsh-appearance-boot] [class*="tag"],
body[data-dsh-appearance-boot] [class*="Tag"]{border-radius:0}
body[data-dsh-appearance-boot] [role="menu"],
body[data-dsh-appearance-boot] [role="listbox"],
body[data-dsh-appearance-boot] [role="dialog"],
body[data-dsh-appearance-boot] [role="alertdialog"]{
  background:var(--jelly-skin-paper)!important;color:var(--jelly-skin-ink)!important;
  border:1px solid var(--jelly-skin-rule-2)!important;box-shadow:0 18px 44px -26px rgba(15,17,21,.32)!important;
  backdrop-filter:none!important
}
body[data-dsh-appearance-boot] [role="menu"],
body[data-dsh-appearance-boot] [role="listbox"]{background:var(--jelly-skin-sheet-2)!important}
body[data-dsh-appearance-boot] [role="menubar"]{background:var(--jelly-skin-sheet-2)!important;color:var(--jelly-skin-ink)!important;border-bottom:1px solid var(--jelly-skin-rule)!important;border-radius:0!important}
body[data-dsh-appearance-boot] [role="menubar"] button{color:var(--jelly-skin-ink);border-radius:0}
body[data-dsh-appearance-boot] [role="menu"] [role="menuitem"],
body[data-dsh-appearance-boot] [role="menu"] button,
body[data-dsh-appearance-boot] [role="listbox"] [role="option"],
body[data-dsh-appearance-boot] [role="listbox"] button{color:var(--jelly-skin-ink);border-radius:0}
body[data-dsh-appearance-boot] [role="menu"] [role="menuitem"]:hover,
body[data-dsh-appearance-boot] [role="menu"] button:hover,
body[data-dsh-appearance-boot] [role="listbox"] [role="option"]:hover,
body[data-dsh-appearance-boot] [role="listbox"] button:hover{background:var(--jelly-skin-accent-soft)!important;color:var(--jelly-skin-ink)!important}
body[data-dsh-appearance-boot] [role="tooltip"]{
  background:var(--jelly-skin-paper)!important;color:var(--jelly-skin-ink)!important;
  border:1px solid var(--jelly-skin-rule-2)!important;border-radius:6px!important;
  box-shadow:0 8px 22px -16px rgba(15,17,21,.4)!important;
  font-family:var(--jelly-skin-text)!important;font-size:12px!important;line-height:18px!important
}
body[data-dsh-appearance-boot] [data-composer-card] button[class*="primary"],
body[data-dsh-appearance-boot] [data-composer-card] button[type="submit"]{
  color:var(--jelly-skin-window-ink)!important
}
body[data-dsh-appearance-boot] [data-composer-card] button[class*="primary"] svg,
body[data-dsh-appearance-boot] [data-composer-card] button[type="submit"] svg{color:inherit!important}
body[data-dsh-appearance-boot] [data-composer-card] button[class*="primary"][disabled],
body[data-dsh-appearance-boot] [data-composer-card] button[type="submit"][disabled]{
  background:var(--jelly-skin-sheet-2)!important;color:var(--jelly-skin-ink-3)!important;opacity:1!important
}
body[data-dsh-appearance-boot] [data-composer-card]{border:1px solid var(--jelly-skin-rule-2);background:var(--jelly-skin-sheet);box-shadow:none}
body[data-dsh-appearance-boot] [data-composer-card]:focus-within{border-color:var(--jelly-skin-accent)}
body[data-dsh-appearance-boot] [data-composer-input]{caret-color:var(--jelly-skin-accent)}
body[data-dsh-appearance-boot] ::selection{background:var(--jelly-skin-accent-soft);color:var(--jelly-skin-ink)}
body[data-dsh-appearance-boot] [role="dialog"]>nav{border-right:1px solid var(--jelly-skin-rule)}
body[data-dsh-appearance-boot] *{scrollbar-width:thin;scrollbar-color:var(--jelly-skin-rule-2) transparent}
body[data-dsh-appearance-boot] *::-webkit-scrollbar{width:8px;height:8px}
body[data-dsh-appearance-boot] *::-webkit-scrollbar-thumb{background:var(--jelly-skin-rule-2);border:2px solid transparent;background-clip:padding-box}
body[data-dsh-appearance-boot] *::-webkit-scrollbar-track{background:transparent}

/* One cheap shadow keeps text legible over the moving water. Large multi-layer
   halos forced the whole shell to repaint blurred glyphs on every water frame. */
body[data-dsh-appearance-boot] :where(header, nav, main, [data-shell-overlay]) {
  text-shadow:0 1px 2px var(--jelly-skin-ground);
}

/* ── one shared school for the whole frame ──────────────────────────────── */
/* The rail and the centre stay open water. The right panel keeps the native
   solid tab surface; the panel element itself must stay transparent, because it
   stays in the frame while its dock slides out on collapse. */
body[data-dsh-appearance-boot] [data-jelly-skin-frame]{background:transparent!important}
body[data-dsh-appearance-boot] [data-jelly-skin-side],
body[data-dsh-appearance-boot] [data-jelly-skin-center]{
  background:transparent!important;
  --dsw-alias-bg-base:transparent;
}
body[data-dsh-appearance-boot] [data-jelly-skin-right]{
  --dsw-alias-bg-base:var(--jelly-skin-ground);
}
body[data-dsh-appearance-boot] [data-jelly-skin-frame] > .jelly-skin-tank{
  position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;contain:strict;opacity:.8;
}
body[data-dsh-appearance-boot] .jelly-skin-canvas{
  display:block;width:100%;height:100%;mix-blend-mode:multiply;opacity:.98;pointer-events:none;
}
body[data-dsh-appearance-boot][data-ds-dark-theme] .jelly-skin-canvas{
  mix-blend-mode:screen;
}

/* ── settings · 外观与启动 ──────────────────────────────────────────────
   Native Settings typography and controls throughout: the page reads as one
   more section of the shell rather than a second application. Only the live
   specimens keep the skin's own material so they still preview what the skin
   switches will do. */
.jelly-settings{
  box-sizing:border-box;display:flex;flex-direction:column;width:100%;max-width:720px;min-width:0;min-height:100%;
  padding:0 0 24px;background:transparent;color:var(--dsw-alias-label-primary);
  font:400 14px/22px var(--dsh-font-family-text,var(--jelly-skin-text));container-type:inline-size;
}
.jelly-settings *{box-sizing:border-box}
.jelly-settings ::selection{background:var(--dsw-alias-bg-document-selection);color:var(--dsw-alias-label-primary)}
.jelly-settings :where(a,button):focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.jelly-masthead{display:flex;flex-direction:column;gap:12px;padding:0;border:0}
.jelly-title-row{display:flex;align-items:center;gap:8px;min-width:0}
.jelly-settings h1{margin:0;font:500 16px/24px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-lede{margin:0;max-width:720px;color:var(--dsw-alias-label-tertiary);font-size:14px;line-height:22px}
.jelly-index{display:flex;align-items:center;gap:4px;margin:24px 0 0;padding:0;border:0;border-bottom:.5px solid var(--dsw-alias-border-l3)}
.jelly-index-item{position:relative;display:inline-flex;flex:0 0 auto;align-items:center;gap:8px;min-width:0;height:40px;padding:0 14px;border:0;border-radius:var(--dsw-radius-sm) var(--dsw-radius-sm) 0 0;background:transparent;color:var(--dsw-alias-label-secondary);text-align:left;text-decoration:none;font:400 14px/22px var(--dsh-font-family-text,var(--jelly-skin-text));cursor:pointer}
.jelly-index-item:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}
.jelly-index-item[aria-selected="true"]{color:var(--dsw-alias-label-primary);font-weight:500;background:transparent}
.jelly-index-item[aria-selected="true"]::after{content:"";position:absolute;left:14px;right:14px;bottom:-.5px;height:2px;border-radius:2px;background:var(--dsw-alias-label-primary)}
.jelly-index-name{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@container (max-width:520px){
  .jelly-index{overflow-x:auto;scrollbar-width:none}
  .jelly-index::-webkit-scrollbar{display:none}
  .jelly-index-item{padding:0 10px}
}
.jelly-block{margin-top:20px;scroll-margin-top:18px}
.jelly-block[hidden]{display:none}
/* The active tab already names the chapter; keep the heading for the
   accessibility tree without repeating the same word on screen. */
.jelly-block-head{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;padding:0;border:0}
.jelly-block-head h2{margin:0;font:500 14px/22px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-block-hint{margin:0 0 8px;max-width:720px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.jelly-card{margin-top:8px;display:flex;flex-direction:column;align-items:stretch;border:.5px solid var(--dsw-alias-settings-card-stroke);background:var(--dsw-alias-settings-card-fill);border-radius:var(--dsw-radius-xl);overflow:hidden}
.jelly-card-main{min-width:0;padding:14px 16px}
.jelly-card-title-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
.jelly-card-title-row h3{margin:0;font:500 14px/22px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-status{display:inline-flex;align-items:center;gap:5px;flex:none;padding:0 6px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xs);color:var(--dsw-alias-label-secondary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;text-transform:none;white-space:nowrap}
.jelly-status.is-on{color:var(--dsw-alias-state-success-primary);border-color:var(--dsw-alias-state-success-primary)}
.jelly-status-dot{width:6px;height:6px;border-radius:50%;background:currentColor}
.jelly-card-copy{margin:6px 0 0;max-width:560px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.jelly-card-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:12px}
.jelly-card-inline-note{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.jelly-switch{position:relative;flex:none;width:36px;height:20px;padding:2px;border:0;border-radius:999px;corner-shape:round;background:var(--dsw-alias-bg-module-platform);cursor:pointer;transition:background .18s ease}
.jelly-switch[aria-checked="true"]{background:var(--dsw-alias-brand-primary)}
.jelly-switch:disabled{opacity:.45;cursor:default}
.jelly-switch-knob{display:block;width:16px;height:16px;border-radius:50%;corner-shape:round;background:var(--dsw-alias-switch-thumb);transition:transform .18s ease}
.jelly-switch[aria-checked="true"] .jelly-switch-knob{transform:translateX(16px)}
.jelly-button{display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 10px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-primary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));cursor:pointer;transition:background .15s ease}
.jelly-button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
.jelly-button:disabled{opacity:.4;cursor:default}
.jelly-meta{display:flex;flex-wrap:wrap;gap:4px 16px;margin:12px 0 0;padding:0;border:0;list-style:none}
.jelly-meta li{display:flex;align-items:center;gap:6px;color:var(--dsw-alias-label-tertiary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-meta li::before{content:"";width:4px;height:4px;border-radius:50%;background:var(--dsw-alias-label-tertiary)}

/* the 03 sound board: a specimen of quiet signals, not a media player */
.jelly-sound-board{margin-top:16px;padding-top:14px;border-top:.5px solid var(--dsw-alias-border-l2)}
.jelly-sound-board-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.jelly-sound-board-title{color:var(--dsw-alias-label-secondary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;text-transform:none}
.jelly-sound-board-meta{color:var(--dsw-alias-label-tertiary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-sound-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:9px}
.jelly-sound-option{display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;padding:8px 10px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;text-align:left;cursor:pointer;transition:background .15s ease,border-color .15s ease,color .15s ease}
.jelly-sound-option:hover{border-color:var(--dsw-alias-label-tertiary);background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.jelly-sound-option[aria-checked="true"]{border-color:var(--dsw-alias-border-selected);background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-primary)}
.jelly-sound-option.is-empty{border-style:dashed}
.jelly-sound-wave{display:flex;align-items:flex-end;gap:2px;height:12px}
.jelly-sound-wave i{display:block;width:2px;background:currentColor;opacity:.5}
.jelly-sound-option[aria-checked="true"] .jelly-sound-wave i{opacity:.85}
.jelly-sound-option-name{min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text))}
.jelly-sound-option-meta{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;text-transform:none}
.jelly-volume-row{display:flex;align-items:center;gap:12px;margin-top:15px;padding-top:13px;border-top:.5px solid var(--dsw-alias-border-l2)}
.jelly-volume{appearance:none;-webkit-appearance:none;flex:1;min-width:0;height:16px;margin:0;padding:0;background:transparent;cursor:pointer}
.jelly-volume::-webkit-slider-runnable-track{height:2px;border-radius:2px;background:var(--dsw-alias-border-l2)}
.jelly-volume::-moz-range-track{height:2px;border-radius:2px;background:var(--dsw-alias-border-l2)}
.jelly-volume::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:12px;height:12px;margin-top:-5px;border:0;border-radius:50%;corner-shape:round;background:var(--dsw-alias-brand-primary);cursor:pointer}
.jelly-volume::-moz-range-thumb{width:12px;height:12px;border:0;border-radius:50%;corner-shape:round;background:var(--dsw-alias-brand-primary);cursor:pointer}
.jelly-volume:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:4px}
.jelly-volume-value{flex:none;width:40px;color:var(--dsw-alias-label-secondary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));text-align:right;font-variant-numeric:tabular-nums}
.jelly-upload-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:12px}
.jelly-file{display:none}
.jelly-button-quiet{border-color:transparent;color:var(--dsw-alias-label-secondary)}
.jelly-upload-file{min-width:0;max-width:30ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-upload-hint{margin:8px 0 0;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.jelly-sound-note{margin:8px 0 0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
.jelly-sound-specimen{position:relative;display:flex;flex-direction:column;gap:14px;min-height:150px;padding:12px 15px 13px;border-top:1px solid var(--jelly-skin-rule-2);background:var(--jelly-skin-sheet-2);overflow:hidden}
.jelly-sound-specimen::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(to bottom,var(--jelly-skin-rule) 0,var(--jelly-skin-rule) 1px,transparent 1px,transparent 4px);opacity:.5;pointer-events:none}
.jelly-sound-specimen-head{position:relative;z-index:1;display:flex;justify-content:space-between;gap:12px;color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-sound-specimen-name{max-width:50%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--jelly-skin-ink-2);text-transform:uppercase}
.jelly-sound-bars{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:2px;flex:1;min-height:52px;padding:8px 0}
.jelly-sound-bars i{display:block;width:2px;max-height:100%;background:var(--jelly-skin-ink);opacity:.34}
.jelly-sound-specimen.is-playing .jelly-sound-bars i{animation:jellySoundBar .38s ease-in-out infinite alternate;opacity:.75}
.jelly-sound-specimen-foot{position:relative;z-index:1;display:flex;gap:18px;color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
@keyframes jellySoundBar{from{transform:scaleY(.45);opacity:.35}to{transform:scaleY(1);opacity:.9}}

/* the 04 toolbox · composer pickers and the two local libraries */
.jelly-tool-wrap{position:relative;display:inline-flex;flex:none;margin-left:-4px}
.jelly-tool-trigger{display:inline-flex;align-items:center;justify-content:center;flex:none;width:28px;height:28px;padding:0;border:0;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
.jelly-tool-trigger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.jelly-tool-trigger[aria-expanded="true"]{background:var(--dsw-alias-interactive-bg-hover-solid);color:var(--dsw-alias-label-primary)}
.jelly-tool-trigger:focus-visible{outline:none;box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}
.jelly-tool-trigger:disabled{opacity:.45;cursor:default}
.jelly-tool-menu{position:absolute;left:0;bottom:calc(100% + 10px);z-index:80;display:flex;flex-direction:column;box-sizing:border-box;width:304px;max-width:calc(100vw - 24px);border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);overflow:hidden;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-panel);font:400 13px/20px var(--dsh-font-family-text,var(--jelly-skin-text))}
.jelly-tool-menu-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:9px 11px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);flex:none}
.jelly-tool-menu-title{font:600 13px/20px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;text-transform:none}
.jelly-tool-menu-count{color:var(--dsw-alias-label-tertiary);font:400 12px/20px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-tool-menu-list{display:flex;flex-direction:column;gap:1px;--jelly-tool-row-height:34px;box-sizing:content-box;max-height:calc(5 * var(--jelly-tool-row-height) + 4px);overflow-y:auto;overscroll-behavior:contain;padding:4px 4px 0;margin-bottom:4px;flex:0 1 auto;min-height:0}
.jelly-tool-menu-empty{margin:0;padding:14px 8px;color:var(--dsw-alias-label-tertiary);font-size:13px;line-height:20px}
.jelly-tool-menu-row{display:flex;align-items:center;gap:6px;width:100%;height:var(--jelly-tool-row-height);box-sizing:border-box;min-width:0;padding:6px 8px;border:0;background:transparent;color:var(--dsw-alias-label-primary);text-align:left;font:400 13px/20px var(--dsh-font-family-text,var(--jelly-skin-text));cursor:pointer}
.jelly-tool-menu-row:hover,.jelly-tool-menu-row:focus-visible{background:var(--dsw-alias-interactive-bg-hover);outline:none}
.jelly-tool-menu-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.jelly-tool-menu-pin{flex:none;padding:1px 5px;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;text-transform:none}
.jelly-tool-preview{max-height:148px;overflow-y:auto;padding:8px 11px 10px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
.jelly-tool-preview-label{display:block;margin-bottom:4px;color:var(--dsw-alias-label-tertiary);font:500 12px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;text-transform:none}
.jelly-tool-preview-body{white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere}
.jelly-tool-menu-foot{margin:0;padding:7px 11px 8px;border-top:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:1.5}
.jelly-tool-menu-skill{width:304px}
.jelly-tool-menu-note{width:304px}
.jelly-tool-menu-row-wrap{position:relative;display:flex;align-items:center;gap:2px;padding:0 4px}
.jelly-tool-menu-row-wrap .jelly-tool-menu-row{flex:1;min-width:0;padding:6px 4px}
.jelly-tool-menu-actions{display:flex;flex:none;align-items:center;gap:1px;opacity:0;pointer-events:none;transition:opacity .12s ease}
.jelly-tool-menu-row-wrap:hover .jelly-tool-menu-actions,.jelly-tool-menu-row-wrap:focus-within .jelly-tool-menu-actions{opacity:1;pointer-events:auto}
.jelly-tool-menu-row-wrap:hover .jelly-tool-menu-row,.jelly-tool-menu-row-wrap:focus-within .jelly-tool-menu-row{background:var(--dsw-alias-interactive-bg-hover)}
.jelly-tool-menu-action{display:grid;place-items:center;width:20px;height:24px;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer}
.jelly-tool-menu-action:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.jelly-tool-menu-action:focus-visible{outline:1px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-1px}
.jelly-tool-menu-foot-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 11px 8px;border-top:1px solid var(--dsw-alias-border-l1);flex:none}
.jelly-tool-menu-foot-row .jelly-tool-menu-foot{flex:1;min-width:0;margin:0;padding:0;border:0}
/* Widen the hover box past the label without changing the footer layout. */
.jelly-tool-menu-add{display:inline-flex;align-items:center;gap:4px;flex:none;padding:2px 4px;margin:0 -4px;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:500 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;cursor:pointer}
.jelly-tool-menu-add:hover{color:var(--dsw-alias-label-primary)}
.jelly-tool-menu-editor{display:flex;flex-direction:column;gap:10px;padding:12px 14px 14px;flex:1 1 auto;min-height:0;overflow-y:auto}
.jelly-tool-menu-editor-head{font:600 13px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;color:var(--dsw-alias-label-primary);text-transform:none}
.jelly-tool-menu-field{display:flex;flex-direction:column;gap:4px}
.jelly-tool-menu-field>span{color:var(--dsw-alias-label-tertiary);font:500 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;text-transform:none}
.jelly-tool-menu-editor-actions{display:flex;gap:8px;margin-top:2px}
.jelly-tool-menu-editor .jelly-tool-input,.jelly-tool-menu-editor .jelly-tool-textarea{font-size:14px}
.jelly-tool-menu-editor .jelly-button{font-size:13px}
@media (hover:none){.jelly-tool-menu-actions{opacity:1;pointer-events:auto}}
.jelly-tool-menu-row-skill{gap:7px}
.jelly-tool-menu-origin{flex:none;max-width:42%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-tool-menu-retry{margin-left:8px;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:500 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));text-decoration:underline;text-underline-offset:2px;cursor:pointer}
.jelly-tool-menu-retry:hover{color:var(--dsw-alias-label-primary)}
.jelly-tool-preview-note{margin-top:7px;padding-top:6px;border-top:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-size:12.5px;line-height:1.6}
.jelly-tool-preview-meta{margin-top:6px;color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-tool-preview-fixed{display:flex;flex-direction:column;height:144px;max-height:144px;overflow:hidden;flex:none}
.jelly-tool-preview-fixed .jelly-tool-preview-body{flex:1;min-height:0;overflow-y:auto}
.jelly-toolbox{display:flex;flex-direction:column;gap:24px;margin-top:12px}
.jelly-toolbox-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;align-items:start}
.jelly-tool-card{display:flex;flex-direction:column;min-width:0;border:.5px solid var(--dsw-alias-settings-card-stroke);background:var(--dsw-alias-settings-card-fill);border-radius:var(--dsw-radius-xl);overflow:hidden}
.jelly-tool-card-head{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:.5px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,var(--dsw-alias-settings-card-fill))}
.jelly-tool-card-icon{display:inline-flex;flex:none;align-items:center;justify-content:center;width:16px;height:16px;color:var(--dsw-alias-label-secondary)}
.jelly-tool-card-head h4{margin:0;font:500 14px/22px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-tool-card-head .jelly-status{margin-left:auto}
.jelly-tool-count{margin-left:auto;padding:0 6px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xs);color:var(--dsw-alias-label-secondary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;white-space:nowrap}
.jelly-tool-copy{margin:12px 14px 0;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.jelly-tool-editor{margin:12px 14px 0;padding:12px;border:0;border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-module-platform)}
.jelly-tool-field{display:flex;flex-direction:column;gap:4px;margin-top:10px}
.jelly-tool-field:first-child{margin-top:0}
.jelly-tool-field>span{color:var(--dsw-alias-label-tertiary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;text-transform:none}
.jelly-tool-input,.jelly-tool-textarea{box-sizing:border-box;width:100%;padding:6px 8px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:400 14px/22px var(--dsh-font-family-text,var(--jelly-skin-text));outline:none}
.jelly-tool-input:focus,.jelly-tool-textarea:focus{border-color:var(--dsw-alias-border-selected)}
.jelly-tool-textarea{min-height:76px;resize:vertical}
.jelly-tool-skill-note{margin:6px 0 0;color:var(--dsw-alias-label-tertiary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-tool-editor-actions{display:flex;gap:8px;margin-top:10px}
.jelly-tool-list{margin:12px 14px 0;border-top:.5px solid var(--dsw-alias-border-l2)}
.jelly-tool-card-skills .jelly-tool-list{max-height:292px;overflow-y:auto;padding-right:4px}
.jelly-tool-empty{margin:0;padding:12px 0;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.jelly-tool-row{display:flex;align-items:flex-start;gap:8px;padding:8px 0;border-bottom:.5px solid var(--dsw-alias-border-l2);outline:none}
.jelly-tool-row[data-dragging="true"]{opacity:.45}
.jelly-tool-row[data-drop="true"]{box-shadow:inset 0 2px 0 var(--dsw-alias-border-selected)}
.jelly-tool-row:focus-visible{box-shadow:inset 0 0 0 1px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}
.jelly-tool-grip{display:grid;place-items:center;flex:none;width:16px;height:20px;margin-top:1px;color:var(--dsw-alias-label-tertiary);cursor:grab;opacity:.8;user-select:none}
.jelly-tool-row-main{display:flex;flex:1;flex-direction:column;gap:2px;min-width:0}
.jelly-tool-row-title{display:flex;align-items:center;gap:6px;min-width:0}
.jelly-tool-row-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary);font:400 14px/22px var(--dsh-font-family-text,var(--jelly-skin-text))}
.jelly-tool-row-pin{flex:none;padding:0 6px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xs);color:var(--dsw-alias-label-secondary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-tool-row-hint{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.jelly-tool-row-actions{display:flex;flex:none;align-items:center;gap:2px;margin-top:2px}
.jelly-tool-icon-button{display:grid;place-items:center;width:24px;height:24px;padding:0;border:0;border-radius:var(--dsw-radius-xs);background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer}
.jelly-tool-icon-button:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.jelly-tool-icon-button:focus-visible{outline:none;box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}
.jelly-tool-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 14px 14px}
.jelly-tool-notice{margin:0;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}

/* ── the todo card ──────────────────────────────────────────────────────── */
.jelly-tool-card-todos .jelly-tool-list{max-height:420px;overflow-y:auto;padding-right:3px}
.jelly-todo-list{display:flex;flex-direction:column}
.jelly-todo-row{align-items:flex-start;gap:7px}
.jelly-todo-row[data-done="true"] .jelly-tool-row-name{color:var(--dsw-alias-label-tertiary);text-decoration:line-through;text-decoration-thickness:1px;text-underline-offset:2px}
.jelly-todo-row[data-done="true"] .jelly-tool-row-hint{opacity:.70}
.jelly-todo-check{display:inline-flex;align-items:center;justify-content:center;flex:none;width:16px;height:16px;margin-top:3px;padding:0;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xs);background:transparent;color:var(--dsw-alias-label-on-color);cursor:pointer;transition:background .15s ease,border-color .15s ease}
.jelly-todo-check:hover{border-color:var(--dsw-alias-label-secondary)}
.jelly-todo-check[aria-checked="true"]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base)}
.jelly-todo-check:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px}
.jelly-todo-name{cursor:default}
.jelly-todo-row-meta{display:flex;align-items:center;gap:6px;min-width:0;flex-wrap:wrap}
.jelly-todo-remind-chip{display:inline-flex;align-items:center;gap:3px;flex:none;max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-remind-chip[data-overdue="true"]{color:var(--dsw-alias-state-error-primary)}
.jelly-todo-repeat-chip{flex:none;padding:0 5px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xs);color:var(--dsw-alias-label-tertiary);font:400 10.5px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;white-space:nowrap}

/* reminder editor */
.jelly-todo-remind{margin-top:12px;padding-top:12px;border-top:.5px solid var(--dsw-alias-border-l2)}
.jelly-todo-editor-compact .jelly-todo-remind{margin-top:4px;padding-top:0;border-top:0}
.jelly-todo-remind-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;min-width:0}
.jelly-todo-remind-label{color:var(--dsw-alias-label-tertiary);font:500 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-remind-summary{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;font-variant-numeric:tabular-nums}
.jelly-todo-remind-summary[data-overdue="true"]{color:var(--dsw-alias-state-error-primary)}
.jelly-todo-remind-body{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.jelly-todo-remind-date-row,.jelly-todo-timerow,.jelly-todo-repeat{display:grid;grid-template-columns:30px minmax(0,1fr);column-gap:10px;align-items:center;min-width:0}
.jelly-todo-remind-key{color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;white-space:nowrap}
.jelly-todo-remind-controls{display:flex;align-items:center;gap:6px;min-width:0}
.jelly-todo-remind-date-row .jelly-todo-remind-controls,.jelly-todo-timerow .jelly-todo-remind-controls{gap:8px}
.jelly-todo-date-trigger{display:inline-flex;flex:none;align-items:center;gap:6px;box-sizing:border-box;width:112px;height:28px;padding:0 8px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));cursor:pointer;transition:border-color .15s ease,background .15s ease}
.jelly-todo-date-trigger:hover{border-color:var(--dsw-alias-label-tertiary);background:var(--dsw-alias-interactive-bg-hover)}
.jelly-todo-date-trigger:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px}
.jelly-todo-date-trigger>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;text-align:left;white-space:nowrap}
.jelly-todo-date-trigger>svg:last-child{color:var(--dsw-alias-label-tertiary)}
.jelly-todo-remind-window{flex:1;min-width:0;color:var(--dsw-alias-label-tertiary);font:400 10.5px/15px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.jelly-todo-remind-clear{height:24px;margin-left:auto;padding:0 6px;border:0;background:transparent;color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;cursor:pointer}
.jelly-todo-remind-clear:hover{color:var(--dsw-alias-state-error-primary)}
.jelly-todo-wheel-hint{color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-remind-warn{margin:0;color:var(--dsw-alias-state-warn-primary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-remind-add{display:inline-flex;align-items:center;justify-content:center;gap:5px;box-sizing:border-box;width:112px;height:26px;margin-top:6px;padding:0 8px;border:.5px dashed var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xs);background:transparent;color:var(--dsw-alias-label-secondary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;cursor:pointer}
.jelly-todo-remind-add:hover{border-color:var(--dsw-alias-label-tertiary);color:var(--dsw-alias-label-primary)}
.jelly-todo-remind-add:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px}
.jelly-todo-repeat-trigger{display:inline-flex;align-items:center;justify-content:space-between;gap:4px;box-sizing:border-box;width:112px;height:28px;padding:0 6px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));outline:none;cursor:pointer}
.jelly-todo-repeat-trigger:hover{border-color:var(--dsw-alias-label-tertiary);color:var(--dsw-alias-label-primary)}
.jelly-todo-repeat-trigger:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px}
.jelly-todo-repeat-trigger>svg{color:var(--dsw-alias-label-tertiary)}
.jelly-todo-repeat-pop{position:fixed;z-index:2147483200;display:flex;flex-direction:column;padding:3px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-panel);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));animation:jellyTodoPanelIn .16s ease-out both}
.jelly-todo-repeat-option{display:flex;align-items:center;width:100%;height:26px;padding:0 7px;border:0;border-radius:var(--dsw-radius-xs);background:transparent;color:var(--dsw-alias-label-secondary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));text-align:left;cursor:pointer}
.jelly-todo-repeat-option:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.jelly-todo-repeat-option[data-selected="true"]{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base)}
.jelly-todo-repeat-pop[role="listbox"] .jelly-todo-repeat-option[data-selected="true"],
.jelly-todo-repeat-pop[role="listbox"] .jelly-todo-repeat-option[data-selected="true"]:hover{background:var(--dsw-alias-brand-primary)!important;color:var(--dsw-alias-bg-base)!important;border-radius:var(--dsw-radius-xs)}
.jelly-todo-repeat-option:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px}
.jelly-todo-repeat-every{display:inline-flex;align-items:center;gap:4px;color:var(--dsw-alias-label-secondary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-editor .jelly-tool-editor-actions,.jelly-todo-editor-compact .jelly-tool-menu-editor-actions{box-sizing:border-box;width:112px}
.jelly-todo-editor .jelly-tool-editor-actions[data-remind="true"],.jelly-todo-editor-compact .jelly-tool-menu-editor-actions[data-remind="true"]{padding-left:40px;width:152px}
.jelly-todo-editor .jelly-tool-editor-actions .jelly-button,.jelly-todo-editor-compact .jelly-tool-menu-editor-actions .jelly-button{flex:1;min-width:0;justify-content:center;padding:0 4px}

/* the two time drums */
.jelly-todo-timewheel{display:inline-flex;align-items:center;justify-content:center;flex:none;box-sizing:border-box;width:112px;height:28px;padding:1px 3px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-layer-1);box-shadow:inset 0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);user-select:none}
.jelly-todo-timewheel:focus-within{border-color:var(--dsw-alias-border-selected)}
.jelly-todo-timecol{display:flex;flex-direction:column;align-items:center;gap:1px}
.jelly-todo-drum{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;width:38px;height:24px;overflow:hidden;border-radius:var(--dsw-radius-sm);background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent),transparent 30%,transparent 70%,color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent));outline:none;cursor:ns-resize}
.jelly-todo-drum:hover{background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-label-primary) 10%,transparent),var(--dsw-alias-interactive-bg-hover) 30%,var(--dsw-alias-interactive-bg-hover) 70%,color-mix(in srgb,var(--dsw-alias-label-primary) 10%,transparent))}
.jelly-todo-drum:focus-visible{box-shadow:inset 0 0 0 1px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}
.jelly-todo-drum::before,.jelly-todo-drum::after{content:"";position:absolute;top:50%;width:4px;height:1px;background:var(--dsw-alias-label-tertiary);opacity:.55;pointer-events:none}
.jelly-todo-drum::before{left:4px}
.jelly-todo-drum::after{right:4px}
.jelly-todo-drum-compact{width:32px;height:26px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-bg-layer-1)}
.jelly-todo-drum-compact .jelly-todo-drum-track{height:24px}
.jelly-todo-drum-compact .jelly-todo-drum-value{font:500 14px/17px var(--dsh-font-family-text,var(--jelly-skin-text))}
.jelly-todo-drum-compact::before{left:3px}
.jelly-todo-drum-compact::after{right:3px}
.jelly-todo-drum-track{display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;height:24px;will-change:transform}
.jelly-todo-drum-value{position:relative;z-index:1;font:500 15px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:.02em;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}
.jelly-todo-drum-track[data-roll="down"]{animation:jellyTodoDetentDown .18s cubic-bezier(.16,1,.3,1) both}
.jelly-todo-drum-track[data-roll="up"]{animation:jellyTodoDetentUp .18s cubic-bezier(.16,1,.3,1) both}
.jelly-todo-colon{display:flex;align-items:center;justify-content:center;width:12px;color:var(--dsw-alias-label-tertiary);font:500 15px/20px var(--dsh-font-family-text,var(--jelly-skin-text))}
@keyframes jellyTodoDetentDown{0%{transform:translateY(-8px) scale(.92);filter:blur(.6px);opacity:.45}100%{transform:translateY(0) scale(1);filter:blur(0);opacity:1}}
@keyframes jellyTodoDetentUp{0%{transform:translateY(8px) scale(.92);filter:blur(.6px);opacity:.45}100%{transform:translateY(0) scale(1);filter:blur(0);opacity:1}}

/* the month grid: paper and ink, never an operating-system blue */
.jelly-todo-cal-pop{position:fixed;z-index:2147483200;width:292px;max-height:calc(100vh - 16px);overflow:auto;padding:10px 10px 9px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-panel);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));animation:jellyTodoPanelIn .16s ease-out both}
.jelly-todo-cal-head{display:flex;align-items:center;gap:4px;height:32px;margin-bottom:6px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.jelly-todo-cal-title{flex:1;text-align:center;color:var(--dsw-alias-label-primary);font:500 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-cal-nav{display:grid;place-items:center;width:26px;height:24px;padding:0;border:0;border-radius:var(--dsw-radius-xs);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
.jelly-todo-cal-nav:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.jelly-todo-cal-nav:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px}
.jelly-todo-cal-dow{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;padding:2px 0 5px}
.jelly-todo-cal-dow span{text-align:center;color:var(--dsw-alias-label-tertiary);font:400 10px/14px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}
.jelly-todo-cal-day{aspect-ratio:1;padding:0;border:1px solid transparent;border-radius:var(--dsw-radius-xs);background:transparent;color:var(--dsw-alias-label-secondary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));cursor:pointer;font-variant-numeric:tabular-nums}
.jelly-todo-cal-day:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.jelly-todo-cal-day[data-outside="true"]{color:var(--dsw-alias-label-tertiary);opacity:.4}
.jelly-todo-cal-day[data-today="true"]{border-color:var(--dsw-alias-label-tertiary)}
.jelly-todo-cal-day[data-selected="true"]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);opacity:1}
.jelly-todo-cal-day:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px}
.jelly-todo-cal-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l1)}
.jelly-todo-cal-today{height:24px;padding:0 6px;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:500 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;cursor:pointer}
.jelly-todo-cal-today:hover{color:var(--dsw-alias-label-primary)}
.jelly-todo-cal-actions{display:flex;align-items:center;gap:8px}
.jelly-todo-cal-hint{color:var(--dsw-alias-label-tertiary);font:400 10.5px/15px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-cal-confirm{height:26px;padding:0 10px;border:0;border-radius:var(--dsw-radius-xs);background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);font:500 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;cursor:pointer}
.jelly-todo-cal-confirm:hover{opacity:.86}
.jelly-todo-cal-confirm:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px}

/* the full-text hover card on the short name */
.jelly-todo-hover{position:fixed;z-index:2147483000;display:flex;flex-direction:column;gap:3px;padding:9px 11px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-panel);pointer-events:none;font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text))}
.jelly-todo-hover-name{font-weight:500;color:var(--dsw-alias-label-primary)}
.jelly-todo-hover-text{max-height:180px;overflow:hidden;white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere;color:var(--dsw-alias-label-secondary)}

/* the todo composer menu */
.jelly-tool-menu-todo{width:304px}
.jelly-tool-menu-todo .jelly-tool-menu-list{--jelly-tool-row-height:44px}
.jelly-todo-menu-wrap{padding-left:6px;gap:1px}
.jelly-todo-menu-check{margin-top:0}
.jelly-tool-menu-todo .jelly-tool-menu-row{height:auto;min-height:44px;padding:4px}
.jelly-tool-menu-main{display:flex;flex:1;flex-direction:column;gap:1px;min-width:0}
.jelly-tool-menu-titleline{display:flex;align-items:center;gap:6px;min-width:0}
.jelly-tool-menu-todo .jelly-tool-menu-name{font-weight:500;line-height:18px}
.jelly-todo-menu-meta{display:flex;align-items:center;gap:5px;min-width:0;overflow:hidden;line-height:16px}
.jelly-todo-menu-wrap[data-done="true"] .jelly-tool-menu-name{color:var(--dsw-alias-label-tertiary);text-decoration:line-through;text-decoration-thickness:1px;text-underline-offset:2px}
.jelly-todo-menu-wrap[data-done="true"] .jelly-todo-menu-check{opacity:.72}
.jelly-todo-menu-remind{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-menu-remind[data-overdue="true"]{color:var(--dsw-alias-state-error-primary)}
.jelly-todo-menu-sep{flex:none;color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-menu-repeat{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-editor-compact .jelly-tool-textarea{min-height:56px}

/* the sidebar-foot reminder seat */
.jelly-todo-dock-wrap{display:flex;width:100%;min-width:0}
.jelly-todo-dock{display:flex;align-items:center;gap:6px;width:100%;height:32px;padding:5px 9px;border:0;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-primary);text-align:left;font-family:var(--dsh-font-family-text,var(--jelly-skin-text));font-size:14px;font-weight:400;line-height:22px;cursor:pointer}
.jelly-todo-dock:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.jelly-todo-dock[aria-expanded="true"]{background:var(--dsw-alias-interactive-bg-hover-solid);color:var(--dsw-alias-label-primary)}
.jelly-todo-dock:focus-visible{outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px}
.jelly-todo-dock[data-wide="false"]{justify-content:center;padding:0}
.jelly-todo-dock-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.jelly-todo-reminder-panel{position:fixed;z-index:1090;display:flex;flex-direction:column;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-panel);overflow:hidden;font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));animation:jellyTodoPanelIn .16s ease-out both}
body:has([role="dialog"]:not(.jelly-todo-reminder-panel)) .jelly-todo-reminder-panel{display:none!important}
.jelly-todo-reminder-head{display:flex;align-items:center;gap:8px;padding:9px 8px 8px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);flex:none}
.jelly-todo-reminder-title{flex:1;min-width:0;font:600 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-reminder-count{flex:none;color:var(--dsw-alias-label-secondary);font:600 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-reminder-close{display:grid;place-items:center;flex:none;width:22px;height:22px;padding:0;border:0;border-radius:var(--dsw-radius-xs);background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer}
.jelly-todo-reminder-close:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.jelly-todo-reminder-list{display:flex;flex-direction:column;flex:none;height:84px;min-height:0;overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y proximity;scroll-behavior:smooth;scrollbar-gutter:stable;padding:4px}
.jelly-todo-reminder-row{display:flex;flex:0 0 84px;align-items:flex-start;gap:7px;height:84px;box-sizing:border-box;padding:8px 7px;border-bottom:.5px solid var(--dsw-alias-border-l2);scroll-snap-align:start;overflow:hidden}
.jelly-todo-reminder-row:last-child{border-bottom:0}
.jelly-todo-reminder-main{display:flex;flex:1;flex-direction:column;min-width:0;gap:1px}
.jelly-todo-reminder-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary);font:500 12.5px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}
.jelly-todo-reminder-meta{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;font-variant-numeric:tabular-nums}
.jelly-todo-reminder-meta[data-late="true"]{color:var(--dsw-alias-state-error-primary)}
.jelly-todo-reminder-text{display:-webkit-box;overflow:hidden;color:var(--dsw-alias-label-tertiary);font-size:11.5px;line-height:16px;word-break:break-word;-webkit-box-orient:vertical;-webkit-line-clamp:2}
.jelly-todo-reminder-snooze{flex:none;height:22px;margin-top:1px;padding:0 6px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xs);background:transparent;color:var(--dsw-alias-label-secondary);font:400 11px/16px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal;cursor:pointer}
.jelly-todo-reminder-snooze:hover{border-color:var(--dsw-alias-label-tertiary);color:var(--dsw-alias-label-primary)}
.jelly-todo-reminder-empty{display:flex;flex-direction:column;align-items:center;gap:6px;padding:22px 14px;color:var(--dsw-alias-label-tertiary);text-align:center}
.jelly-todo-reminder-empty p{margin:0;font-size:12px;line-height:18px}
.jelly-todo-reminder-empty span{font-size:11px;line-height:16px}
@keyframes jellyTodoPanelIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
@media (prefers-reduced-motion:reduce){
  .jelly-todo-reminder-panel{animation:none}
  .jelly-todo-repeat-pop{animation:none}
  .jelly-todo-cal-pop{animation:none}
  .jelly-todo-drum-track{animation:none!important}
  .jelly-todo-reminder-list{scroll-behavior:auto}
}

@container (max-width:820px){
  .jelly-toolbox-grid{grid-template-columns:minmax(0,1fr)}
}
.jelly-footnote{margin:10px 0 0;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
.jelly-footnote a{color:var(--dsw-alias-link);text-decoration:underline;text-underline-offset:3px}
.jelly-local-note{margin:24px 0 0;padding:12px 0 0;border-top:.5px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-tertiary);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));letter-spacing:normal}

/* the 550C specimen: a miniature terminal, not a second iframe */
.jelly-boot-specimen{position:relative;min-height:206px;padding:12px 15px;overflow:hidden;border-top:1px solid var(--jelly-skin-rule-2);background:#050403;color:#d8c090;font:10px/1.5 "Cascadia Mono","SFMono-Regular",Consolas,monospace}
.jelly-boot-specimen::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(to bottom,rgba(232,160,32,.045) 0,rgba(232,160,32,.045) 1px,transparent 1px,transparent 3px);pointer-events:none}
.jelly-mini-top{display:flex;justify-content:space-between;gap:8px;padding:0 0 5px;border-bottom:1px solid rgba(232,160,32,.3);color:#e8a020;font-size:8.5px;letter-spacing:.1em;white-space:nowrap}
.jelly-mini-live{color:#e05030}
.jelly-mini-grid{display:grid;grid-template-columns:62px minmax(0,1fr) 54px;gap:7px;margin-top:8px}
.jelly-mini-col{display:flex;flex-direction:column;gap:4px}
.jelly-mini-col b{color:#8a7248;font-size:7px;font-weight:500;letter-spacing:.1em}
.jelly-mini-col i{height:3px;background:rgba(232,160,32,.22)}
.jelly-mini-col i:nth-child(3){width:78%}
.jelly-mini-main{display:flex;flex-direction:column;gap:3px;min-width:0;color:#a89058;font-size:7.5px;line-height:1.65;white-space:nowrap;overflow:hidden}
.jelly-mini-main .is-hot{margin-top:5px;color:#ffc043;font-size:8.5px;letter-spacing:.12em;text-shadow:0 0 10px rgba(232,160,32,.6)}
.jelly-mini-nodes{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;align-content:start}
.jelly-mini-nodes i{width:100%;aspect-ratio:1;border:1px solid rgba(184,200,64,.45);background:rgba(184,200,64,.08);animation:jellyNode 2.4s ease-in-out infinite}
@keyframes jellyNode{0%,100%{opacity:.24}50%{opacity:.82;background:rgba(184,200,64,.28)}}
.jelly-mini-bar{display:flex;align-items:center;gap:8px;margin-top:11px;color:#8a7248;font-size:8px;letter-spacing:.1em}
.jelly-mini-bar i{flex:1;height:5px;background:linear-gradient(90deg,#8a5e10,#ffc043);box-shadow:0 0 8px rgba(232,160,32,.35)}
.jelly-mini-bar b{color:#ffc043;font-weight:400}

/* the live skin specimen: a real mountJellyTank, in a small shell mock */
.jelly-stage{display:grid;grid-template-columns:112px minmax(0,1fr);min-height:252px;overflow:hidden;border-top:1px solid var(--jelly-skin-rule-2);background:var(--jelly-skin-ground)}
.jelly-stage-rail{display:flex;flex-direction:column;gap:5px;padding:13px 10px;border-right:1px solid var(--jelly-skin-rule);background:var(--jelly-skin-sheet);font:500 10px/1.4 var(--jelly-skin-text)}
.jelly-stage-brand{margin-bottom:8px;color:var(--jelly-skin-ink);font:600 8.5px/1.3 "Cascadia Mono",Consolas,monospace;letter-spacing:.1em;white-space:nowrap}
.jelly-stage-row{padding:5px 7px;color:var(--jelly-skin-ink-3)}
.jelly-stage-row.is-active{background:var(--jelly-skin-sheet-2);color:var(--jelly-skin-ink)}
.jelly-stage-rail-foot{margin-top:auto;color:var(--jelly-skin-ink-3);font:500 7.5px/1.3 "Cascadia Mono",Consolas,monospace;letter-spacing:.1em}
.jelly-stage-water{position:relative;min-width:0;overflow:hidden;padding:18px 18px 16px;background:var(--jelly-skin-ground)}
.jelly-stage-toolbar{position:relative;z-index:1;display:flex;justify-content:space-between;gap:8px;color:var(--jelly-skin-ink-3);font:500 8px/1.4 "Cascadia Mono",Consolas,monospace;letter-spacing:.13em}
.jelly-stage-composer{position:absolute;z-index:2;left:18px;right:18px;bottom:14px;padding:8px 10px;border:1px solid var(--jelly-skin-rule-2);background:var(--jelly-skin-sheet);color:var(--jelly-skin-ink-3);font-size:10.5px}
.jelly-settings .jelly-skin-canvas{position:absolute;inset:0;display:block;width:100%;height:100%;mix-blend-mode:multiply;opacity:.84;pointer-events:none}
body[data-dsh-appearance-boot] .jelly-settings .jelly-skin-canvas{opacity:.84}
body[data-ds-dark-theme] .jelly-settings .jelly-skin-canvas{mix-blend-mode:screen}
@container (max-width:620px){
  .jelly-stage{grid-template-columns:88px minmax(0,1fr);min-height:210px}
}
@container (max-width:460px){
  .jelly-sound-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .jelly-sound-specimen{min-height:150px}
}

/* ── frame-wide boot overlay and the temporary skin-preview pill ────────── */
.jelly-boot-frame{position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:2147483600;background:transparent;opacity:0;transition:opacity .35s ease}
.jelly-boot-frame.is-ready{opacity:1}
.jelly-boot-frame.is-leaving{opacity:0;transition:opacity .5s ease}
.jelly-skin-preview-pill{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:2147483200;display:flex;align-items:center;gap:12px;padding:8px 10px 8px 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-panel);font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));white-space:nowrap}
.jelly-skin-preview-pill button{height:28px;padding:0 10px;border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-sm);background:transparent;color:inherit;font:400 12px/18px var(--dsh-font-family-text,var(--jelly-skin-text));cursor:pointer}
.jelly-skin-preview-pill button:hover{background:var(--dsw-alias-interactive-bg-hover)}
@media (prefers-reduced-motion:reduce){
  .jelly-boot-frame{transition:none}
  .jelly-mini-nodes i{animation:none;opacity:.5}
  .jelly-sound-specimen.is-playing .jelly-sound-bars i{animation:none;opacity:.6}
  .jelly-switch,.jelly-switch-knob{transition:none}
}
`;

    // ── the water column ────────────────────────────────────────────────────
    //
    // Six procedural ASCII animals share one frame-wide canvas. Their anatomy is
    // built once, baked into per-species sprites, then composed as a handful of
    // images per frame instead of repainting thousands of glyphs every tick.
    //
    // Each animal navigates a real two-dimensional heading while its bell stays
    // upright: it eases onto a course, then pulses along it, so up, down,
    // sideways and turning back are all valid swims. Between beats the body
    // glides, sinks a little and is carried by a slow current. The skirt is split
    // into two depth bands per layer, with a springy tip lag, so the tentacles
    // trail and ripple instead of swinging as one rigid sheet.

    const MONO_FONT = '"Cascadia Mono", "SFMono-Regular", Consolas, monospace';
    const SCHOOL_SIZE = 6;
    const SKIRT_GROUPS = 3;
    const SKIRT_BANDS = 2;
    const LAYERS_PER_JELLY = 1 + SKIRT_GROUPS * SKIRT_BANDS;
    const MAX_CANVAS_PIXELS = 6_000_000;
    const SIM_STEP = 1 / 120;
    const TAU = Math.PI * 2;
    const MOTE_FONT = `9px ${MONO_FONT}`;
    const CURRENT_FONT = `10px ${MONO_FONT}`;
    const SHOCK_FONT = `11px ${MONO_FONT}`;
    const BUBBLE_FONT = `10px ${MONO_FONT}`;

    /** One ramp, ordered from a breath to a body. ASCII only, by design. */
    const JELLY_GLYPHS = ['.', ':', '+', '*', 'o', 'O', '#', '%', '@'];

    /** A stable, cheap noise source for building each animal once at load. */
    function jellyHash(x, y, seed) {
      const value = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
      return value - Math.floor(value);
    }

    /** A cell's glyph from its weight; `bright` favours the dense end. */
    function jellyGlyph(intensity, grain, bright) {
      const floor = bright ? 0.34 : 0.12;
      const span = bright ? 0.72 : 0.9;
      const index = Math.min(
        JELLY_GLYPHS.length - 1,
        Math.max(0, Math.floor((floor + intensity * span) * (JELLY_GLYPHS.length - 1) + grain * 1.2)),
      );
      return JELLY_GLYPHS[index];
    }

    // ── a living jellyfish, drawn in very fine characters ───────────────────
    //
    // A scalloped bell, almost invisible radial canals, four frilled oral arms,
    // and a skirt of long tentacles rooted across the whole margin.

    const ANIMA_SPECIES = [
      {
        id: 'anima-veil',
        seed: 2.3,
        tint: 'yellow',
        opacity: 1,
        width: 0.64,
        height: 0.36,
        exponent: 2.1,
        rimWave: 0.026,
        wave: 4,
        ribs: 12,
        tentacles: 26,
        length: 1.36,
        sway: 0.42,
        armLength: 0.86,
        swimPeriod: 3.8,
        swimPower: 1.0,
        drag: 0.78,
      },
      {
        id: 'anima-lantern',
        seed: 5.1,
        tint: 'purple',
        opacity: 0.96,
        width: 0.54,
        height: 0.47,
        exponent: 1.75,
        rimWave: 0.03,
        wave: 3,
        ribs: 8,
        tentacles: 20,
        length: 1.62,
        sway: 0.46,
        armLength: 1.02,
        swimPeriod: 4.5,
        swimPower: 0.88,
        drag: 0.68,
      },
      {
        id: 'anima-kelp',
        seed: 8.7,
        tint: 'green',
        opacity: 1,
        width: 0.61,
        height: 0.4,
        exponent: 2.0,
        rimWave: 0.035,
        wave: 5,
        ribs: 10,
        tentacles: 24,
        length: 1.48,
        sway: 0.44,
        armLength: 0.94,
        swimPeriod: 3.2,
        swimPower: 1.12,
        drag: 0.82,
      },
      {
        id: 'anima-ghost',
        seed: 12.2,
        tint: 'blue',
        opacity: 0.78,
        width: 0.6,
        height: 0.37,
        exponent: 1.62,
        rimWave: 0.022,
        wave: 4,
        ribs: 12,
        tentacles: 16,
        length: 1.82,
        sway: 0.52,
        armLength: 1.12,
        swimPeriod: 5.2,
        swimPower: 0.76,
        drag: 0.62,
      },
      {
        id: 'anima-deep',
        seed: 16.1,
        tint: 'red',
        opacity: 1,
        width: 0.58,
        height: 0.34,
        exponent: 2.35,
        rimWave: 0.024,
        wave: 5,
        ribs: 9,
        tentacles: 22,
        length: 1.2,
        sway: 0.4,
        armLength: 0.8,
        swimPeriod: 3.0,
        swimPower: 1.18,
        drag: 0.86,
      },
      {
        id: 'anima-pearl',
        seed: 19.4,
        tint: 'orange',
        opacity: 0.92,
        width: 0.57,
        height: 0.42,
        exponent: 2.55,
        rimWave: 0.021,
        wave: 3,
        ribs: 14,
        tentacles: 18,
        length: 1.5,
        sway: 0.4,
        armLength: 0.9,
        swimPeriod: 4.0,
        swimPower: 0.96,
        drag: 0.74,
      },
    ];

    /** The tentacle sprites are cut at these depths so each band can lag. */
    const SKIRT_BAND_EDGES = [0, 0.45, 1.001];

    /** The bell's upper silhouette at a horizontal position. */
    function animaTop(species, u) {
      return -species.height * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), species.exponent)), 0.55);
    }

    /** The bell's scalloped lower lip. */
    function animaRim(species, u) {
      return 0.025 + species.rimWave * Math.sin(u * Math.PI * species.wave + species.seed) + 0.006 * Math.cos(u * Math.PI * 9);
    }

    /** Build one animal in normalised character space. */
    function buildAnima(species) {
      const cells = [];
      const step = 0.028;
      const width = species.width;
      const push = (x, y, alpha, kind, tone, extra) => {
        cells.push({
          x,
          y,
          glyph: extra?.glyph ?? jellyGlyph(alpha, jellyHash(x * 80, y * 80, species.seed), tone === 1),
          alpha,
          kind,
          tone,
          t: extra?.t ?? 0,
          group: extra?.group ?? 0,
        });
      };

      for (let gy = -22; gy <= 30; gy += 1) {
        const y = gy * step;
        for (let gx = -24; gx <= 24; gx += 1) {
          const x = gx * step;
          const u = x / width;
          if (Math.abs(u) >= 1) continue;
          const top = animaTop(species, u);
          const rim = animaRim(species, u);
          if (y < top || y > rim) continue;
          const vertical = (y - top) / Math.max(0.001, rim - top);
          const edge = Math.pow(Math.abs(u), 8) * 0.3 + Math.pow(vertical, 7) * 0.34;
          const grain = jellyHash(gx, gy, species.seed);
          const intensity = 0.16 + edge * 0.52 + (1 - vertical) * 0.1 + grain * 0.16;
          if (grain > 0.58 + intensity * 0.3) continue;
          const bright = vertical > 0.86 || Math.abs(u) > 0.955;
          push(x, y, 0.3 + intensity * 0.55, 'bell', bright ? 1 : 0);
        }
      }

      // A continuous scalloped lip makes the silhouette read before the fill.
      for (let gx = -24; gx <= 24; gx += 1) {
        const x = gx * step;
        const u = x / width;
        if (Math.abs(u) >= 0.985) continue;
        push(x, animaRim(species, u) + 0.006, 0.62, 'rim', 1, {
          glyph: gx % 6 === 0 ? '*' : gx % 3 === 0 ? '-' : "'",
        });
      }

      // The crown: a second broken line reads as light on the top of the bell.
      for (let gx = -18; gx <= 18; gx += 1) {
        const x = gx * step;
        const u = x / width;
        if (Math.abs(u) > 0.82) continue;
        push(x, animaTop(species, u) + 0.008, 0.48, 'rim', 0, { glyph: gx % 5 === 0 ? '*' : "'" });
      }

      // Radial canals, deliberately almost lost in the grain.
      for (let rib = 0; rib < species.ribs; rib += 1) {
        const uEnd = species.ribs === 1 ? 0 : (rib / (species.ribs - 1)) * 1.7 - 0.85;
        for (let t = 0.2; t <= 0.94; t += 0.085) {
          const x = uEnd * width * Math.pow(t, 0.72);
          const u = x / width;
          const top = animaTop(species, u);
          const rim = animaRim(species, u);
          push(x, top + (rim - top) * t, 0.17, 'rib', 0, { glyph: t > 0.7 ? '.' : ':' });
        }
      }

      // Tentacles rooted across the whole rim, each with its own curve.
      for (let index = 0; index < species.tentacles; index += 1) {
        const spread = species.tentacles === 1 ? 0 : (index / (species.tentacles - 1)) * 1.88 - 0.94;
        const startX = spread * width + (jellyHash(index, 12, species.seed) - 0.5) * 0.04;
        const startY = animaRim(species, spread) + 0.014;
        const length = species.length * (0.55 + 0.65 * jellyHash(index, 3, species.seed));
        const amplitude = species.sway * (0.82 + 0.5 * jellyHash(index, 9, species.seed));
        const phase = species.seed * 1.3 + index * 0.79;
        const wave = 3.4 + jellyHash(index, 5, species.seed) * 0.9;
        const points = 30;
        for (let point = 1; point <= points; point += 1) {
          const t = point / points;
          const reach = t * (0.35 + t * 0.65);
          const x = startX + Math.sin(t * wave + phase) * amplitude * reach + Math.sin(t * 8.1 + phase * 1.4) * amplitude * 0.2 * t;
          const y = startY + t * length + Math.sin(t * 4.3 + phase) * 0.028 * t;
          push(x, y, (0.88 - t * 0.4) * (0.78 + 0.22 * jellyHash(index, point, species.seed)), 'tentacle', t > 0.92 ? 1 : 0, {
            glyph: t < 0.09 ? '|' : t < 0.34 ? "'" : t < 0.7 ? ':' : '.',
            t,
            group: index % SKIRT_GROUPS,
          });
        }
      }

      // Four oral arms: wider ribbons with a slow frill, brighter than the skirt.
      for (let arm = 0; arm < 4; arm += 1) {
        const base = [-0.36, -0.13, 0.13, 0.36][arm];
        const length = species.armLength * (0.82 + 0.26 * jellyHash(arm, 4, species.seed));
        const phase = species.seed + arm * 1.67;
        for (let strand = -1; strand <= 1; strand += 1) {
          for (let point = 1; point <= 18; point += 1) {
            const t = point / 18;
            const x = base * width + Math.sin(t * 3.8 + phase) * (0.1 + arm * 0.012) * t + strand * 0.022;
            const y = animaRim(species, base) + 0.02 + t * length + Math.sin(t * 6.2 + phase) * 0.025 * t;
            push(x, y, (0.7 - t * 0.3) * 0.9, 'arm', t > 0.8 ? 1 : 0, {
              glyph: t < 0.25 ? ';' : t < 0.65 ? ':' : "'",
              t,
              group: arm % SKIRT_GROUPS,
            });
          }
        }
      }

      // A few light organs under the bell; not a symmetrical band.
      for (const side of [-1, 1]) {
        const cx = side * width * 0.23;
        const cy = animaTop(species, cx / width) * 0.42 + 0.15;
        for (let spot = 0; spot < 3; spot += 1) {
          const angle = (spot / 3) * Math.PI * 2 + side;
          push(cx + Math.cos(angle) * 0.02, cy + Math.sin(angle) * 0.016, 0.48, 'orb', 1, {
            glyph: spot % 2 === 0 ? 'o' : '*',
          });
        }
      }
      return cells;
    }

    /**
     * The animals, built on first use in normalised character space. A small
     * tank (the Settings specimen) only pays for the species it can show; the
     * full shell later extends the same cache to all six.
     */
    const animaFields = [];

    function getAnimaFields(limit = ANIMA_SPECIES.length) {
      const count = Math.max(1, Math.min(limit, ANIMA_SPECIES.length));
      while (animaFields.length < count) {
        const species = ANIMA_SPECIES[animaFields.length];
        animaFields.push({ ...species, cells: buildAnima(species) });
      }
      return animaFields.length === count ? animaFields : animaFields.slice(0, count);
    }

    function clamp(value, low, high) {
      return Math.min(high, Math.max(low, value));
    }

    /** Wrap an angle to one turn without mutating the caller's value. */
    function wrapAngle(value) {
      if (!Number.isFinite(value)) return 0;
      // Modulo avoids the unbounded while-loop a very large accumulated turn
      // would otherwise cause; the second branch handles negative remainders.
      let angle = value % TAU;
      if (angle > Math.PI) angle -= TAU;
      else if (angle < -Math.PI) angle += TAU;
      return angle;
    }

    /** Blend two headings along the short arc, not around the back of the circle. */
    function blendAngles(from, to, amount) {
      const t = clamp(amount, 0, 1);
      return Math.atan2(
        Math.sin(from) * (1 - t) + Math.sin(to) * t,
        Math.cos(from) * (1 - t) + Math.cos(to) * t,
      );
    }

    /** Smooth 0→1 ramp. */
    function smoothstep(edge0, edge1, value) {
      const t = clamp((value - edge0) / Math.max(0.0001, edge1 - edge0), 0, 1);
      return t * t * (3 - 2 * t);
    }

    /** A quick contraction followed by a long, soft relaxation. */
    function pulseEnvelope(phase) {
      const p = phase - Math.floor(phase);
      if (p < 0.12) return smoothstep(0, 0.12, p);
      if (p < 0.68) return 1 - smoothstep(0.12, 0.68, p);
      return 0;
    }

    /** Per-cell opacity weight from the anatomy. */
    function cellWeight(kind) {
      switch (kind) {
        case 'rim':
          return 1.42;
        case 'rib':
          return 0.72;
        case 'orb':
          return 1.2;
        case 'tentacle':
          return 0.82;
        case 'arm':
          return 0.9;
        default:
          return 0.96;
      }
    }

    function toneOf(species, bright, colours) {
      const tint = species.tint;
      if (tint === 'red') return bright ? colours.redBright : colours.red;
      if (tint === 'orange') return bright ? colours.orangeBright : colours.orange;
      if (tint === 'yellow') return bright ? colours.yellowBright : colours.yellow;
      if (tint === 'green') return bright ? colours.greenBright : colours.green;
      if (tint === 'blue') return bright ? colours.blueBright : colours.blue;
      return bright ? colours.purpleBright : colours.purple;
    }

    /**
     * Rasterise one anatomy group into a transparent sprite. Coordinates stay in
     * the jelly's local pixel space; the returned `left`/`top` restore the anchor
     * when the sprite is composed on the main canvas.
     */
    function buildSprite(dom, cells, species, colours, char) {
      if (cells.length === 0) return null;
      const dark = colours.dark;
      const fontSize = char * (dark ? 1.08 : 1.22);
      const unit = char / 0.036;
      const pad = fontSize * 1.6;
      // Sprites are downscaled when composed. A 2.5× oversample stays crisp
      // after that scale and keeps the 42-layer cache bounded on high-DPI displays.
      const renderDpr = 2.5;
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const cell of cells) {
        const x = cell.x * unit;
        const y = cell.y * unit;
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
      const left = minX - pad;
      const top = minY - pad;
      const width = Math.max(1, Math.ceil(maxX - minX + pad * 2));
      const height = Math.max(1, Math.ceil(maxY - minY + pad * 2));

      let canvas = null;
      try {
        canvas = dom.createElement('canvas');
        canvas.width = Math.max(1, Math.ceil(width * renderDpr));
        canvas.height = Math.max(1, Math.ceil(height * renderDpr));
        const layer = canvas.getContext('2d');
        if (layer === null) {
          // A missing 2D context is a failed rasterisation, not an empty sprite:
          // returning null here would let a rebuild replace the good sprite cache
          // with a set of blanks. Release the canvas and let the caller roll back.
          throw new Error('2D canvas context unavailable');
        }
        layer.setTransform(renderDpr, 0, 0, renderDpr, 0, 0);
        layer.textBaseline = 'top';
        layer.font = `${dark ? 400 : 600} ${fontSize.toFixed(2)}px ${MONO_FONT}`;
        const baseTone = toneOf(species, false, colours);
        const brightTone = toneOf(species, true, colours);
        const themeGain = dark ? 1 : 2.1;
        let fill = '';
        for (const cell of cells) {
          const alpha = Math.min(1, cell.alpha * cellWeight(cell.kind) * themeGain);
          if (alpha <= 0.015) continue;
          const tone = cell.tone === 1 ? brightTone : baseTone;
          if (tone !== fill) {
            layer.fillStyle = tone;
            fill = tone;
          }
          const glow = dark && (cell.kind === 'rim' || cell.kind === 'orb');
          layer.shadowColor = glow ? tone : 'transparent';
          layer.shadowBlur = glow ? 6 * renderDpr : 0;
          layer.globalAlpha = alpha;
          layer.fillText(cell.glyph, cell.x * unit - left, cell.y * unit - top);
        }
        return { canvas, left, top, width, height, localTop: minY, localBottom: maxY };
      } catch (error) {
        // Any failure before a sprite is returned must release its in-flight
        // canvas; the caller only knows about sprites returned successfully.
        if (canvas !== null) {
          canvas.width = 0;
          canvas.height = 0;
        }
        throw error;
      }
    }

    /**
     * Build one body sprite plus 3 interleaved × 2 depth-band skirt sprites.
     * The bands share one cached set, so a travelling bend costs two image
     * draws per group instead of a full tentacle re-rasterisation.
     */
    function buildSpeciesSprites(dom, species, colours, char) {
      const body = [];
      const skirt = Array.from({ length: SKIRT_GROUPS }, () =>
        Array.from({ length: SKIRT_BANDS }, () => []),
      );
      for (const cell of species.cells) {
        if (cell.kind === 'tentacle' || cell.kind === 'arm') {
          let band = SKIRT_BANDS - 1;
          for (let index = 0; index < SKIRT_BANDS; index += 1) {
            if (cell.t < SKIRT_BAND_EDGES[index + 1]) {
              band = index;
              break;
            }
          }
          skirt[cell.group][band].push(cell);
        } else {
          body.push(cell);
        }
      }
      // If one layer fails to rasterise, release every canvas produced for this
      // species before rethrowing so a failed theme/resize does not leak memory.
      const built = [];
      try {
        const bodySprite = buildSprite(dom, body, species, colours, char);
        if (bodySprite !== null) built.push(bodySprite);
        const skirtSprites = skirt.map((bands) =>
          bands.map((cells) => {
            const sprite = buildSprite(dom, cells, species, colours, char);
            if (sprite !== null) built.push(sprite);
            return sprite;
          }),
        );
        return { body: bodySprite, skirt: skirtSprites };
      } catch (error) {
        for (const sprite of built) releaseSprite(sprite);
        throw error;
      }
    }

    function releaseSprite(sprite) {
      if (sprite === null) return;
      sprite.canvas.width = 0;
      sprite.canvas.height = 0;
    }

    function releaseSpriteSet(set) {
      releaseSprite(set.body);
      for (const group of set.skirt) {
        for (const sprite of group) releaseSprite(sprite);
      }
    }

    /**
     * Mount the water column into a host element.
     *
     * The host is positioned by the stylesheet; this function owns the painting,
     * the pulse physics, the pointer current, the resize/theme lifecycle and the
     * cleanup.
     */
    function mountJellyTank(wrap, options = {}) {
      const dom = globalThis.document;
      const win = globalThis.window;
      if (
        wrap === null
        || wrap === undefined
        || dom === null
        || dom === undefined
        || win === null
        || win === undefined
        || typeof dom.createElement !== 'function'
      ) {
        return () => {};
      }
      const schoolSize =
        Number.isInteger(options.schoolSize) && options.schoolSize > 0
          ? Math.min(options.schoolSize, SCHOOL_SIZE)
          : SCHOOL_SIZE;
      const canvas = dom.createElement('canvas');
      canvas.className = 'jelly-skin-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      wrap.appendChild(canvas);
      let surface = null;
      try {
        surface = canvas.getContext('2d');
      } catch (error) {
        canvas.remove();
        throw error;
      }
      if (surface === null) {
        canvas.remove();
        throw new Error('2D canvas context unavailable');
      }

      const reduced = win.matchMedia?.('(prefers-reduced-motion: reduce)');
      const pointer = {
        x: -9999,
        y: -9999,
        active: false,
        vx: 0,
        vy: 0,
        energy: 0,
        lastX: -1,
        lastY: -1,
        lastAt: 0,
        moveX: -1,
        moveY: -1,
        moveAt: 0,
        sampleAt: 0,
      };

      /** Drop the previous position/velocity when the pointer leaves the water. */
      function resetPointerHistory() {
        pointer.lastX = -1;
        pointer.lastY = -1;
        pointer.lastAt = 0;
        pointer.moveX = -1;
        pointer.moveY = -1;
        pointer.moveAt = 0;
        pointer.sampleAt = 0;
      }

      const bubbles = [];
      const motes = [];
      const shockwaves = [];
      /** Reused by the 120 Hz step so ambientFlow does not allocate per jelly. */
      const ambientScratch = { x: 0, y: 0 };
      /** Reused by the 120 Hz step so pointerInfluence does not allocate per jelly. */
      const pointerScratch = { flowX: 0, flowY: 0, pushX: 0, pushY: 0, awayAngle: 0, weight: 0, energy: 0 };
      let width = 0;
      let height = 0;
      let boxLeft = 0;
      let boxTop = 0;
      let dpr = 1;
      let observedDpr = 1;
      let dprRetryAt = 0;
      let char = 0;
      let frame = 0;
      let last = 0;
      let accumulator = 0;
      let simTime = 0;
      let running = !dom.hidden;
      let pausedForEmpty = false;
      let disposed = false;
      let colours = readColours();
      let school = [];
      let orderedSchool = [];
      let positionReport = [];
      let telemetry = [];
      let spriteSets = [];
      let motesArea = 0;
      let collisionCount = 0;
      let collisionDirty = false;
      let resizeQueued = false;
      let resizeFrame = 0;
      let themeQueued = false;

      function readColours() {
        const style = win.getComputedStyle(canvas);
        const value = (name, fallback) => style.getPropertyValue(name).trim() || fallback;
        return {
          red: value('--jelly-skin-jelly-red', '#ff6b5a'),
          redBright: value('--jelly-skin-jelly-red-bright', '#ffb4a8'),
          orange: value('--jelly-skin-jelly-orange', '#ff9a4d'),
          orangeBright: value('--jelly-skin-jelly-orange-bright', '#ffd0a8'),
          yellow: value('--jelly-skin-jelly-yellow', '#f2cf5e'),
          yellowBright: value('--jelly-skin-jelly-yellow-bright', '#fff0a8'),
          green: value('--jelly-skin-jelly-green', '#7bc7a3'),
          greenBright: value('--jelly-skin-jelly-green-bright', '#b4ffd0'),
          blue: value('--jelly-skin-jelly-blue', '#87b4ff'),
          blueBright: value('--jelly-skin-jelly-blue-bright', '#c3d8ff'),
          purple: value('--jelly-skin-jelly-purple', '#c39cf0'),
          purpleBright: value('--jelly-skin-jelly-purple-bright', '#ead4ff'),
          bubble: value('--jelly-skin-jelly-bubble', 'rgba(123,209,192,.44)'),
          teal: value('--jelly-skin-jelly-teal', '#1e7569'),
          dark: dom.body?.hasAttribute?.('data-ds-dark-theme') === true,
        };
      }

      /** The six homes of the one shared school, with a little jitter. */
      const homes = [
        { x: 0.06, y: 0.24 },
        { x: 0.24, y: 0.38 },
        { x: 0.5, y: 0.06 },
        { x: 0.74, y: 0.36 },
        { x: 0.38, y: 0.68 },
        { x: 0.78, y: 0.77 },
      ];

      function rebuildSprites() {
        const next = [];
        try {
          for (const species of getAnimaFields(schoolSize)) {
            next.push(buildSpeciesSprites(dom, species, colours, char));
          }
        } catch (error) {
          // Keep the previous, fully usable set when a new theme or size cannot
          // be rasterised; dispose the partially built canvases first.
          for (const set of next) releaseSpriteSet(set);
          throw error;
        }
        const previous = spriteSets;
        spriteSets = next;
        for (let index = 0; index < school.length; index += 1) {
          school[index].sprite = spriteSets[index % spriteSets.length] ?? null;
        }
        for (const set of previous) releaseSpriteSet(set);
      }

      function makeJelly(index) {
        const fields = getAnimaFields(schoolSize);
        const species = fields[index % fields.length];
        const slot = homes[index % homes.length];
        const layer = [0.88, 0.58, 0.74, 0.66, 0.96, 0.7][index % 6];
        const baseAlpha = colours.dark ? 0.84 : 0.86;
        const x = slot.x * width + Math.sin(index * 7.1) * 20;
        const y = slot.y * height + Math.cos(index * 1.9) * 14;
        const pulsePhase = (0.08 + index * 0.173 + species.seed * 0.031) % 1;
        const heading = [-2.35, -0.45, 2.75, -1.35, 0.55, 1.85][index % 6];
        const report = { id: species.id, x, y };
        const motion = {
          id: species.id,
          x,
          y,
          speed: 0,
          heading,
          pulsePhase,
          contraction: pulseEnvelope(pulsePhase),
          bellScaleX: 1,
          bellScaleY: 1,
          skirtBend: 0,
          lean: 0,
          startle: 0,
          impact: 0,
          vx: 0,
          vy: 0,
        };
        return {
          species,
          sprite: spriteSets[index % spriteSets.length] ?? null,
          home: { x: slot.x * width, y: slot.y * height },
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(heading) * 24,
          vy: Math.sin(heading) * 24,
          heading,
          turnVelocity: 0,
          turnRate: [1.05, 0.86, 1.15, 0.72, 1.0, 0.9][index % 6],
          target: { x: x + Math.cos(heading) * 120, y: y + Math.sin(heading) * 110 },
          nextTarget: 0,
          depth: 0.48 + layer * 0.52,
          collisionRadius: 44 + layer * 25,
          mass: 0.72 + layer * 0.5,
          alpha: Math.min(1, baseAlpha * (0.68 + layer * 0.52) * (species.opacity ?? 1)),
          phase: index * 1.93,
          seed: species.seed * 3.7 + index * 2.3 + 0.7,
          swimPeriod: species.swimPeriod * (0.92 + (index % 3) * 0.055),
          swimPower: species.swimPower * [0.96, 1.08, 0.9, 1.04, 1.12, 0.98][index % 6],
          drag: species.drag,
          pulsePhase,
          beatVigor: 0.9 + (index % 4) * 0.07,
          sink: 3.8 + (index % 3) * 1.4,
          lean: 0,
          leanVelocity: 0,
          skirtBend: 0,
          skirtBendVelocity: 0,
          startle: 0,
          impact: 0,
          report,
          motion,
        };
      }

      /**
       * Pick a new patch of water. Targets orbit the animal's home instead of
       * always sitting above it, so every heading — including down and back — is
       * a legitimate course. When the animal has been displaced by the pointer it
       * first steers back toward its home water.
       */
      function chooseSwimTarget(jelly, first = false) {
        const marginX = Math.min(120, width * 0.1);
        const marginY = Math.min(120, height * 0.13);
        const homeDistance = Math.hypot(jelly.home.x - jelly.x, jelly.home.y - jelly.y);
        let angle;
        if (first) {
          angle = jelly.heading + (Math.random() * 2 - 1) * 0.55;
        } else if (homeDistance > Math.min(width, height) * 0.3) {
          angle = Math.atan2(jelly.home.y - jelly.y, jelly.home.x - jelly.x) + (Math.random() * 2 - 1) * 0.7;
        } else {
          angle = Math.random() * TAU;
        }
        const distance = 90 + Math.random() * 190;
        jelly.target = {
          x: clamp(jelly.home.x + Math.cos(angle) * distance, marginX, Math.max(marginX + 1, width - marginX)),
          y: clamp(jelly.home.y + Math.sin(angle) * distance * 0.82, marginY, Math.max(marginY + 1, height - marginY)),
        };
        jelly.nextTarget = simTime + 3.8 + Math.random() * 4.8;
      }

      function makeMotes() {
        motes.length = 0;
        const count = Math.max(18, Math.min(40, Math.round((width * height) / 32000)));
        for (let index = 0; index < count; index += 1) {
          motes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            speed: 2.2 + Math.random() * 5.4,
            phase: Math.random() * 6.2,
            alpha: 0.1 + Math.random() * 0.3,
            char: Math.random() > 0.72 ? 'o' : Math.random() > 0.46 ? ':' : '.',
          });
        }
        motesArea = width * height;
      }

      function syncPositions() {
        for (let index = 0; index < school.length; index += 1) {
          const jelly = school[index];
          const report = positionReport[index];
          if (report !== undefined) {
            report.x = jelly.x;
            report.y = jelly.y;
          }
          const motion = telemetry[index];
          if (motion !== undefined) {
            const contraction = jelly.contraction ?? pulseEnvelope(jelly.pulsePhase);
            motion.x = jelly.x;
            motion.y = jelly.y;
            motion.speed = Math.hypot(jelly.vx, jelly.vy);
            motion.heading = jelly.heading;
            motion.pulsePhase = jelly.pulsePhase;
            motion.contraction = contraction;
            motion.bellScaleX = 1 - contraction * 0.19;
            motion.bellScaleY = 1 + contraction * 0.13;
            motion.skirtBend = jelly.skirtBend;
            motion.lean = jelly.lean;
            motion.startle = jelly.startle;
            motion.impact = jelly.impact;
            motion.vx = jelly.vx;
            motion.vy = jelly.vy;
          }
        }
      }

      function clearCanvas() {
        surface.clearRect(0, 0, width, height);
      }

      /**
       * A zero-sized layout pauses the loop without changing the canvas. When
       * the same size returns, `resize()` has nothing to rebuild; resume the
       * loop explicitly so a collapsed shell does not freeze the water until
       * an unrelated resize or visibility change happens to restart it.
       */
      function resumeFromEmpty() {
        if (!pausedForEmpty) return;
        pausedForEmpty = false;
        if (dom.hidden) return;
        if (reduced?.matches) drawStatic();
        else start();
      }

      function resize() {
        if (disposed) return;
        const box = wrap.getBoundingClientRect();
        // A collapsed or hidden frame reports an empty box. Rebuilding at 1×1
        // would rescale the whole school and rasterise 42 sprites for a purely
        // transient state; keep the last valid backing store until it returns.
        if (box.width < 1 || box.height < 1) {
          observedDpr = win.devicePixelRatio || 1;
          dprRetryAt = 0;
          // A zero-sized tank is not visible: stop the animation loop instead
          // of painting an offscreen canvas until the frame expands again.
          pausedForEmpty = true;
          stop();
          return;
        }
        const nextWidth = Math.max(1, Math.round(box.width));
        const nextHeight = Math.max(1, Math.round(box.height));
        const deviceDpr = win.devicePixelRatio || 1;
        const budgetDpr = Math.sqrt(MAX_CANVAS_PIXELS / (nextWidth * nextHeight));
        // Keep the decorative layer inside its pixel budget even on very large
        // displays; the 0.1 floor only guards against a degenerate viewport.
        const nextDpr = Math.min(2, Math.max(0.1, Math.min(deviceDpr, budgetDpr)));
        const sizeChanged = nextWidth !== width || nextHeight !== height || nextDpr !== dpr;
        const boxChanged = box.left !== boxLeft || box.top !== boxTop;
        if (school.length > 0 && !sizeChanged && !boxChanged) {
          observedDpr = deviceDpr;
          dprRetryAt = 0;
          resumeFromEmpty();
          return;
        }
        // A sidebar toggle can move the frame without changing its size. Update
        // the pointer origin without clearing a canvas whose contents are still
        // valid: assigning `canvas.width` always resets the backing store.
        if (school.length > 0 && !sizeChanged) {
          boxLeft = box.left;
          boxTop = box.top;
          observedDpr = deviceDpr;
          dprRetryAt = 0;
          pointer.active = false;
          pointer.vx = 0;
          pointer.vy = 0;
          pointer.energy = 0;
          resetPointerHistory();
          resumeFromEmpty();
          return;
        }

        const first = school.length === 0;
        const previousWidth = width || nextWidth;
        const previousHeight = height || nextHeight;
        const previousChar = char;
        const nextChar = nextWidth < 620 ? 3.7 : nextWidth < 1000 ? 4.1 : 4.4;
        // Sprite rasterisation is DPR-independent now, so only a character-size
        // breakpoint (or the first mount) needs a new sprite set. Build it before
        // committing the new canvas size: if rasterisation fails, the old frame
        // and the school's old coordinate system stay intact and a later resize
        // can retry instead of leaving `char`/width/height out of sync.
        const rebuild = first || nextChar !== char;
        char = nextChar;
        try {
          if (rebuild) rebuildSprites();
        } catch (error) {
          char = previousChar;
          // A zero-sized collapse set pausedForEmpty and stopped the loop. If
          // the recovery rebuild fails, restart the last valid frame so the
          // water does not stay frozen until an unrelated resize arrives.
          if (pausedForEmpty && school.length > 0 && !dom.hidden && !reduced?.matches) {
            pausedForEmpty = false;
            start();
          }
          throw error;
        }

        width = nextWidth;
        height = nextHeight;
        boxLeft = box.left;
        boxTop = box.top;
        dpr = nextDpr;
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        surface.setTransform(dpr, 0, 0, dpr, 0, 0);
        surface.imageSmoothingEnabled = true;
        surface.imageSmoothingQuality = 'high';
        observedDpr = deviceDpr;
        dprRetryAt = 0;

        if (first) {
          school = Array.from({ length: schoolSize }, (_, index) => makeJelly(index));
          for (const jelly of school) chooseSwimTarget(jelly, true);
          orderedSchool = school.slice().sort((left, right) => left.depth - right.depth);
          positionReport = school.map((jelly) => jelly.report);
          telemetry = school.map((jelly) => jelly.motion);
          canvas.__jellyPositions = positionReport;
          canvas.__jellyTelemetry = telemetry;
          makeMotes();
          canvas.dataset.school = String(school.length);
          canvas.dataset.layers = String(school.length * LAYERS_PER_JELLY);
          canvas.dataset.species = school.map((jelly) => jelly.species.id).join(',');
          canvas.dataset.bands = String(SKIRT_BANDS);
          canvas.dataset.motion = 'upright-pulse-current';
          canvas.dataset.collisions = '0';
        } else {
          const scaleX = width / previousWidth;
          const scaleY = height / previousHeight;
          for (const jelly of school) {
            jelly.home.x *= scaleX;
            jelly.home.y *= scaleY;
            jelly.x *= scaleX;
            jelly.y *= scaleY;
            jelly.prevX *= scaleX;
            jelly.prevY *= scaleY;
            jelly.target.x = clamp(jelly.target.x * scaleX, 0, width);
            jelly.target.y = clamp(jelly.target.y * scaleY, 0, height);
          }
          for (const mote of motes) {
            mote.x *= scaleX;
            mote.y *= scaleY;
          }
          const area = width * height;
          if (motesArea > 0 && (area > motesArea * 1.7 || area < motesArea * 0.6)) makeMotes();
          for (const bubble of bubbles) {
            bubble.x *= scaleX;
            bubble.y *= scaleY;
          }
          for (const shock of shockwaves) {
            shock.x *= scaleX;
            shock.y *= scaleY;
          }
          pointer.active = false;
          pointer.vx = 0;
          pointer.vy = 0;
          pointer.energy = 0;
          resetPointerHistory();
        }
        syncPositions();
        if (!dom.hidden && (frame === 0 || reduced?.matches)) drawStatic();
        if (school.length > 0 && !reduced?.matches) start();
        pausedForEmpty = false;
      }

      /** Coalesce the many resize notifications a drag produces into one layout read. */
      function scheduleResize() {
        if (resizeQueued || disposed) return;
        resizeQueued = true;
        resizeFrame = win.requestAnimationFrame(() => {
          resizeFrame = 0;
          resizeQueued = false;
          try {
            resize();
          } catch {
            // A decorative layer must never surface an unhandled resize error;
            // the last valid frame stays on screen and a later resize retries.
          }
        });
      }

      function drawSprite(sprite, alpha) {
        if (sprite === null) return;
        surface.globalAlpha = alpha;
        surface.drawImage(sprite.canvas, sprite.left, sprite.top, sprite.width, sprite.height);
      }

      /**
       * Keep a thrown draw (for example a lost context) from leaking the canvas
       * state stack into the next frame.
       */
      function withSurfaceState(draw) {
        surface.save();
        try {
          draw();
        } finally {
          surface.restore();
        }
      }

      function paintBody(sprite, alpha, x, y, tilt, shear, scaleX, scaleY) {
        if (sprite === null) return;
        surface.save();
        try {
          surface.translate(x, y);
          surface.rotate(tilt);
          surface.transform(scaleX, 0, shear, scaleY, 0, 0);
          drawSprite(sprite, alpha);
        } finally {
          surface.restore();
        }
      }

      function paintSkirtBand(sprite, alpha, x, y, tilt, scaleY, slope, intercept) {
        if (sprite === null) return;
        surface.save();
        try {
          surface.translate(x, y);
          surface.rotate(tilt);
          surface.transform(1, 0, slope, scaleY, intercept, 0);
          drawSprite(sprite, alpha);
        } finally {
          surface.restore();
        }
      }

      /**
       * Displacement of the skirt at depth t, expressed in the animal's local
       * sideways direction. The spring-driven bend is strongest at the tip;
       * the travelling wave and pulse flare sit on top of it.
       */
      function skirtOffset(jelly, seconds, depth, group, contraction, impactWave) {
        const amplitude = 11 + jelly.species.sway * 32;
        const phase = jelly.phase + group * 0.58;
        const wave =
          Math.sin(seconds * 1.18 - depth * 3.4 + phase) * amplitude +
          Math.sin(seconds * 0.47 + depth * 1.9 + phase * 1.8) * amplitude * 0.4 +
          Math.sin(seconds * 2.1 - depth * 6.4 + phase * 0.7) * amplitude * 0.16;
        const pulseFlare = Math.sin(seconds * 0.95 + jelly.phase) * contraction * 10;
        const tip = Math.pow(depth, 1.3);
        return clamp((jelly.skirtBend + wave + pulseFlare + impactWave * 22) * tip, -80, 80);
      }

      function paintJelly(jelly, alphaBlend) {
        const sprite = jelly.sprite;
        if (sprite === null) return;
        const contraction = jelly.contraction ?? pulseEnvelope(jelly.pulsePhase);
        const x = jelly.prevX + (jelly.x - jelly.prevX) * alphaBlend + Math.sin(simTime * 0.53 + jelly.phase) * 1.5;
        const y = jelly.prevY + (jelly.y - jelly.prevY) * alphaBlend + Math.cos(simTime * 0.47 + jelly.phase * 1.4) * 1.1;
        const impactWave = jelly.impact * Math.sin(simTime * 15.5 + jelly.phase * 1.7);
        const bob = Math.sin(simTime * 0.72 + jelly.phase) * 0.007;
        const tilt = jelly.lean + bob + contraction * 0.018 + impactWave * 0.03;
        const alpha = Math.max(0, Math.min(1, jelly.alpha * (0.95 + 0.05 * Math.sin(simTime * 1.7 + jelly.phase))));
        const bodyScaleX = 1 - contraction * 0.19 + impactWave * 0.075 + Math.sin(simTime * 1.13 + jelly.phase) * 0.008;
        const bodyScaleY = 1 + contraction * 0.13 - impactWave * 0.05;
        const bodyShear = clamp(jelly.skirtBend * 0.00032 + jelly.turnVelocity * 0.018, -0.085, 0.085);
        const relativeY = jelly.vy - (jelly.flowY ?? 0);
        const tentacleStretch =
          1 +
          clamp(-relativeY * 0.00135, -0.025, 0.1) +
          contraction * 0.02 +
          impactWave * 0.035;
        const tentaclePinch = 1 - contraction * 0.04;

        for (let group = 0; group < sprite.skirt.length; group += 1) {
          const bands = sprite.skirt[group];
          for (let band = 0; band < bands.length; band += 1) {
            const layer = bands[band];
            if (layer === null) continue;
            const topDepth = SKIRT_BAND_EDGES[band];
            const bottomDepth = Math.min(1, SKIRT_BAND_EDGES[band + 1]);
            const topOffset = skirtOffset(jelly, simTime, topDepth, group, contraction, impactWave);
            const bottomOffset = skirtOffset(jelly, simTime, bottomDepth, group, contraction, impactWave);
            const span = Math.max(0.001, layer.localBottom - layer.localTop);
            const slope = ((bottomOffset - topOffset) / span) * tentaclePinch;
            // Anchor the pinched slope at the band's own top edge. Scaling the
            // slope without recomputing the intercept would drift that edge.
            const intercept = topOffset - slope * layer.localTop;
            paintSkirtBand(layer, alpha, x, y, tilt, tentacleStretch, slope, intercept);
          }
        }
        paintBody(sprite.body, alpha, x, y, tilt, bodyShear, bodyScaleX, bodyScaleY);
      }

      function drawMotes(seconds) {
        const step = colours.dark ? 0.38 : 0.22;
        withSurfaceState(() => {
          surface.fillStyle = colours.teal;
          surface.textBaseline = 'middle';
          surface.font = MOTE_FONT;
          for (const mote of motes) {
            const travel = (mote.x + seconds * mote.speed * 2.4) % Math.max(1, width);
            const y = mote.y + Math.sin(seconds * 0.7 + mote.phase) * 5;
            surface.globalAlpha = mote.alpha * step * (0.7 + 0.3 * Math.sin(seconds * 1.2 + mote.phase));
            surface.fillText(mote.char, travel, y);
          }
        });
      }

      /** The pointer is a visible eddy, not just an invisible force field. */
      function drawPointerCurrent(seconds) {
        if (!pointer.active) return;
        const energy = clamp(pointer.energy, 0, 1);
        if (energy < 0.02) return;
        const pointerVx = clamp(pointer.vx, -600, 600);
        const pointerVy = clamp(pointer.vy, -600, 600);
        withSurfaceState(() => {
          surface.fillStyle = colours.teal;
          surface.textBaseline = 'middle';
          surface.font = CURRENT_FONT;
          for (let ring = 0; ring < 3; ring += 1) {
            const radius = 26 + ring * 31 + energy * (10 + ring * 6);
            const count = 20 + ring * 5;
            const rotation = seconds * (ring % 2 === 0 ? 0.5 : -0.38) + ring * 0.7;
            for (let index = 0; index < count; index += 1) {
              const angle = (index / count) * TAU + rotation;
              const wobble = 1 + Math.sin(angle * 3 + seconds * 1.8 + ring) * 0.09;
              const x = pointer.x + Math.cos(angle) * radius * wobble - pointerVx * 0.018;
              const y = pointer.y + Math.sin(angle) * radius * wobble * 0.72 - pointerVy * 0.012;
              surface.globalAlpha = (0.18 + energy * 0.52) * (1 - ring * 0.2);
              surface.fillText(index % 4 === 0 ? '+' : index % 3 === 0 ? ':' : index % 2 === 0 ? '.' : "'", x, y);
            }
          }
          const pointerSpeed = Math.hypot(pointerVx, pointerVy);
          if (pointerSpeed > 20) {
            const ux = pointerVx / pointerSpeed;
            const uy = pointerVy / pointerSpeed;
            for (let index = 0; index < 5; index += 1) {
              const distance = 18 + index * 15;
              surface.globalAlpha = energy * (0.38 - index * 0.055);
              surface.fillText(index % 2 === 0 ? ':' : '.', pointer.x - ux * distance, pointer.y - uy * distance);
            }
          }
        });
      }

      function drawShockwaves() {
        if (shockwaves.length === 0) return;
        withSurfaceState(() => {
          surface.fillStyle = colours.teal;
          surface.textBaseline = 'middle';
          surface.font = SHOCK_FONT;
          for (const shock of shockwaves) {
            const life = clamp(shock.age / shock.life, 0, 1);
            const radius = 38 + shock.age * 370;
            const count = 38;
            for (let ring = 0; ring < 2; ring += 1) {
              const r = radius * (1 - ring * 0.17);
              for (let index = 0; index < count; index += 1) {
                const angle = (index / count) * TAU + ring * 0.1;
                surface.globalAlpha = (1 - life) * (ring === 0 ? 0.48 : 0.22);
                surface.fillText(index % 5 === 0 ? ':' : index % 3 === 0 ? '.' : "'", shock.x + Math.cos(angle) * r, shock.y + Math.sin(angle) * r * 0.7);
              }
            }
          }
        });
      }

      function drawBubbles() {
        if (bubbles.length === 0) return;
        withSurfaceState(() => {
          surface.font = BUBBLE_FONT;
          surface.textBaseline = 'middle';
          surface.fillStyle = colours.bubble;
          for (const bubble of bubbles) {
            const age = clamp(bubble.age / bubble.life, 0, 1);
            surface.globalAlpha = (1 - age) * 0.48;
            surface.fillText(bubble.char, bubble.x + Math.sin(age * 6 + bubble.phase) * 4, bubble.y);
          }
        });
      }

      function paint(seconds, alphaBlend) {
        clearCanvas();
        drawMotes(seconds);
        drawPointerCurrent(seconds);
        for (const jelly of orderedSchool) paintJelly(jelly, alphaBlend);
        drawShockwaves();
        drawBubbles();
      }

      function drawStatic() {
        bubbles.length = 0;
        shockwaves.length = 0;
        try {
          paint(simTime, 1);
        } catch {
          // The water is decorative; a single failed static frame stays blank
          // instead of escaping through visibility or reduced-motion handlers.
        }
      }

      function ambientFlow(x, y, seconds, out) {
        const u = x / Math.max(1, width);
        const v = y / Math.max(1, height);
        const a =
          Math.sin(seconds * 0.085 + u * 2.1 + v * 2.7) * 11 +
          Math.sin(seconds * 0.21 + u * 5.3 - v * 1.4 + 1.7) * 6 +
          Math.sin(seconds * 0.043 + 0.6) * 8;
        const b =
          Math.cos(seconds * 0.072 + u * 1.6 - v * 2.2) * 4 +
          Math.cos(seconds * 0.18 + u * 2.8 + v * 3.9 + 0.8) * 2.5;
        out.x = a;
        out.y = b;
        return out;
      }

      function emitWake(jelly) {
        if (bubbles.length > 24) return;
        bubbles.push({
          x: jelly.x - Math.cos(jelly.heading) * 12 + (Math.random() - 0.5) * 26,
          y: jelly.y - Math.sin(jelly.heading) * 12 + (Math.random() - 0.5) * 18,
          age: 0,
          life: 0.7 + Math.random() * 0.7,
          phase: Math.random() * TAU,
          char: Math.random() > 0.48 ? ':' : '.',
          vx: -Math.cos(jelly.heading) * 10 + (Math.random() - 0.5) * 8,
          vy: -Math.sin(jelly.heading) * 10 - 5 - Math.random() * 7,
        });
      }

      function updateBubbles(dt) {
        for (let index = bubbles.length - 1; index >= 0; index -= 1) {
          const bubble = bubbles[index];
          bubble.age += dt;
          bubble.x += bubble.vx * dt;
          bubble.y += bubble.vy * dt;
          bubble.vy -= 5 * dt;
          if (bubble.age > bubble.life) bubbles.splice(index, 1);
        }
      }

      function updateShockwaves(dt) {
        for (let index = shockwaves.length - 1; index >= 0; index -= 1) {
          const shock = shockwaves[index];
          shock.age += dt;
          if (shock.age > shock.life) shockwaves.splice(index, 1);
        }
      }

      function applyShockwaves(jelly, dt) {
        for (const shock of shockwaves) {
          const age = shock.age / shock.life;
          if (age >= 1) continue;
          const dx = jelly.x - shock.x;
          const dy = jelly.y - shock.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 0.001) continue;
          const radius = 38 + shock.age * 370;
          const front = Math.exp(-Math.pow((distance - radius) / 92, 2));
          const blast = Math.exp(-shock.age * 5.5) * Math.exp(-distance / 360);
          const force = (1 - age) * (blast * 540 + front * 220);
          jelly.vx += (dx / distance) * force * dt;
          jelly.vy += (dy / distance) * force * dt;
          jelly.startle = Math.max(jelly.startle, (1 - age) * (0.32 + 0.72 * front + 0.5 * blast));
          jelly.impact = Math.max(jelly.impact, Math.min(1.35, (1 - age) * (0.22 + 0.82 * front + 0.55 * blast)));
        }
      }

      /** A moving eddy with a hard outward hand and a soft tangential swirl. */
      function pointerInfluence(jelly) {
        if (!pointer.active) return null;
        const dx = jelly.x - pointer.x;
        const dy = jelly.y - pointer.y;
        const radius = Math.min(430, width * 0.32);
        const distance = Math.hypot(dx, dy);
        if (distance >= radius || distance < 0.001) return null;
        const weight = Math.pow(1 - distance / radius, 1.45);
        const nx = dx / distance;
        const ny = dy / distance;
        const energy = clamp(pointer.energy, 0, 1);
        const pointerVx = clamp(pointer.vx, -800, 800);
        const pointerVy = clamp(pointer.vy, -800, 800);
        const hand = weight * energy;
        pointerScratch.flowX =
          pointerVx * weight * 0.42 +
          nx * hand * (42 + energy * 66) -
          ny * hand * (18 + energy * 36);
        pointerScratch.flowY =
          pointerVy * weight * 0.42 +
          ny * hand * (34 + energy * 54) +
          nx * hand * (18 + energy * 36);
        pointerScratch.pushX = nx * hand * (80 + energy * 250) + pointerVx * weight * 0.3;
        pointerScratch.pushY = ny * hand * (62 + energy * 190) + pointerVy * weight * 0.3;
        pointerScratch.awayAngle = Math.atan2(ny, nx);
        pointerScratch.weight = weight;
        pointerScratch.energy = energy;
        return pointerScratch;
      }

      function updateJelly(jelly, dt) {
        jelly.prevX = jelly.x;
        jelly.prevY = jelly.y;

        if (simTime >= jelly.nextTarget || Math.hypot(jelly.target.x - jelly.x, jelly.target.y - jelly.y) < 54) {
          chooseSwimTarget(jelly);
        }

        const flow = ambientFlow(jelly.x, jelly.y, simTime, ambientScratch);
        const pointerHit = pointerInfluence(jelly);
        if (pointerHit !== null) {
          flow.x += pointerHit.flowX;
          flow.y += pointerHit.flowY;
          jelly.vx += pointerHit.pushX * dt;
          jelly.vy += pointerHit.pushY * dt;
          const touch = pointerHit.weight * pointerHit.energy;
          jelly.startle = Math.max(jelly.startle, clamp(touch * (0.3 + pointerHit.energy * 0.8), 0, 1.2));
          jelly.impact = Math.max(jelly.impact, clamp(touch * (0.18 + pointerHit.energy * 0.7), 0, 1.1));
        }
        jelly.flowX = flow.x;
        jelly.flowY = flow.y;

        // Water drag pulls the animal toward the local current instead of
        // letting a keyframed velocity push it around like a cursor.
        jelly.vx += (flow.x - jelly.vx) * jelly.drag * dt;
        jelly.vy += (flow.y - jelly.vy) * jelly.drag * dt;
        jelly.vy += jelly.sink * dt;

        let desiredHeading = Math.atan2(jelly.target.y - jelly.y, jelly.target.x - jelly.x);
        if (pointerHit !== null) {
          const steering = clamp(pointerHit.weight * pointerHit.energy * (0.5 + pointerHit.energy * 0.85), 0, 0.94);
          desiredHeading = blendAngles(desiredHeading, pointerHit.awayAngle, steering);
        }
        const edgeX = Math.min(132, width * 0.1);
        const edgeY = Math.min(132, height * 0.14);
        let edgeEscape = 0;
        if (jelly.x < edgeX) edgeEscape = Math.max(edgeEscape, 1 - jelly.x / edgeX);
        if (jelly.x > width - edgeX) edgeEscape = Math.max(edgeEscape, 1 - (width - jelly.x) / edgeX);
        if (jelly.y < edgeY) edgeEscape = Math.max(edgeEscape, 1 - jelly.y / edgeY);
        if (jelly.y > height - edgeY) edgeEscape = Math.max(edgeEscape, 1 - (height - jelly.y) / edgeY);
        if (edgeEscape > 0) {
          const centerAngle = Math.atan2(height * 0.5 - jelly.y, width * 0.5 - jelly.x);
          desiredHeading = blendAngles(desiredHeading, centerAngle, edgeEscape * 0.86);
        }

        const headingDelta = wrapAngle(desiredHeading - jelly.heading);
        const turnLimit = jelly.turnRate * (1 + jelly.startle * 1.4);
        const turnTarget = clamp(headingDelta * 1.9, -turnLimit, turnLimit);
        jelly.turnVelocity += (turnTarget - jelly.turnVelocity) * Math.min(1, dt * 4.8);
        jelly.heading = wrapAngle(jelly.heading + jelly.turnVelocity * dt);

        const tempo =
          0.9 +
          0.17 * Math.sin(simTime * 0.067 + jelly.seed * 1.1) +
          0.07 * Math.sin(simTime * 0.203 + jelly.phase * 0.8) +
          jelly.startle * 0.55;
        const previousPhase = jelly.pulsePhase;
        jelly.pulsePhase += dt / Math.max(1.4, jelly.swimPeriod / Math.max(0.52, tempo));
        if (jelly.pulsePhase >= 1) jelly.pulsePhase -= 1;
        if (previousPhase < 0.02 && jelly.pulsePhase >= 0.02) emitWake(jelly);

        const contraction = pulseEnvelope(jelly.pulsePhase);
        jelly.contraction = contraction;
        const vigor =
          jelly.beatVigor *
          (0.78 + 0.22 * Math.sin(simTime * 0.083 + jelly.seed * 2.1)) *
          (1 + jelly.startle * 0.9);
        const alignment = Math.max(0, Math.cos(wrapAngle(desiredHeading - jelly.heading)));
        const swimAuthority = 0.08 + 0.92 * smoothstep(0.38, 0.94, alignment);
        const thrust = contraction * contraction * 205 * jelly.swimPower * vigor * swimAuthority;
        jelly.vx += Math.cos(jelly.heading) * thrust * dt;
        jelly.vy += Math.sin(jelly.heading) * thrust * dt;

        applyShockwaves(jelly, dt);

        const marginX = Math.min(92, width * 0.075);
        const marginY = Math.min(96, height * 0.105);
        if (jelly.x < marginX) jelly.vx += (marginX - jelly.x) * 1.05 * dt;
        if (jelly.x > width - marginX) jelly.vx -= (jelly.x - (width - marginX)) * 1.05 * dt;
        if (jelly.y < marginY) jelly.vy += (marginY - jelly.y) * 0.82 * dt;
        if (jelly.y > height - marginY) jelly.vy -= (jelly.y - (height - marginY)) * 0.82 * dt;

        jelly.vx = clamp(jelly.vx, -138, 138);
        jelly.vy = clamp(jelly.vy, -122, 122);
        jelly.x += jelly.vx * dt;
        jelly.y += jelly.vy * dt;

        if (jelly.x < -60) {
          jelly.x = -60;
          jelly.vx = Math.abs(jelly.vx) * 0.35;
        } else if (jelly.x > width + 60) {
          jelly.x = width + 60;
          jelly.vx = -Math.abs(jelly.vx) * 0.35;
        }
        if (jelly.y < -80) {
          jelly.y = -80;
          jelly.vy = Math.abs(jelly.vy) * 0.3;
        } else if (jelly.y > height + 70) {
          jelly.y = height + 70;
          jelly.vy = -Math.abs(jelly.vy) * 0.3;
        }

        const relativeX = jelly.vx - (jelly.flowX ?? 0);
        const impactSwing = jelly.impact * Math.sin(simTime * 13.5 + jelly.phase) * 34;
        const idleSway = Math.sin(simTime * 1.05 + jelly.phase * 1.8) * 7 + Math.sin(simTime * 0.41 + jelly.seed) * 4;
        const skirtTarget = clamp(-relativeX * 0.95 + impactSwing + idleSway, -78, 78);
        jelly.skirtBendVelocity += (skirtTarget - jelly.skirtBend) * 12 * dt;
        jelly.skirtBendVelocity *= Math.exp(-3.2 * dt);
        jelly.skirtBend = clamp(jelly.skirtBend + jelly.skirtBendVelocity * dt, -82, 82);

        const leanTarget = clamp(
          jelly.turnVelocity * 0.06 +
            Math.sin(simTime * 0.37 + jelly.phase) * 0.018 +
            jelly.impact * Math.sin(simTime * 12 + jelly.phase) * 0.06,
          -0.12,
          0.12,
        );
        jelly.leanVelocity += (leanTarget - jelly.lean) * 8.6 * dt;
        jelly.leanVelocity *= Math.exp(-5.4 * dt);
        jelly.lean = clamp(jelly.lean + jelly.leanVelocity * dt, -0.16, 0.16);
        jelly.impact = Math.max(0, jelly.impact * Math.exp(-1.9 * dt));
        jelly.startle = Math.max(0, jelly.startle - dt * 0.46);
      }

      /** Resolve overlapping bells with a positional correction and a damped impulse. */
      function collideSchool() {
        for (let left = 0; left < school.length; left += 1) {
          for (let right = left + 1; right < school.length; right += 1) {
            const one = school[left];
            const two = school[right];
            const dx = two.x - one.x;
            const dy = two.y - one.y;
            const distance = Math.hypot(dx, dy);
            const minimum = one.collisionRadius + two.collisionRadius;
            if (distance >= minimum) continue;
            let nx = 0;
            let ny = 0;
            let overlap = minimum;
            // Exactly coincident bells have no normal; give the pair a stable
            // one instead of dividing by zero and leaving them stacked forever.
            if (distance < 0.001) {
              const angle = (left + 1) * 2.399963 + right * 1.618034;
              nx = Math.cos(angle);
              ny = Math.sin(angle);
            } else {
              nx = dx / distance;
              ny = dy / distance;
              overlap = minimum - distance;
            }
            const invOne = 1 / one.mass;
            const invTwo = 1 / two.mass;
            const invTotal = invOne + invTwo;
            one.x -= nx * overlap * (invOne / invTotal);
            one.y -= ny * overlap * (invOne / invTotal);
            two.x += nx * overlap * (invTwo / invTotal);
            two.y += ny * overlap * (invTwo / invTotal);

            const relativeNormal = (two.vx - one.vx) * nx + (two.vy - one.vy) * ny;
            if (relativeNormal >= -3) continue;
            const impulse = (-(1 + 0.34) * relativeNormal) / invTotal;
            one.vx -= nx * impulse * invOne;
            one.vy -= ny * impulse * invOne;
            two.vx += nx * impulse * invTwo;
            two.vy += ny * impulse * invTwo;

            const hit = Math.min(0.95, 0.16 + Math.abs(relativeNormal) * 0.022);
            one.impact = Math.max(one.impact, hit);
            two.impact = Math.max(two.impact, hit);
            one.startle = Math.max(one.startle, hit * 0.7);
            two.startle = Math.max(two.startle, hit * 0.7);
            one.leanVelocity -= nx * hit * 0.05;
            two.leanVelocity += nx * hit * 0.05;
            if (Math.abs(relativeNormal) > 10) {
              collisionCount += 1;
              collisionDirty = true;
              const midX = (one.x + two.x) * 0.5;
              const midY = (one.y + two.y) * 0.5;
              for (let index = 0; index < 2; index += 1) {
                addBubble({
                  x: midX + (Math.random() - 0.5) * 22,
                  y: midY + (Math.random() - 0.5) * 16,
                  life: 0.6 + Math.random() * 0.4,
                  phase: Math.random() * TAU,
                  char: index === 0 ? ':' : '.',
                  vx: (Math.random() - 0.5) * 18,
                  vy: -5 - Math.random() * 9,
                });
              }
            }
          }
        }
      }

      function updateSchool(dt) {
        simTime += dt;
        pointer.vx *= Math.exp(-2.6 * dt);
        pointer.vy *= Math.exp(-2.6 * dt);
        if (pointer.active && pointer.energy < 0.02 && Math.hypot(pointer.vx, pointer.vy) < 8) pointer.active = false;
        const pointerSpeed = Math.hypot(pointer.vx, pointer.vy);
        const targetEnergy = pointer.active ? Math.min(1, pointerSpeed / 430) : 0;
        pointer.energy += (targetEnergy - pointer.energy) * Math.min(1, dt * 6.5);
        for (const jelly of school) updateJelly(jelly, dt);
        collideSchool();
        if (collisionDirty) {
          canvas.dataset.collisions = String(collisionCount);
          collisionDirty = false;
        }
        updateShockwaves(dt);
        updateBubbles(dt);
        syncPositions();
      }

      function step(time) {
        frame = 0;
        if (!running || disposed || dom.hidden) return;
        // The boot overlay is opaque and full-screen; repainting six sprites
        // underneath it cannot be seen. Keep the loop parked (one cheap timer
        // per display tick) until the boot controller removes the marker.
        if (dom.body?.classList?.contains('dsh-jelly-boot-playing') === true) {
          last = 0;
          frame = win.requestAnimationFrame(step);
          return;
        }
        try {
          const dprNow = win.devicePixelRatio || 1;
          if (dprNow !== observedDpr && time >= dprRetryAt) {
            // A failed backing-store rebuild leaves observedDpr untouched so a
            // later frame can retry, but throttle that retry instead of
            // rebuilding on every animation frame.
            dprRetryAt = time + 1000;
            scheduleResize();
          }
          if (reduced?.matches) {
            drawStatic();
            return;
          }
          if (last === 0) {
            last = time;
            return;
          }
          const elapsed = Math.min(0.06, Math.max(0, (time - last) / 1000));
          last = time;
          accumulator = Math.min(accumulator + elapsed, SIM_STEP * 8);
          let steps = 0;
          while (accumulator >= SIM_STEP && steps < 8) {
            updateSchool(SIM_STEP);
            accumulator -= SIM_STEP;
            steps += 1;
          }
          if (steps === 8) accumulator = 0;
          paint(simTime, accumulator / SIM_STEP);
        } catch {
          // Keep the animation loop alive across one bad frame (for example a
          // lost context); a later frame can repaint the shared tank.
        } finally {
          if (!disposed && running && !dom.hidden && !reduced?.matches) {
            frame = win.requestAnimationFrame(step);
          }
        }
      }

      function start() {
        if (disposed || frame !== 0 || !running || reduced?.matches || school.length === 0) return;
        last = 0;
        accumulator = 0;
        frame = win.requestAnimationFrame(step);
      }

      function stop() {
        if (frame !== 0) win.cancelAnimationFrame(frame);
        frame = 0;
      }

      function addBubble(bubble) {
        bubbles.push({ ...bubble, age: 0 });
        if (bubbles.length > 32) bubbles.splice(0, bubbles.length - 32);
      }

      function onPointerMove(event) {
        if (disposed || reduced?.matches) return;
        const x = event.clientX - boxLeft;
        const y = event.clientY - boxTop;
        if (x < -40 || y < -40 || x > width + 40 || y > height + 40) {
          pointer.active = false;
          pointer.vx = 0;
          pointer.vy = 0;
          resetPointerHistory();
          return;
        }
        pointer.active = true;
        const now = event.timeStamp || performance.now();
        // Pointer events can arrive far faster than the display can show them.
        // Keep the movement responsive but skip samples that collapse into one frame.
        if (pointer.sampleAt > 0 && now - pointer.sampleAt < 8) return;
        pointer.sampleAt = now;
        // Seed the wake emitter's anchor on the first accepted sample. Without
        // this, `lastAt` stays 0 forever and the bubble-trail branch below is
        // unreachable.
        if (pointer.lastAt === 0) {
          pointer.lastAt = now;
          pointer.lastX = x;
          pointer.lastY = y;
        }
        if (pointer.moveAt > 0) {
          const delta = Math.max(0.012, (now - pointer.moveAt) / 1000);
          const nextVx = (x - pointer.moveX) / delta;
          const nextVy = (y - pointer.moveY) / delta;
          pointer.vx += (nextVx - pointer.vx) * 0.32;
          pointer.vy += (nextVy - pointer.vy) * 0.32;
        }
        pointer.moveAt = now;
        pointer.moveX = x;
        pointer.moveY = y;
        if (now - pointer.lastAt > 55) {
          const travel = Math.hypot(x - pointer.lastX, y - pointer.lastY);
          if (travel > 3) {
            addBubble({
              x: x + (Math.random() - 0.5) * 18,
              y: y + (Math.random() - 0.5) * 10,
              life: 1.1 + Math.random() * 0.7,
              phase: Math.random() * TAU,
              char: Math.random() > 0.55 ? ':' : 'o',
              vx: (Math.random() - 0.5) * 9,
              vy: -13 - Math.random() * 11,
            });
          }
          pointer.lastAt = now;
          pointer.lastX = x;
          pointer.lastY = y;
        }
        pointer.x = x;
        pointer.y = y;
      }

      function onPointerLeave() {
        if (disposed) return;
        pointer.active = false;
        pointer.vx = 0;
        pointer.vy = 0;
        pointer.energy = 0;
        resetPointerHistory();
      }

      /** A click in open water sends a strong pressure ring through the school. */
      function onPointerDown(event) {
        if (disposed || event.button !== 0 || reduced?.matches) return;
        if (event.target instanceof Element && event.target.closest('button, a, input, textarea, select, [role="button"], [contenteditable="true"]') !== null) return;
        const x = event.clientX - boxLeft;
        const y = event.clientY - boxTop;
        if (x < 0 || y < 0 || x > width || y > height) return;
        pointer.active = true;
        pointer.x = x;
        pointer.y = y;
        pointer.energy = 1;
        shockwaves.push({ x, y, age: 0, life: 1.4 });
        if (shockwaves.length > 4) shockwaves.shift();
        for (let index = 0; index < 22; index += 1) {
          const angle = (index / 22) * TAU;
          const speed = 26 + (index % 4) * 10;
          addBubble({
            x: x + Math.cos(angle) * (8 + (index % 4) * 7),
            y: y + Math.sin(angle) * (4 + (index % 3) * 7),
            life: 1.0 + (index % 5) * 0.18,
            phase: angle,
            char: index % 4 === 0 ? 'o' : index % 3 === 0 ? ':' : '.',
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed * 0.7 - 10,
          });
        }
      }

      function onVisibility() {
        if (disposed) return;
        running = !dom.hidden;
        if (!running) {
          pointer.active = false;
          pointer.vx = 0;
          pointer.vy = 0;
          pointer.energy = 0;
          resetPointerHistory();
          stop();
          return;
        }
        // A hidden page can miss a viewport or DPR change; re-measure before
        // deciding whether to run the loop or paint the reduced-motion frame.
        scheduleResize();
        if (reduced?.matches) drawStatic();
        else start();
      }

      function onMotionChange() {
        if (disposed) return;
        if (reduced?.matches) {
          pointer.active = false;
          pointer.vx = 0;
          pointer.vy = 0;
          pointer.energy = 0;
          resetPointerHistory();
          stop();
          if (!dom.hidden) drawStatic();
        } else {
          start();
        }
      }

      /** Coalesce the attribute records a theme switch produces into one rebuild. */
      function refreshTheme() {
        themeQueued = false;
        if (disposed) return;
        const nextColours = readColours();
        // Theme observers also fire for redundant attribute writes; skip the
        // 42-sprite rebuild when the resolved palette did not actually change.
        const changed = Object.keys(nextColours).some((key) => nextColours[key] !== colours[key]);
        const previousColours = colours;
        colours = nextColours;
        if (changed && char > 0) {
          try {
            rebuildSprites();
          } catch (error) {
            // Keep the previous palette and sprite set paired so a later theme
            // change or resize can retry instead of painting new colours over
            // sprites baked for the old face.
            colours = previousColours;
            throw error;
          }
        }
        if (reduced?.matches && !dom.hidden) drawStatic();
      }

      function scheduleThemeRefresh() {
        if (themeQueued || disposed) return;
        themeQueued = true;
        // Keep the previous sprite set if a theme rebuild fails; the next
        // theme change (or the reduced-motion frame) will try again.
        Promise.resolve().then(refreshTheme).catch(() => {});
      }

      let resizeObserver = null;
      let themeObserver = null;
      let dprQuery = null;

      // Browser zoom and moving the window between monitors change
      // devicePixelRatio without a window resize. Watch the matching resolution
      // query so the backing store is rebuilt at the new density.
      function onDprChange() {
        if (disposed) return;
        scheduleResize();
        watchDpr();
      }
      function watchDpr() {
        if (disposed) return;
        dprQuery?.removeEventListener?.('change', onDprChange);
        dprQuery = win.matchMedia?.(`(resolution: ${win.devicePixelRatio || 1}dppx)`) ?? null;
        dprQuery?.addEventListener?.('change', onDprChange);
      }

      const cleanup = () => {
        if (disposed) return;
        disposed = true;
        running = false;
        stop();
        if (resizeFrame !== 0) {
          win.cancelAnimationFrame(resizeFrame);
          resizeFrame = 0;
        }
        resizeQueued = false;
        resizeObserver?.disconnect();
        themeObserver?.disconnect();
        win.removeEventListener('pointermove', onPointerMove);
        win.removeEventListener('pointerleave', onPointerLeave);
        win.removeEventListener('resize', scheduleResize);
        win.removeEventListener('scroll', scheduleResize, true);
        dom.removeEventListener('pointerdown', onPointerDown, true);
        dom.removeEventListener('visibilitychange', onVisibility);
        reduced?.removeEventListener?.('change', onMotionChange);
        dprQuery?.removeEventListener?.('change', onDprChange);
        for (const set of spriteSets) releaseSpriteSet(set);
        spriteSets = [];
        canvas.remove();
      };

      try {
        if (typeof ResizeObserver === 'function') {
          resizeObserver = new ResizeObserver(scheduleResize);
          resizeObserver.observe(wrap);
        }
        const themeRoot = dom.documentElement ?? dom.body;
        if (typeof MutationObserver === 'function' && themeRoot !== null && themeRoot !== undefined) {
          themeObserver = new MutationObserver(scheduleThemeRefresh);
          themeObserver.observe(themeRoot, { attributes: true, attributeFilter: ['data-ds-dark-theme'], subtree: true });
        }

        watchDpr();
        win.addEventListener('pointermove', onPointerMove, { passive: true });
        win.addEventListener('pointerleave', onPointerLeave);
        win.addEventListener('resize', scheduleResize);
        // A scrolled shell moves the tank without resizing it; keep the
        // pointer-to-canvas origin current so eddy/clicks stay aligned.
        win.addEventListener('scroll', scheduleResize, true);
        dom.addEventListener('pointerdown', onPointerDown, true);
        dom.addEventListener('visibilitychange', onVisibility);
        reduced?.addEventListener?.('change', onMotionChange);

        // First layout and sprite rasterisation are deliberately deferred to
        // the next animation frame: mounting the skin must not block the
        // shell's first paint with ~40 sprite canvases. The callback starts the
        // loop once the school exists.
        scheduleResize();
        if (school.length > 0 && !reduced?.matches) start();
      } catch (error) {
        // If setup fails after listeners or observers were installed, do not
        // leave a half-mounted tank and its window listeners behind.
        cleanup();
        throw error;
      }

      return cleanup;
    }

    // ── the toolbox: skills, prompts, notes and todos ──────────────────────
    //
    // The toolbox is local-first on purpose. Prompts and notes are the user's
    // own working material; they live in this browser and never leave it. Skill
    // preferences are local presentation only; the skill bodies stay in their
    // providers.

    const TOOLBOX_KEY = 'dsh-appearance-boot:toolbox';
    const TOOLBOX_EVENT = 'dsh-appearance-boot:toolbox-change';
    const TOOLBOX_VERSION = 1;
    const TOOLBOX_MAX_ITEMS = 100;
    const TOOLBOX_MAX_SKILLS = 200;
    const TOOLBOX_MAX_NAME = 80;
    const TOOLBOX_MAX_TEXT = 20000;
    /** Allowed repeat units for a to-do reminder. */
    const TODO_REPEAT_UNITS = ['day', 'week', 'month'];
    /** The ECMAScript Date range, used to reject corrupt stored stamps. */
    const TODO_MAX_STAMP = 8.64e15;
    /** All three composer dropdowns share the prompt menu's width. */
    const COMPOSER_MENU_WIDTH = 304;
    /** Shared empty list for menus that are closed and render no rows. */
    const EMPTY_TOOLBOX_ITEMS = [];

    let memoryToolbox = null;
    /** Raw localStorage text matching memoryToolbox, to avoid re-parsing it. */
    let toolboxRawCache = null;

    /** One short random id, stable enough for local records. */
    function toolboxId(prefix) {
      try {
        if (globalThis.crypto?.randomUUID) return `${prefix}-${globalThis.crypto.randomUUID()}`;
      } catch {
        /* fall through to the time-based id */
      }
      return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    }

    function normalizeToolboxItems(source, prefix, enrich) {
      if (!Array.isArray(source)) return [];
      const seen = new Set();
      const items = [];
      for (const value of source) {
        if (value === null || typeof value !== 'object') continue;
        let id = typeof value.id === 'string' && value.id.length > 0 ? value.id.slice(0, 120) : toolboxId(prefix);
        if (seen.has(id)) id = toolboxId(prefix);
        seen.add(id);
        const name = typeof value.name === 'string' ? value.name.slice(0, TOOLBOX_MAX_NAME) : '';
        const text = typeof value.text === 'string' ? value.text.slice(0, TOOLBOX_MAX_TEXT) : '';
        const createdAt = Number.isFinite(value.createdAt) ? value.createdAt : Date.now();
        const updatedAt = Number.isFinite(value.updatedAt) ? value.updatedAt : createdAt;
        const item = { id, name, text, pinned: value.pinned === true, createdAt, updatedAt };
        if (typeof enrich === 'function') enrich(item, value);
        items.push(item);
        if (items.length >= TOOLBOX_MAX_ITEMS) break;
      }
      return items;
    }

    /**
     * A todo is the note shape plus the facts the reminder dock needs: whether
     * the task is finished and the exact minute it should surface in the
     * sidebar. `remindAt` is an epoch millisecond stamp, never a wall-clock
     * string, so the reminder keeps its meaning across time zones and reloads.
     * `repeatAnchor` keeps the original date of a repeating series: advancing
     * `remindAt` to a clamped month-end must not change later occurrences.
     */
    function normalizeTodoItems(source) {
      return normalizeToolboxItems(source, 'todo', (item, value) => {
        item.done = value.done === true;
        item.remindAt = todoStampValue(value.remindAt);
        item.remindedAt = todoStampValue(value.remindedAt);
        const every = Number.isFinite(value.repeatEvery) ? Math.max(0, Math.min(99, Math.trunc(value.repeatEvery))) : 0;
        item.repeatEvery = every;
        item.repeatUnit = every > 0 && TODO_REPEAT_UNITS.includes(value.repeatUnit) ? value.repeatUnit : 'day';
        // Legacy documents predate repeatAnchor. Their current reminder is the
        // only available anchor; normalize it into the new optional field.
        item.repeatAnchor = every > 0 ? (todoStampValue(value.repeatAnchor) || item.remindAt) : 0;
      });
    }

    /**
     * Skill preferences are keyed by the immutable skill name, not by a local
     * random id: the same skill can be renamed, pinned and reordered without
     * ever losing its association with the live catalog entry.
     */
    function normalizeSkillPrefs(source) {
      if (!Array.isArray(source)) return [];
      const seen = new Set();
      const items = [];
      for (const value of source) {
        if (value === null || typeof value !== 'object') continue;
        const name = typeof value.name === 'string' ? value.name.trim().slice(0, 120) : '';
        if (name.length === 0 || seen.has(name)) continue;
        seen.add(name);
        const alias = typeof value.alias === 'string' ? value.alias.slice(0, TOOLBOX_MAX_NAME) : '';
        const createdAt = Number.isFinite(value.createdAt) ? value.createdAt : Date.now();
        const updatedAt = Number.isFinite(value.updatedAt) ? value.updatedAt : createdAt;
        items.push({ name, alias, pinned: value.pinned === true, createdAt, updatedAt });
        if (items.length >= TOOLBOX_MAX_SKILLS) break;
      }
      return items;
    }

    /** Read a stored document into the exact shape the UI renders. */
    function normalizeToolbox(value) {
      const source = value !== null && typeof value === 'object' ? value : {};
      return {
        version: TOOLBOX_VERSION,
        prompts: normalizeToolboxItems(source.prompts, 'prompt'),
        notes: normalizeToolboxItems(source.notes, 'note'),
        todos: normalizeTodoItems(source.todos),
        skills: normalizeSkillPrefs(source.skills),
      };
    }

    /** Read the toolbox; storage failure keeps the last in-memory copy. */
    let toolboxStorageBlocked = false;
    function readToolbox() {
      if (!toolboxStorageBlocked) {
        try {
          const storage = globalThis.localStorage;
          if (storage === null || storage === undefined) {
            /* Absent storage is a read miss, not a failed write: retry next read. */
          } else {
            const raw = storage.getItem(TOOLBOX_KEY);
            if (raw === toolboxRawCache && memoryToolbox !== null) return memoryToolbox;
            let value = null;
            let corrupt = false;
            if (raw !== null) {
              try {
                value = JSON.parse(raw);
              } catch {
                // A corrupt local document must not disable the library for
                // the rest of the session. Keep the last good in-memory copy
                // when there is one; the next write replaces the bad record.
                corrupt = true;
              }
            }
            if (corrupt && memoryToolbox !== null) {
              toolboxRawCache = raw;
              toolboxStorageBlocked = false;
              return memoryToolbox;
            }
            const next = normalizeToolbox(value);
            // Keep the normalised copy as the last good snapshot: a browser
            // that loses site storage mid-session must not blank the library.
            memoryToolbox = next;
            toolboxRawCache = raw;
            toolboxStorageBlocked = false;
            return next;
          }
        } catch {
          // A failed read is not proof that storage is unavailable: it may be
          // a one-off failure. Do not latch it — the next read can recover the
          // original document. Only a failed write switches to the memory copy.
        }
      }
      if (memoryToolbox === null) memoryToolbox = normalizeToolbox(null);
      return memoryToolbox;
    }

    /** Persist one toolbox document and wake every subscriber. */
    function writeToolbox(value) {
      const next = normalizeToolbox(value);
      const serialized = JSON.stringify(next);
      memoryToolbox = next;
      toolboxRawCache = serialized;
      try {
        const storage = globalThis.localStorage;
        if (storage === null || storage === undefined) {
          toolboxStorageBlocked = true;
        } else {
          storage.setItem(TOOLBOX_KEY, serialized);
          toolboxStorageBlocked = false;
        }
      } catch {
        toolboxStorageBlocked = true;
      }
      let notified = false;
      try {
        if (typeof Event === 'function' && typeof globalThis.dispatchEvent === 'function') {
          globalThis.dispatchEvent(new Event(TOOLBOX_EVENT));
          notified = true;
        }
      } catch {
        /* fall through to the direct listener loop */
      }
      if (!notified) {
        for (const listener of toolboxListeners) {
          try {
            listener();
          } catch {
            /* one broken subscriber must not stop the others */
          }
        }
      }
      return next;
    }

    const toolboxListeners = new Set();

    function useToolbox() {
      const [state, setState] = useState(readToolbox);
      useEffect(() => {
        const update = () => setState(readToolbox());
        toolboxListeners.add(update);
        const onStorage = (event) => {
          if (event.key === null || event.key === TOOLBOX_KEY) {
            // Another tab wrote this key, so storage is reachable again; a
            // failed write in this tab must not keep serving a stale memory copy.
            toolboxStorageBlocked = false;
            update();
          }
        };
        globalThis.addEventListener?.('storage', onStorage);
        globalThis.addEventListener?.(TOOLBOX_EVENT, update);
        // Catch a write that landed between the first render and this effect.
        update();
        return () => {
          toolboxListeners.delete(update);
          globalThis.removeEventListener?.('storage', onStorage);
          globalThis.removeEventListener?.(TOOLBOX_EVENT, update);
        };
      }, []);
      return state;
    }

    /** Change one collection against the live document, never a render copy. */
    function mutateToolbox(kind, change) {
      const current = readToolbox();
      return writeToolbox({ ...current, [kind]: change(current[kind]) });
    }

    /** Pinned entries first; each group keeps the author's order. */
    function orderedToolboxItems(items) {
      return items
        .map((item, index) => ({ item, index }))
        .sort((left, right) => Number(right.item.pinned) - Number(left.item.pinned) || left.index - right.index)
        .map((entry) => entry.item);
    }

    /** Put a newly created entry at the top of its own group. */
    function addNewToolboxItem(items, item) {
      const at = items.findIndex((entry) => !entry.pinned);
      const next = items.slice();
      next.splice(at < 0 ? next.length : at, 0, item);
      return next;
    }

    /** Pin/unpin and put the entry at the start of its new group. */
    function toggleToolboxPin(items, id) {
      const item = items.find((entry) => entry.id === id);
      if (item === undefined) return items;
      const next = items.filter((entry) => entry.id !== id);
      const pinned = !item.pinned;
      const at = pinned ? 0 : next.findIndex((entry) => !entry.pinned);
      next.splice(at < 0 ? next.length : at, 0, { ...item, pinned, updatedAt: Date.now() });
      return next;
    }

    function moveToolboxItem(items, fromId, toId) {
      const from = items.findIndex((entry) => entry.id === fromId);
      const to = items.findIndex((entry) => entry.id === toId);
      if (from < 0 || to < 0 || from === to) return items;
      const next = items.slice();
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    }

    /** Move one background item past its nearest neighbour in the same group. */
    function nudgeToolboxItem(items, id, direction) {
      const ordered = orderedToolboxItems(items);
      const item = ordered.find((entry) => entry.id === id);
      if (item === undefined) return items;
      const group = ordered.filter((entry) => entry.pinned === item.pinned);
      const at = group.findIndex((entry) => entry.id === id);
      const target = group[at + direction];
      return target === undefined ? items : moveToolboxItem(ordered, id, target.id);
    }

    /** Duplicate one entry after itself; the copy inherits the group. */
    function duplicateToolboxItem(items, id, suffix) {
      const at = items.findIndex((entry) => entry.id === id);
      if (at < 0) return items;
      const item = items[at];
      // Todo records always carry `done`; stored legacy todos may have an id
      // that does not start with `todo-`, so do not sniff the id for the kind.
      const isTodo = Object.prototype.hasOwnProperty.call(item, 'done');
      const prefix = isTodo ? 'todo' : item.id.startsWith('note') ? 'note' : 'prompt';
      const baseName = item.name.trim();
      const copy = {
        ...item,
        id: toolboxId(prefix),
        name: `${baseName} ${suffix}`.trim().slice(0, TOOLBOX_MAX_NAME),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      if (isTodo) {
        copy.done = false;
        copy.remindedAt = 0;
      }
      const next = items.slice();
      next.splice(at + 1, 0, copy);
      return next;
    }

    /** Two-digit clock field. */
    function todoPad(value) {
      return String(value).padStart(2, '0');
    }

    /** Local midnight of one timestamp, used for day comparisons. */
    function todoDayStart(value) {
      const date = new Date(value);
      date.setHours(0, 0, 0, 0);
      return date.getTime();
    }

    /** Shift one timestamp by whole calendar days, preserving local clock time. */
    function todoAddDays(value, days) {
      const date = new Date(value);
      date.setDate(date.getDate() + days);
      return date.getTime();
    }

    /** Local midnight `days` calendar days away from one timestamp. */
    function todoDayStartOffset(value, days) {
      const date = new Date(value);
      date.setDate(date.getDate() + days);
      date.setHours(0, 0, 0, 0);
      return date.getTime();
    }

    /** `YYYY-MM-DD` in local time, the value `<input type="date">` expects. */
    function todoDayValue(value) {
      const date = new Date(value);
      return `${date.getFullYear()}-${todoPad(date.getMonth() + 1)}-${todoPad(date.getDate())}`;
    }

    /** Join a local day key and `HH:MM` into an epoch stamp. */
    function todoStamp(dayKey, hours, minutes) {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/u.exec(typeof dayKey === 'string' ? dayKey : '');
      const date = new Date();
      if (match === null) {
        date.setHours(hours, minutes, 0, 0);
      } else {
        date.setFullYear(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
        date.setHours(hours, minutes, 0, 0);
      }
      return date.getTime();
    }

    /** Break a stamp into the three parts the reminder editor edits. */
    function todoReminderParts(value) {
      const date = new Date(value);
      return {
        day: todoDayValue(value),
        hours: date.getHours(),
        minutes: date.getMinutes(),
      };
    }

    /**
     * "今天 14:30", "明天 09:00" or a localized calendar date; a past stamp
     * gets the overdue prefix so the row says what the state actually is.
     */
    function todoReminderLabel(value, t, now = Date.now()) {
      if (!Number.isFinite(value) || value <= 0 || value > TODO_MAX_STAMP) return '';
      const target = new Date(value);
      const today = todoDayStart(now);
      const tomorrow = todoDayStartOffset(now, 1);
      const day = todoDayStart(value);
      const time = `${todoPad(target.getHours())}:${todoPad(target.getMinutes())}`;
      let label;
      if (day === today) label = `${t('todoToday')} ${time}`;
      else if (day === tomorrow) label = `${t('todoTomorrow')} ${time}`;
      else {
        const sameYear = target.getFullYear() === new Date(now).getFullYear();
        const date = fillText(t(sameYear ? 'todoMonthDay' : 'todoMonthDayYear'), {
          year: target.getFullYear(),
          month: target.getMonth() + 1,
          day: target.getDate(),
        });
        label = `${date} ${time}`;
      }
      return value <= now ? `${t('todoOverdue')} · ${label}` : label;
    }

    /** Next quarter hour, used when the user first switches a reminder on. */
    function todoDefaultReminder(now = Date.now()) {
      const date = new Date(now + 45 * 60 * 1000);
      date.setSeconds(0, 0);
      date.setMinutes(Math.ceil(date.getMinutes() / 5) * 5);
      return date.getTime();
    }

    function todoStampValue(value) {
      return Number.isFinite(value) && value > 0 && value <= TODO_MAX_STAMP ? Math.round(value) : 0;
    }

    /** "每 3 天 / 每 2 周 / 每 1 月", or an empty string when one-shot. */
    function todoRepeatLabel(item, t) {
      if (!Number.isFinite(item.repeatEvery) || item.repeatEvery <= 0) return '';
      const key = item.repeatUnit === 'week' ? 'todoRepeatShortWeek' : item.repeatUnit === 'month' ? 'todoRepeatShortMonth' : 'todoRepeatShortDay';
      return fillText(t(key), { count: item.repeatEvery });
    }

    /** Add calendar months without letting a 31st spill into the next month. */
    function todoAddMonths(stamp, count) {
      const date = new Date(stamp);
      const day = date.getDate();
      date.setDate(1);
      date.setMonth(date.getMonth() + count);
      const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
      date.setDate(Math.min(day, daysInMonth));
      return date.getTime();
    }

    /** The original date a recurring chain is anchored to. */
    function todoRepeatAnchor(item) {
      return todoStampValue(item.repeatAnchor) || todoStampValue(item.remindAt);
    }

    /** One occurrence counted from the original anchor, never from a clamped month. */
    function todoRepeatOccurrence(anchor, every, unit, step) {
      if (unit === 'week') return todoAddDays(anchor, every * 7 * step);
      if (unit === 'month') return todoAddMonths(anchor, every * step);
      return todoAddDays(anchor, every * step);
    }

    /** First occurrence strictly after `after`, jumping near it instead of 500 hops. */
    function todoNextOccurrence(anchor, every, unit, after) {
      let step = 1;
      if (unit === 'month') {
        const start = new Date(anchor);
        const at = new Date(after);
        const months = (at.getFullYear() - start.getFullYear()) * 12 + at.getMonth() - start.getMonth();
        step = Math.max(1, Math.floor(months / every));
      } else {
        const span = every * (unit === 'week' ? 7 : 1) * 86400000;
        step = Math.max(1, Math.floor((after - anchor) / span));
      }
      let next = todoRepeatOccurrence(anchor, every, unit, step);
      // The calendar estimate can be off by one around DST or an exact boundary.
      while (Number.isFinite(next) && next <= after) {
        step += 1;
        next = todoRepeatOccurrence(anchor, every, unit, step);
      }
      while (step > 1) {
        const previous = todoRepeatOccurrence(anchor, every, unit, step - 1);
        if (!(previous > after)) break;
        step -= 1;
        next = previous;
      }
      return next;
    }

    /** Keep the original anchor unless the user gave the series a new reminder. */
    function todoRepeatAnchorForSave(previous, next) {
      const every = Number.isFinite(next.repeatEvery) && next.repeatEvery > 0 ? Math.trunc(next.repeatEvery) : 0;
      const remindAt = todoStampValue(next.remindAt);
      if (every === 0 || remindAt === 0) return 0;
      const oldEvery = previous !== null && previous !== undefined && Number.isFinite(previous.repeatEvery)
        ? previous.repeatEvery
        : 0;
      const nextUnit = next.repeatUnit === 'week' || next.repeatUnit === 'month' ? next.repeatUnit : 'day';
      const oldUnit = previous?.repeatUnit === 'week' || previous?.repeatUnit === 'month' ? previous.repeatUnit : 'day';
      if (oldEvery > 0 && Math.trunc(oldEvery) === every && oldUnit === nextUnit) {
        const oldAnchor = todoRepeatAnchor(previous);
        const oldRemindAt = todoStampValue(previous.remindAt);
        if (oldAnchor > 0 && oldRemindAt === remindAt) return oldAnchor;
        // Moving only the clock time on the same calendar day keeps the series
        // anchored to its original day (Jan 31 -> Feb 28 -> Mar 31), instead of
        // making the clamped February date the new anchor.
        if (oldAnchor > 0 && oldRemindAt > 0 && todoDayValue(oldRemindAt) === todoDayValue(remindAt)) {
          const shifted = new Date(oldAnchor);
          const nextDate = new Date(remindAt);
          shifted.setHours(nextDate.getHours(), nextDate.getMinutes(), nextDate.getSeconds(), nextDate.getMilliseconds());
          const merged = shifted.getTime();
          if (Number.isFinite(merged) && merged > 0 && merged <= TODO_MAX_STAMP) return merged;
        }
      }
      return remindAt;
    }

    /** The next occurrence of a repeating reminder, always in the future. */
    function nextTodoReminder(item, now = Date.now()) {
      const every = Number.isFinite(item.repeatEvery) && item.repeatEvery > 0 ? Math.trunc(item.repeatEvery) : 0;
      if (every === 0 || !Number.isFinite(item.remindAt) || item.remindAt <= 0) return item.remindAt || 0;
      const anchor = todoRepeatAnchor(item);
      if (anchor === 0) return item.remindAt || 0;
      // The occurrence being completed is item.remindAt, not the series anchor:
      // after the first cycle the anchor is in the past, so using it as the
      // lower bound returned the same occurrence again and the early-completed
      // task stayed in the reminder window forever. Move past whichever is
      // later: the scheduled occurrence, or now for an overdue task.
      const next = todoNextOccurrence(anchor, every, item.repeatUnit, Math.max(now, todoStampValue(item.remindAt)));
      // A corrupt anchor at the top of the Date range makes the arithmetic
      // NaN. Keep the existing reminder instead of wiping it with a non-finite stamp.
      return Number.isFinite(next) ? next : item.remindAt;
    }

    /**
     * The stamp a row should show for a task. A repeating task always states
     * its next occurrence — never the overdue-looking anchor it was created
     * with; a one-shot task keeps its own stamp.
     */
    function todoNextDueStamp(item, now = Date.now()) {
      const every = Number.isFinite(item.repeatEvery) && item.repeatEvery > 0 ? Math.trunc(item.repeatEvery) : 0;
      if (every === 0) return item.remindAt;
      if (!Number.isFinite(item.remindAt) || item.remindAt <= 0) return 0;
      const anchor = todoRepeatAnchor(item);
      if (anchor === 0) return 0;
      // After an early completion the original anchor can still be in the
      // future while `remindAt` has already moved to the following occurrence.
      // The saved next occurrence is the scheduled date; falling back to the
      // anchor would surface the completed occurrence again until it passes.
      if (item.remindAt > now) return item.remindAt;
      return todoNextOccurrence(anchor, every, item.repeatUnit, now);
    }

    /** The full label a todo row prints for its reminder line. */
    function todoDueLabel(item, t, now = Date.now()) {
      const stamp = todoNextDueStamp(item, now);
      const label = todoReminderLabel(stamp, t, now);
      if (label.length === 0) return '';
      return item.repeatEvery > 0 ? fillText(t('todoNextDue'), { time: label }) : label;
    }

    /**
     * Completing a repeating reminder advances it to its next occurrence and
     * keeps it open; a one-shot task simply becomes done. Unchecking a done
     * task always re-opens it without inventing a new date.
     */
    function completeTodoEntries(entries, id, now = Date.now()) {
      return entries.map((entry) => {
        if (entry.id !== id) return entry;
        if (entry.done === true) return { ...entry, done: false, updatedAt: now };
        if (entry.repeatEvery > 0 && entry.remindAt > 0) {
          return {
            ...entry,
            done: false,
            repeatAnchor: todoRepeatAnchor(entry),
            remindAt: nextTodoReminder(entry, now),
            remindedAt: 0,
            updatedAt: now,
          };
        }
        return { ...entry, done: true, updatedAt: now };
      });
    }

    /** Upcoming (not yet due) reminders, closest first. */
    function upcomingTodos(items, now = Date.now()) {
      return items
        .map((item) => ({ item, due: todoNextDueStamp(item, now) }))
        .filter((entry) => entry.item.done !== true && Number.isFinite(entry.due) && entry.due > now)
        .sort((left, right) => left.due - right.due || left.item.createdAt - right.item.createdAt)
        .map((entry) => entry.item);
    }

    /**
     * The reminder window opens three calendar days early: a task due on the
     * 20th enters the sidebar tray at 00:00 on the 18th (the 18th, 19th and
     * 20th are the three days the person still has to act).
     */
    const TODO_REMINDER_WINDOW_DAYS = 3;
    function todoReminderWindowStart(dueAt) {
      if (!Number.isFinite(dueAt) || dueAt <= 0) return Infinity;
      return todoDayStartOffset(dueAt, -(TODO_REMINDER_WINDOW_DAYS - 1));
    }

    /** Tasks already inside the early reminder window, nearest due first. */
    function reminderWindowTodos(items, now = Date.now()) {
      return items
        // A repeating task follows its cadence: once an occurrence passes, the
        // next occurrence is what re-enters the three-day reminder window. It
        // never lingers as an overdue row in the tray.
        .map((item) => ({ item, due: todoNextDueStamp(item, now) }))
        .filter((entry) => entry.item.done !== true && now >= todoReminderWindowStart(entry.due))
        .sort((left, right) => left.due - right.due || left.item.createdAt - right.item.createdAt)
        .map((entry) => entry.item);
    }

    /** Parse a local `YYYY-MM-DD` key without passing through UTC. */
    function todoDayFromKey(key) {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/u.exec(typeof key === 'string' ? key : '');
      return match === null ? new Date() : new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    }

    /** A short, locale-shaped day label used by the date trigger. */
    function todoDayDisplay(key, t, now = Date.now()) {
      const today = todoDayValue(now);
      const tomorrow = todoDayValue(todoAddDays(now, 1));
      if (key === today) return t('todoToday');
      if (key === tomorrow) return t('todoTomorrow');
      const at = todoDayFromKey(key);
      if (at.getFullYear() === new Date(now).getFullYear()) {
        return fillText(t('todoMonthDay'), { month: at.getMonth() + 1, day: at.getDate() });
      }
      return fillText(t('todoMonthDayYear'), { year: at.getFullYear(), month: at.getMonth() + 1, day: at.getDate() });
    }

    /** DSH user-installed skill roots: ~/.dsh/skills and project .dsh/skills. */
    const USER_SKILL_PATH = /(^|[\\/])\.dsh[\\/]skills[\\/]/i;

    /**
     * Keep only skills the user installed themselves in DeepSeek Harness.
     *
     * The Host catalog also carries bundled skills shipped with DSH, shared
     * agents skills from other tools, and skills registered by plugins. Those
     * are support material, not the user's DSH library, so this picker keeps
     * only the DSH skill root. A skill installed into a custom provider without
     * a path is intentionally not guessed at here.
     */
    function isUserInstalledSkill(skill) {
      return skill !== null
        && typeof skill === 'object'
        && typeof skill.path === 'string'
        && USER_SKILL_PATH.test(skill.path);
    }

    /**
     * Merge the live catalog with local preferences.
     *
     * The catalog owns existence, names and descriptions. The local document
     * owns only display choices. A preference left behind by a removed skill is
     * simply not rendered; keeping it means an uninstalled-then-reinstalled
     * skill returns with its alias and pin intact.
     */
    function mergeSkillEntries(skills, prefs) {
      const prefIndex = new Map(prefs.map((entry, index) => [entry.name, index]));
      const prefByName = new Map(prefs.map((entry) => [entry.name, entry]));
      const entries = [];
      const seenNames = new Set();
      for (let index = 0; index < skills.length; index += 1) {
        const skill = skills[index];
        if (skill === null || typeof skill !== 'object') continue;
        if (typeof skill.name !== 'string' || skill.name.length === 0) continue;
        if (seenNames.has(skill.name)) continue;
        seenNames.add(skill.name);
        const pref = prefByName.get(skill.name) ?? null;
        entries.push({
          skill,
          alias: pref?.alias ?? '',
          pinned: pref?.pinned === true,
          createdAt: pref?.createdAt ?? 0,
          updatedAt: pref?.updatedAt ?? 0,
          order: prefIndex.get(skill.name) ?? prefs.length + index,
        });
      }
      entries.sort((left, right) => left.order - right.order || left.skill.name.localeCompare(right.skill.name));
      return entries;
    }

    /** Pinned entries first; each group keeps the preference order. */
    function orderedSkillEntries(entries) {
      return entries
        .map((entry, index) => ({ entry, index }))
        .sort((left, right) => Number(right.entry.pinned) - Number(left.entry.pinned) || left.index - right.index)
        .map((item) => item.entry);
    }

    /** One visible order becomes the stored order; invisible prefs stay hidden. */
    function materializeSkillPrefs(entries, previousPrefs = []) {
      const now = Date.now();
      const visibleNames = new Set(entries.map((entry) => entry.skill.name));
      const visible = entries.map((entry) => ({
        name: entry.skill.name,
        alias: entry.alias.slice(0, TOOLBOX_MAX_NAME),
        pinned: entry.pinned === true,
        createdAt: entry.createdAt > 0 ? entry.createdAt : now,
        updatedAt: now,
      }));
      const hidden = previousPrefs
        .filter((entry) => !visibleNames.has(entry.name))
        .slice(0, Math.max(0, TOOLBOX_MAX_SKILLS - visible.length));
      return [...visible, ...hidden];
    }

    /** Persist the current visible skill list after one local patch. */
    function patchSkillEntry(entries, name, patch, previousPrefs = []) {
      return materializeSkillPrefs(entries.map((entry) => (
        entry.skill.name === name ? { ...entry, ...patch } : entry
      )), previousPrefs);
    }

    /** Pin/unpin a skill and put it at the start of its new group. */
    function pinSkillEntry(entries, name) {
      const item = entries.find((entry) => entry.skill.name === name);
      if (item === undefined) return entries;
      const next = entries.filter((entry) => entry.skill.name !== name);
      const pinned = !item.pinned;
      const at = pinned ? 0 : next.findIndex((entry) => !entry.pinned);
      next.splice(at < 0 ? next.length : at, 0, { ...item, pinned });
      return next;
    }

    function moveSkillEntry(entries, fromName, toName) {
      const from = entries.findIndex((entry) => entry.skill.name === fromName);
      const to = entries.findIndex((entry) => entry.skill.name === toName);
      if (from < 0 || to < 0 || from === to) return entries;
      if (entries[from].pinned !== entries[to].pinned) return entries;
      const next = entries.slice();
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    }

    /** Move one skill past its nearest neighbour in the same pin group. */
    function nudgeSkillEntry(entries, name, direction) {
      const item = entries.find((entry) => entry.skill.name === name);
      if (item === undefined) return entries;
      const group = entries.filter((entry) => entry.pinned === item.pinned);
      const at = group.findIndex((entry) => entry.skill.name === name);
      const target = group[at + direction];
      return target === undefined ? entries : moveSkillEntry(entries, name, target.skill.name);
    }

    /** Read one skill catalog for a Session; the remote list never loads bodies. */
    async function fetchSkillCatalog(sessionId, signal) {
      const remote = skillsRemote;
      if (remote === null || remote === undefined || typeof remote.list !== 'function') {
        throw new Error('skills remote unavailable');
      }
      const result = await remote.list({ sessionId }, signal);
      if (result === null || result === undefined || result.ok !== true) {
        const detail = result?.error?.message ?? result?.error?.code ?? 'skills/list failed';
        throw new Error(detail);
      }
      return Array.isArray(result.value?.skills)
        ? result.value.skills.filter(isUserInstalledSkill).slice(0, TOOLBOX_MAX_SKILLS)
        : [];
    }

    /** One Session's catalog, fetched only while the surface that needs it is open. */
    function useSkillCatalog(sessionId) {
      const [state, setState] = useState({ status: 'idle', skills: [], error: '', sessionId: '' });
      const [revision, setRevision] = useState(0);
      const loadedSession = useRef(null);
      const validSession = typeof sessionId === 'string' && sessionId.length > 0 ? sessionId : '';
      useEffect(() => {
        const currentSession = typeof sessionId === 'string' && sessionId.length > 0 ? sessionId : '';
        const sameSession = loadedSession.current === currentSession;
        loadedSession.current = currentSession;
        if (currentSession.length === 0) {
          setState({ status: 'idle', skills: [], error: '', sessionId: '' });
          return undefined;
        }
        const controller = new AbortController();
        // Keep the rows during a manual refresh of the same Session, but never
        // show another Session's catalog while its own first load is in flight.
        setState((current) => ({ status: 'loading', skills: sameSession ? current.skills : [], error: '', sessionId: currentSession }));
        fetchSkillCatalog(currentSession, controller.signal)
          .then((skills) => {
            if (controller.signal.aborted) return;
            setState({ status: 'ready', skills, error: '', sessionId: currentSession });
          })
          .catch((error) => {
            if (controller.signal.aborted) return;
            setState((current) => ({
              status: 'error',
              // A refresh failure must not throw away the rows already on
              // screen; the next successful retry replaces them.
              skills: current.skills,
              error: error instanceof Error ? error.message : String(error),
              sessionId: currentSession,
            }));
          });
        return () => controller.abort();
      }, [sessionId, revision]);
      // Before the effect runs for a newly selected Session, never expose the
      // previous Session's rows under the new Session's key.
      const visible = state.sessionId === validSession
        ? state
        : { status: validSession.length > 0 ? 'loading' : 'idle', skills: [], error: '', sessionId: validSession };
      return [visible, () => setRevision((value) => value + 1)];
    }

    /**
     * One native DSH product icon, rendered through the shell's icon sprite.
     *
     * The sprite is installed once by ui-theme and exposes every product glyph
     * as a `<symbol>`; `<use>` inherits `currentColor` at the use site and
     * follows the active theme's icon replacements exactly like the shipped
     * icon components. This keeps the plugin's icons on the same artwork,
     * optical size and stroke weight as the rest of DeepSeek Harness instead of
     * carrying a second, custom line set.
     */
    function NativeIcon({ name, size = 16, className }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          'data-icon': name,
          'aria-hidden': 'true',
          focusable: 'false',
          className,
          style: { display: 'block', flex: '0 0 auto' },
        },
        h('use', { href: `#${name}` }),
      );
    }

    function ToolboxPromptIcon({ size = 19 }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 16 16',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 0.9,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
          focusable: 'false',
          style: { display: 'block' },
        },
        h('path', { d: 'M8 1.2C4.6 1.2 2.4 3.2 2.4 5.9c0 1.9 1 3.3 2.5 4.2.5.3.7.8.7 1.4v.3h4.8v-.3c0-.6.2-1.1.7-1.4 1.5-.9 2.5-2.3 2.5-4.2 0-2.7-2.2-4.7-5.6-4.7Z' }),
        h('path', { d: 'M5.7 12.4h4.6M6.3 13.8h3.4' }),
        h('path', { d: 'M5.4 6.9C6 5.9 6.9 5.4 8 5.4s2 .5 2.6 1.5' }),
      );
    }

    function ToolboxNoteIcon({ size = 17 }) {
      return h(NativeIcon, { name: 'dsw-icon-list-pen-outline-regular', size });
    }

    /**
     * The composer's chosen skill mark: a wide, native-weight bolt that fills
     * the same optical box as the note sheet without carrying a second icon
     * style into the toolbar.
     */
    function ToolboxSkillIcon({ size = 16, weight = 1.05 }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 16 16',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: weight,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
          focusable: 'false',
          style: { display: 'block' },
        },
        h('path', { d: 'M9.8 1.1c.6-.4 1.3.1 1.1.8l-1 4.1c-.1.4.2.8.6.8h3.5c.6 0 .9.7.5 1.1l-6.8 7.2c-.4.4-1.2.1-1.1-.6l.9-4.4c.1-.4-.2-.8-.6-.8H3.1c-.6 0-.9-.7-.5-1.1L9.8 1.1Z' }),
      );
    }

    function ToolboxResetIcon({ size = 14 }) {
      return h(NativeIcon, { name: 'dsw-icon-refresh-outline-regular', size });
    }

    function ToolboxPinIcon({ size = 14 }) {
      return h(NativeIcon, { name: 'dsw-icon-pin-outline-regular', size });
    }

    function ToolboxCopyIcon({ size = 14 }) {
      return h(NativeIcon, { name: 'dsw-icon-copy-outline-regular', size });
    }

    function ToolboxEditIcon({ size = 14 }) {
      return h(NativeIcon, { name: 'dsw-icon-edit-outline-regular', size });
    }

    function ToolboxTrashIcon({ size = 14 }) {
      return h(NativeIcon, { name: 'dsw-icon-trash-outline-regular', size });
    }

    function ToolboxPlusIcon({ size = 14 }) {
      return h(NativeIcon, { name: 'dsw-icon-plus-outline-regular', size });
    }

    function ToolboxTodoIcon({ size = 17 }) {
      return h(NativeIcon, { name: 'dsw-icon-checklist-outline-regular', size });
    }

    function ToolboxAlarmIcon({ size = 15 }) {
      return h(NativeIcon, { name: 'dsw-icon-alarm-clock-outline-regular', size });
    }

    function ToolboxCheckIcon({ size = 11 }) {
      return h(NativeIcon, { name: 'dsw-icon-check-outline-medium', size });
    }

    /** A small calendar leaf, drawn on the settings card's 0.9 stroke. */
    function ToolboxCalendarIcon({ size = 14 }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 16 16',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 0.9,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
          focusable: 'false',
          style: { display: 'block', flex: '0 0 auto' },
        },
        h('rect', { x: 2.1, y: 3.2, width: 11.8, height: 10.8, rx: 1.2 }),
        h('path', { d: 'M2.1 6.3h11.8M5.5 1.8v2.8M10.5 1.8v2.8' }),
        h('path', { d: 'M5.2 9.1h1.1M9.7 9.1h1.1M5.2 11.5h1.1M9.7 11.5h1.1' }),
      );
    }

    /**
     * One number wheel of the reminder time.
     *
     * A wheel notch is a detent, not a text edit: it advances one value, rolls
     * the new digit in from the direction of travel, and keeps arrow keys and
     * typed digits as the non-mouse path. The same control as the workbench's
     * day drawer, re-cut with the settings card's type and 1px rhythm.
     */
    function TodoTimeDrum({ label, value, min = 0, max, pad = true, compact = false, onChange }) {
      const drumRef = useRef(null);
      const wheelRef = useRef(0);
      const typedRef = useRef({ text: '', at: 0 });
      const [roll, setRoll] = useState({ n: 0, dir: 0 });
      const valueRef = useRef(value);
      valueRef.current = value;
      const changeRef = useRef(onChange);
      changeRef.current = onChange;

      const settle = (next, dir) => {
        valueRef.current = next;
        wheelRef.current = 0;
        setRoll((current) => ({ n: current.n + 1, dir }));
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          try {
            navigator.vibrate(4);
          } catch {
            /* haptic feedback is optional hardware */
          }
        }
        changeRef.current(next);
      };

      const step = (dir) => {
        const current = valueRef.current;
        const next = current + dir > max ? min : current + dir < min ? max : current + dir;
        settle(next, dir);
      };

      const jump = (next) => {
        settle(Math.max(min, Math.min(max, next)), next >= valueRef.current ? 1 : -1);
      };

      useEffect(() => {
        const drum = drumRef.current;
        if (drum === null) return undefined;
        const onWheel = (event) => {
          event.preventDefault();
          const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1;
          wheelRef.current += event.deltaY * unit;
          if (Math.abs(wheelRef.current) < 32) return;
          step(wheelRef.current > 0 ? 1 : -1);
        };
        drum.addEventListener('wheel', onWheel, { passive: false });
        return () => drum.removeEventListener('wheel', onWheel);
      }, [max]);

      const onKeyDown = (event) => {
        const base = valueRef.current;
        let next = null;
        if (event.key === 'ArrowUp' || event.key === 'ArrowRight') next = base + 1 > max ? min : base + 1;
        else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') next = base - 1 < min ? max : base - 1;
        else if (event.key === 'PageUp') next = Math.min(max, base + 5);
        else if (event.key === 'PageDown') next = Math.max(min, base - 5);
        else if (event.key === 'Home') next = min;
        else if (event.key === 'End') next = max;
        else if (/^\d$/u.test(event.key)) {
          const now = Date.now();
          const typed = typedRef.current;
          if (now - typed.at > 900) typed.text = '';
          typed.at = now;
          typed.text = `${typed.text}${event.key}`.slice(-2);
          if (Number(typed.text) > max) typed.text = event.key;
          next = Math.max(min, Number(typed.text));
        }
        if (next === null) return;
        event.preventDefault();
        if (next !== base) jump(next);
      };

      return h(
        'div',
        {
          ref: drumRef,
          className: compact ? 'jelly-todo-drum jelly-todo-drum-compact' : 'jelly-todo-drum',
          role: 'spinbutton',
          tabIndex: 0,
          'aria-label': label,
          'aria-valuemin': min,
          'aria-valuemax': max,
          'aria-valuenow': value,
          'aria-valuetext': pad ? todoPad(value) : String(value),
          onKeyDown,
        },
        h(
          'div',
          {
            key: roll.n,
            className: 'jelly-todo-drum-track',
            'data-roll': roll.n === 0 ? 'none' : roll.dir > 0 ? 'down' : 'up',
          },
          h('span', { className: 'jelly-todo-drum-value' }, pad ? todoPad(value) : String(value)),
        ),
      );
    }

    /** The two-drum `HH:MM` field used by a reminder. */
    function TodoTimeWheel({ t, hours, minutes, onChange }) {
      const live = useRef({ hours, minutes });
      live.current = { hours, minutes };
      const commitHour = (next) => {
        live.current = { hours: next, minutes: live.current.minutes };
        onChange(next, live.current.minutes);
      };
      const commitMinute = (next) => {
        live.current = { hours: live.current.hours, minutes: next };
        onChange(live.current.hours, next);
      };
      return h(
        'div',
        { className: 'jelly-todo-timewheel', role: 'group', 'aria-label': t('todoReminderTime'), title: t('todoReminderWheelHint') },
        h(
          'div',
          { className: 'jelly-todo-timecol' },
          h(TodoTimeDrum, { label: t('todoReminderHour'), value: hours, max: 23, onChange: commitHour }),
        ),
        h('span', { className: 'jelly-todo-colon', 'aria-hidden': 'true' }, ':'),
        h(
          'div',
          { className: 'jelly-todo-timecol' },
          h(TodoTimeDrum, { label: t('todoReminderMinute'), value: minutes, max: 59, onChange: commitMinute }),
        ),
      );
    }

    /**
     * Position a composer popover in viewport coordinates.
     *
     * The menu is portalled to <body>: the docked composer lives inside a
     * scrolling/overflow container, so an absolutely positioned child can be
     * clipped at the top and lose its header row. Fixed coordinates keep the
     * whole menu visible. The vertical side selection still uses the room
     * above/below the trigger; the horizontal clamp keeps the menu on screen
     * when the trigger sits near the left of a narrow composer.
     */
    function positionComposerMenu(wrap, width) {
      if (wrap === null) return null;
      const rect = wrap.getBoundingClientRect();
      const viewportHeight = globalThis.innerHeight || 800;
      const viewportWidth = globalThis.innerWidth || 1200;
      // Keep a slim viewport margin; the composer usually sits low on the page,
      // so the space above it is what lets a full editor show without scrolling.
      const rawAbove = rect.top - 16;
      const rawBelow = viewportHeight - rect.bottom - 16;
      const useAbove = rawAbove >= rawBelow && rawAbove >= 180;
      const maxHeight = Math.max(120, Math.min(useAbove ? rawAbove : rawBelow, 720));
      const availableWidth = Math.max(160, viewportWidth - 24);
      const layoutWidth = Math.min(width, availableWidth);
      const left = Math.max(0, Math.min(rect.left, viewportWidth - 12 - layoutWidth));
      const style = {
        position: 'fixed',
        left: `${left}px`,
        right: 'auto',
        maxHeight: `${maxHeight}px`,
        overflowY: 'hidden',
      };
      return useAbove
        ? { ...style, bottom: `${viewportHeight - rect.top + 10}px`, top: 'auto' }
        : { ...style, top: `${rect.bottom + 10}px`, bottom: 'auto' };
    }

    /** Portal a composer popover above the shell's scrolling container. */
    function portalComposerMenu(element) {
      const host = globalThis.document?.body ?? null;
      return host === null ? element : ReactDOM.createPortal(element, host);
    }

    /**
     * The composer picker for one collection.
     *
     * The trigger is a 28px icon control in `conversation.input.left`, exactly
     * the height of the permission and model chips beside it. The menu opens
     * above the composer card; hovering a short name shows the full text in a
     * fixed preview strip so a long prompt never pushes the list around.
     */
    function ComposerToolButton(props) {
      useLocaleVersion();
      const t = translate();
      const kind = props.kind === 'note' ? 'note' : 'prompt';
      const isNote = kind === 'note';
      const titleKey = isNote ? 'toolboxMenuNoteTitle' : 'toolboxMenuPromptTitle';
      const toolbox = useToolbox();
      const [open, setOpen] = useState(false);
      const [hovered, setHovered] = useState(null);
      const [editing, setEditing] = useState(null);
      const [menuStyle, setMenuStyle] = useState(null);
      const wrapRef = useRef(null);
      const menuRef = useRef(null);
      const useInput = typeof props.useInput === 'function' ? props.useInput : (select) => select({ draft: '' });
      // A closed menu ignores draft changes so composer typing never rebuilds
      // its list. Opening the menu re-reads the current draft on that render.
      const draft = useInput((state) => (open ? state.draft : '')) ?? '';
      const items = open ? orderedToolboxItems(isNote ? toolbox.notes : toolbox.prompts) : EMPTY_TOOLBOX_ITEMS;

      const close = () => {
        setOpen(false);
        setHovered(null);
        setEditing(null);
      };

      /**
       * Keep the popover inside the window.
       *
       * See positionComposerMenu above; the note menu is the widest variant.
       */
      const positionMenu = () => positionComposerMenu(wrapRef.current, COMPOSER_MENU_WIDTH);

      useEffect(() => {
        if (!open) return undefined;
        const onResize = () => setMenuStyle(positionMenu());
        globalThis.addEventListener?.('resize', onResize);
        return () => globalThis.removeEventListener?.('resize', onResize);
      }, [open]);

      useEffect(() => {
        if (!open) return undefined;
        const away = (event) => {
          if (!(event.target instanceof Node)) return;
          if (event.target instanceof Element && event.target.closest('.jelly-todo-cal-pop, .jelly-todo-repeat-pop') !== null) return;
          if (wrapRef.current !== null && wrapRef.current.contains(event.target)) return;
          if (menuRef.current !== null && menuRef.current.contains(event.target)) return;
          close();
        };
        const key = (event) => {
          if (event.key !== 'Escape') return;
          event.stopPropagation();
          close();
        };
        document.addEventListener('pointerdown', away, true);
        document.addEventListener('keydown', key, true);
        return () => {
          document.removeEventListener('pointerdown', away, true);
          document.removeEventListener('keydown', key, true);
        };
      }, [open]);

      const insert = (item) => {
        const text = item.text.trim();
        const actions = props.inputActions;
        if (text.length === 0 || actions === null || actions === undefined) return;
        try {
          if (draft.trim().length === 0) {
            actions.setDraft(text);
          } else {
            const span = typeof actions.captureInsertion === 'function' ? actions.captureInsertion() : null;
            const separator = draft.endsWith('\n') ? '' : '\n';
            if (span === null || actions.insertText(separator + text, span) !== true) {
              actions.setDraft(`${draft}${separator}${text}`);
            }
          }
        } catch {
          /* an input that refuses the insertion leaves the draft untouched */
        }
        close();
      };

      const beginAdd = () => {
        setHovered(null);
        setEditing({ id: null, name: '', text: '' });
      };

      const beginEdit = (item) => {
        setHovered(null);
        setEditing({ id: item.id, name: item.name, text: item.text });
      };

      const save = () => {
        if (editing === null) return;
        const name = editing.name.trim().slice(0, TOOLBOX_MAX_NAME) || t('toolboxUntitledNote');
        const text = editing.text.slice(0, TOOLBOX_MAX_TEXT);
        const current = readToolbox();
        if (editing.id === null && current.notes.length >= TOOLBOX_MAX_ITEMS) {
          return;
        }
        mutateToolbox('notes', (entries) => (
          editing.id === null
            ? addNewToolboxItem(entries, { id: toolboxId('note'), name, text, pinned: false, createdAt: Date.now(), updatedAt: Date.now() })
            : entries.map((entry) => (entry.id === editing.id ? { ...entry, name, text, updatedAt: Date.now() } : entry))
        ));
        setEditing(null);
      };

      const duplicate = (item) => {
        if (items.length >= TOOLBOX_MAX_ITEMS) return;
        mutateToolbox('notes', (entries) => duplicateToolboxItem(entries, item.id, t('toolboxCopySuffix')));
      };

      const remove = (item) => {
        mutateToolbox('notes', (entries) => entries.filter((entry) => entry.id !== item.id));
        if (editing !== null && editing.id === item.id) setEditing(null);
      };

      const pin = (item) => {
        mutateToolbox('notes', (entries) => toggleToolboxPin(entries, item.id));
      };

      const action = (label, glyph, onClick) =>
        h(
          'button',
          {
            type: 'button',
            className: 'jelly-tool-menu-action',
            title: label,
            'aria-label': label,
            onMouseDown: (event) => event.preventDefault(),
            onClick: (event) => {
              event.stopPropagation();
              onClick();
            },
          },
          glyph,
        );

      const Icon = isNote ? ToolboxNoteIcon : ToolboxPromptIcon;
      const rows = open && editing === null ? items.map((item) => h(
        'div',
        {
          key: item.id,
          className: 'jelly-tool-menu-row-wrap',
          'data-toolbox-id': item.id,
          onMouseEnter: () => setHovered(item),
          onFocus: () => setHovered(item),
        },
        h(
          'button',
          {
            type: 'button',
            role: 'menuitem',
            className: 'jelly-tool-menu-row',
            onMouseDown: (event) => event.preventDefault(),
            onClick: () => insert(item),
          },
          h('span', { className: 'jelly-tool-menu-name' }, item.name || t('toolboxUntitled')),
          item.pinned ? h('span', { className: 'jelly-tool-menu-pin' }, t('toolboxPinned')) : null,
        ),
        isNote
          ? h(
              'span',
              { className: 'jelly-tool-menu-actions' },
              action(item.pinned ? t('toolboxUnpin') : t('toolboxPin'), h(ToolboxPinIcon), () => pin(item)),
              action(t('toolboxCopy'), h(ToolboxCopyIcon), () => duplicate(item)),
              action(t('toolboxEdit'), h(ToolboxEditIcon), () => beginEdit(item)),
              action(t('toolboxDelete'), h(ToolboxTrashIcon), () => remove(item)),
            )
          : null,
      )) : null;

      const editor = editing === null ? null : h(
        'div',
        { className: 'jelly-tool-menu-editor' },
        h('div', { className: 'jelly-tool-menu-editor-head' }, editing.id === null ? t('toolboxAddNote') : t('toolboxEditNote')),
        h(
          'label',
          { className: 'jelly-tool-menu-field' },
          h('span', null, t('toolboxName')),
          h('input', {
            className: 'jelly-tool-input',
            value: editing.name,
            maxLength: TOOLBOX_MAX_NAME,
            placeholder: t('toolboxNoteNamePlaceholder'),
            'aria-label': t('toolboxName'),
            onChange: (event) => setEditing({ ...editing, name: event.currentTarget.value }),
          }),
        ),
        h(
          'label',
          { className: 'jelly-tool-menu-field' },
          h('span', null, t('toolboxText')),
          h('textarea', {
            className: 'jelly-tool-textarea',
            value: editing.text,
            rows: 4,
            maxLength: TOOLBOX_MAX_TEXT,
            placeholder: t('toolboxNoteTextPlaceholder'),
            'aria-label': t('toolboxText'),
            onChange: (event) => setEditing({ ...editing, text: event.currentTarget.value }),
          }),
        ),
        h(
          'div',
          { className: 'jelly-tool-menu-editor-actions' },
          h('button', { type: 'button', className: 'jelly-button', onClick: save }, t('toolboxSave')),
          h('button', { type: 'button', className: 'jelly-button jelly-button-quiet', onClick: () => setEditing(null) }, t('toolboxCancel')),
        ),
      );

      return h(
        'span',
        { className: 'jelly-tool-wrap', ref: wrapRef },
        h(
          'button',
          {
            type: 'button',
            className: 'jelly-tool-trigger',
            'aria-label': t(titleKey),
            'aria-haspopup': 'menu',
            'aria-expanded': open ? 'true' : 'false',
            title: t(titleKey),
            onMouseDown: (event) => event.preventDefault(),
            onClick: () => {
              if (open) close();
              else {
                setHovered(null);
                setEditing(null);
                setMenuStyle(positionMenu());
                setOpen(true);
              }
            },
          },
          h(Icon),
        ),
        open
          ? portalComposerMenu(
              h(
                'div',
                { ref: menuRef, className: isNote ? 'jelly-tool-menu jelly-tool-menu-note' : 'jelly-tool-menu', role: 'menu', 'aria-label': t(titleKey), style: menuStyle ?? undefined },
                editing !== null
                  ? editor
                  : [
                      h(
                        'div',
                        { key: 'head', className: 'jelly-tool-menu-head' },
                        h('span', { className: 'jelly-tool-menu-title' }, t(titleKey)),
                        h('span', { className: 'jelly-tool-menu-count' }, fillText(t('toolboxMenuCount'), { count: items.length })),
                      ),
                      h(
                        'div',
                        { key: 'list', className: 'jelly-tool-menu-list', role: 'none' },
                        items.length === 0
                          ? h('p', { className: 'jelly-tool-menu-empty' }, isNote ? t('toolboxEmptyNoteMenu') : t('toolboxEmptyMenu'))
                          : rows,
                      ),
                      h(
                        'div',
                        { key: 'preview', className: 'jelly-tool-preview jelly-tool-preview-fixed', 'aria-hidden': 'true' },
                        h('span', { className: 'jelly-tool-preview-label' }, t('toolboxFullText')),
                        h('div', { className: 'jelly-tool-preview-body' }, hovered === null ? t('toolboxPreviewHint') : hovered.text.length > 0 ? hovered.text : t('toolboxEmptyText')),
                      ),
                      h(
                        'div',
                        { key: 'foot', className: 'jelly-tool-menu-foot-row' },
                        h('p', { className: 'jelly-tool-menu-foot' }, isNote ? t('toolboxNoteMenuHint') : t('toolboxMenuHint')),
                        isNote
                          ? h('button', { type: 'button', className: 'jelly-tool-menu-add', onMouseDown: (event) => event.preventDefault(), onClick: beginAdd }, h(ToolboxPlusIcon), t('toolboxAddNote'))
                          : null,
                      ),
                    ],
              ),
            )
          : null,
      );
    }

    function PromptComposerButton(props) {
      return h(ComposerToolButton, { ...props, kind: 'prompt' });
    }

    function NoteComposerButton(props) {
      return h(ComposerToolButton, { ...props, kind: 'note' });
    }

    /**
     * The composer's todo menu.
     *
     * A task is acted on, not inserted: clicking a row opens its editor, the
     * checkbox finishes it in place, and the hover strip keeps the full text
     * visible without widening the 304px popover. Add/edit/duplicate/pin/delete
     * mirror the settings card so a task never needs a trip to Settings.
     */
    function TodoComposerButton(props) {
      useLocaleVersion();
      const t = translate();
      const toolbox = useToolbox();
      const [open, setOpen] = useState(false);
      const [hovered, setHovered] = useState(null);
      const [editing, setEditing] = useState(null);
      const [menuStyle, setMenuStyle] = useState(null);
      const wrapRef = useRef(null);
      const menuRef = useRef(null);
      const renderNow = open ? Date.now() : 0;
      const items = open ? orderedToolboxItems(toolbox.todos)
        .map((item, index) => ({ item, index }))
        .sort((left, right) => (
          Number(right.item.pinned) - Number(left.item.pinned)
          || Number(left.item.done === true) - Number(right.item.done === true)
          || left.index - right.index
        ))
        .map((entry) => entry.item) : EMPTY_TOOLBOX_ITEMS;

      const close = () => {
        setOpen(false);
        setHovered(null);
        setEditing(null);
      };

      const positionMenu = () => positionComposerMenu(wrapRef.current, COMPOSER_MENU_WIDTH);

      useEffect(() => {
        if (!open) return undefined;
        const onResize = () => setMenuStyle(positionMenu());
        globalThis.addEventListener?.('resize', onResize);
        return () => globalThis.removeEventListener?.('resize', onResize);
      }, [open]);

      useEffect(() => {
        if (!open) return undefined;
        const away = (event) => {
          if (!(event.target instanceof Node)) return;
          if (event.target instanceof Element && event.target.closest('.jelly-todo-cal-pop, .jelly-todo-repeat-pop') !== null) return;
          if (wrapRef.current !== null && wrapRef.current.contains(event.target)) return;
          if (menuRef.current !== null && menuRef.current.contains(event.target)) return;
          close();
        };
        const key = (event) => {
          if (event.key !== 'Escape') return;
          // The date/repeat popovers own Escape while they are open; closing
          // this menu too would also discard the draft in the editor below.
          // Check the DOM rather than only the event target: focus can still be
          // on the date trigger outside the popover when Escape is pressed.
          if (document.querySelector('.jelly-todo-cal-pop, .jelly-todo-repeat-pop') !== null) return;
          event.stopPropagation();
          close();
        };
        document.addEventListener('pointerdown', away, true);
        document.addEventListener('keydown', key, true);
        return () => {
          document.removeEventListener('pointerdown', away, true);
          document.removeEventListener('keydown', key, true);
        };
      }, [open]);

      const beginAdd = () => {
        setHovered(null);
        setEditing({ id: null, name: '', text: '', remindAt: 0, repeatEvery: 0, repeatUnit: 'day' });
      };

      const beginEdit = (item) => {
        setHovered(null);
        setEditing({ id: item.id, name: item.name, text: item.text, remindAt: item.remindAt, repeatEvery: item.repeatEvery, repeatUnit: item.repeatUnit });
      };

      const save = (draft) => {
        if (editing === null) return;
        const current = readToolbox();
        if (editing.id === null && current.todos.length >= TOOLBOX_MAX_ITEMS) return;
        mutateToolbox('todos', (entries) => (
          editing.id === null
            ? addNewToolboxItem(entries, { ...draft, repeatAnchor: todoRepeatAnchorForSave(null, draft), id: toolboxId('todo'), pinned: false, done: false, remindedAt: 0, createdAt: Date.now(), updatedAt: Date.now() })
            : entries.map((entry) => (
                entry.id === editing.id
                  ? { ...entry, ...draft, repeatAnchor: todoRepeatAnchorForSave(entry, draft), remindedAt: entry.remindAt === draft.remindAt ? entry.remindedAt : 0, updatedAt: Date.now() }
                  : entry
              ))
        ));
        setEditing(null);
      };

      const toggle = (item) => {
        mutateToolbox('todos', (entries) => completeTodoEntries(entries, item.id));
      };

      const duplicate = (item) => {
        if (items.length >= TOOLBOX_MAX_ITEMS) return;
        mutateToolbox('todos', (entries) => duplicateToolboxItem(entries, item.id, t('toolboxCopySuffix')));
      };

      const remove = (item) => {
        mutateToolbox('todos', (entries) => entries.filter((entry) => entry.id !== item.id));
        if (editing !== null && editing.id === item.id) setEditing(null);
      };

      const pin = (item) => {
        mutateToolbox('todos', (entries) => toggleToolboxPin(entries, item.id));
      };

      const action = (label, glyph, onClick) =>
        h(
          'button',
          {
            type: 'button',
            className: 'jelly-tool-menu-action',
            title: label,
            'aria-label': label,
            onMouseDown: (event) => event.preventDefault(),
            onClick: (event) => {
              event.stopPropagation();
              onClick();
            },
          },
          glyph,
        );

      const rows = open ? items.map((item) => {
        const done = item.done === true;
        const dueLabel = done ? '' : todoDueLabel(item, t, renderNow);
        const repeatText = todoRepeatLabel(item, t);
        return h(
          'div',
          {
            key: item.id,
            className: 'jelly-tool-menu-row-wrap jelly-todo-menu-wrap',
            'data-toolbox-id': item.id,
            'data-done': done ? 'true' : 'false',
            onMouseEnter: () => setHovered(item),
            onFocus: () => setHovered(item),
          },
          h(
            'button',
            {
              type: 'button',
              className: 'jelly-todo-check jelly-todo-menu-check',
              role: 'checkbox',
              'aria-checked': done ? 'true' : 'false',
              'aria-label': done ? t('todoMarkOpen') : t('todoMarkDone'),
              title: done ? t('todoMarkOpen') : t('todoMarkDone'),
              onMouseDown: (event) => event.preventDefault(),
              onClick: () => toggle(item),
            },
            done ? h(ToolboxCheckIcon) : null,
          ),
          h(
            'button',
            {
              type: 'button',
              role: 'menuitem',
              className: 'jelly-tool-menu-row',
              onMouseDown: (event) => event.preventDefault(),
              onClick: () => beginEdit(item),
            },
            h(
              'span',
              { className: 'jelly-tool-menu-main' },
              h(
                'span',
                { className: 'jelly-tool-menu-titleline' },
                h('span', { className: 'jelly-tool-menu-name', title: item.text }, item.name || t('toolboxUntitled')),
                item.pinned ? h('span', { className: 'jelly-tool-menu-pin' }, t('toolboxPinned')) : null,
              ),
              dueLabel.length > 0 || repeatText.length > 0
                ? h(
                    'span',
                    { className: 'jelly-todo-menu-meta' },
                    dueLabel.length > 0
                      ? h('span', { className: 'jelly-todo-menu-remind', 'data-overdue': item.repeatEvery <= 0 && item.remindAt <= renderNow ? 'true' : undefined }, dueLabel)
                      : null,
                    dueLabel.length > 0 && repeatText.length > 0
                      ? h('span', { className: 'jelly-todo-menu-sep', 'aria-hidden': 'true' }, '·')
                      : null,
                    repeatText.length > 0
                      ? h('span', { className: 'jelly-todo-menu-repeat', title: repeatText }, repeatText)
                      : null,
                  )
                : null,
            ),
          ),
          h(
            'span',
            { className: 'jelly-tool-menu-actions' },
            action(item.pinned ? t('toolboxUnpin') : t('toolboxPin'), h(ToolboxPinIcon), () => pin(item)),
            action(t('toolboxCopy'), h(ToolboxCopyIcon), () => duplicate(item)),
            action(t('toolboxEdit'), h(ToolboxEditIcon), () => beginEdit(item)),
            action(t('toolboxDelete'), h(ToolboxTrashIcon), () => remove(item)),
          ),
        );
      }) : null;

      return h(
        'span',
        { className: 'jelly-tool-wrap', ref: wrapRef },
        h(
          'button',
          {
            type: 'button',
            className: 'jelly-tool-trigger',
            'aria-label': t('toolboxMenuTodoTitle'),
            'aria-haspopup': 'menu',
            'aria-expanded': open ? 'true' : 'false',
            title: t('toolboxMenuTodoTitle'),
            onMouseDown: (event) => event.preventDefault(),
            onClick: () => {
              if (open) close();
              else {
                setHovered(null);
                setEditing(null);
                setMenuStyle(positionMenu());
                setOpen(true);
              }
            },
          },
          h(ToolboxTodoIcon),
        ),
        open
          ? portalComposerMenu(
              h(
                'div',
                { ref: menuRef, className: 'jelly-tool-menu jelly-tool-menu-todo', role: 'menu', 'aria-label': t('toolboxMenuTodoTitle'), style: menuStyle ?? undefined },
                editing !== null
                  ? h(TodoEditor, { key: editing.id ?? 'new', t, initial: editing, onSave: save, onCancel: () => setEditing(null), compact: true })
                  : [
                      h(
                        'div',
                        { key: 'head', className: 'jelly-tool-menu-head' },
                        h('span', { className: 'jelly-tool-menu-title' }, t('toolboxMenuTodoTitle')),
                        h('span', { className: 'jelly-tool-menu-count' }, fillText(t('toolboxMenuCount'), { count: items.length })),
                      ),
                      h(
                        'div',
                        { key: 'list', className: 'jelly-tool-menu-list', role: 'none' },
                        items.length === 0
                          ? h('p', { className: 'jelly-tool-menu-empty' }, t('toolboxEmptyTodoMenu'))
                          : rows,
                      ),
                      h(
                        'div',
                        { key: 'preview', className: 'jelly-tool-preview jelly-tool-preview-fixed', 'aria-hidden': 'true' },
                        h('span', { className: 'jelly-tool-preview-label' }, t('toolboxFullText')),
                        h('div', { className: 'jelly-tool-preview-body' }, hovered === null ? t('toolboxPreviewHint') : hovered.text.length > 0 ? hovered.text : t('toolboxEmptyText')),
                      ),
                      h(
                        'div',
                        { key: 'foot', className: 'jelly-tool-menu-foot-row' },
                        h('p', { className: 'jelly-tool-menu-foot' }, t('toolboxTodoMenuHint')),
                        h('button', { type: 'button', className: 'jelly-tool-menu-add', onMouseDown: (event) => event.preventDefault(), onClick: beginAdd }, h(ToolboxPlusIcon), t('toolboxAddTodo')),
                      ),
                    ],
              ),
            )
          : null,
      );
    }

    /**
     * The composer's third tool: the Session's skill catalog.
     *
     * A skill is not a local library entry: the catalog belongs to the Session
     * (its working directory and Agent preset decide what is visible), so the
     * list is fetched only while this menu is open. The local document keeps
     * only display preferences keyed by the immutable skill name.
     */
    function SkillComposerButton(props) {
      useLocaleVersion();
      const t = translate();
      const toolbox = useToolbox();
      const [open, setOpen] = useState(false);
      const [hovered, setHovered] = useState(null);
      const [menuStyle, setMenuStyle] = useState(null);
      const wrapRef = useRef(null);
      const menuRef = useRef(null);
      const useInput = typeof props.useInput === 'function' ? props.useInput : (select) => select({ draft: '' });
      const draft = useInput((state) => (open ? state.draft : '')) ?? '';
      const [catalog, retry] = useSkillCatalog(open ? props.sessionId : null);
      const entries = open ? orderedSkillEntries(mergeSkillEntries(catalog.skills, toolbox.skills)) : EMPTY_TOOLBOX_ITEMS;

      const positionMenu = () => positionComposerMenu(wrapRef.current, COMPOSER_MENU_WIDTH);

      useEffect(() => {
        if (!open) return undefined;
        const onResize = () => setMenuStyle(positionMenu());
        globalThis.addEventListener?.('resize', onResize);
        return () => globalThis.removeEventListener?.('resize', onResize);
      }, [open]);

      useEffect(() => {
        if (!open) return undefined;
        const away = (event) => {
          if (!(event.target instanceof Node)) return;
          if (event.target instanceof Element && event.target.closest('.jelly-todo-cal-pop, .jelly-todo-repeat-pop') !== null) return;
          if (wrapRef.current !== null && wrapRef.current.contains(event.target)) return;
          if (menuRef.current !== null && menuRef.current.contains(event.target)) return;
          setOpen(false);
        };
        const key = (event) => {
          if (event.key !== 'Escape') return;
          event.stopPropagation();
          setOpen(false);
        };
        document.addEventListener('pointerdown', away, true);
        document.addEventListener('keydown', key, true);
        return () => {
          document.removeEventListener('pointerdown', away, true);
          document.removeEventListener('keydown', key, true);
        };
      }, [open]);

      const insert = (name) => {
        const actions = props.inputActions;
        if (actions === null || actions === undefined) return;
        const text = `/${name} `;
        try {
        if (draft.trim().length === 0) {
          actions.setDraft(text);
        } else {
            const span = typeof actions.captureInsertion === 'function' ? actions.captureInsertion() : null;
            const separator = /\s$/.test(draft) ? '' : ' ';
            if (span === null || actions.insertText(separator + text, span) !== true) {
              actions.setDraft(`${draft}${separator}${text}`);
            }
          }
        } catch {
          /* an input that refuses the insertion leaves the draft untouched */
        }
        setOpen(false);
        setHovered(null);
      };

      const rows = open ? entries.map((entry) => {
        const display = entry.alias.trim().length > 0 ? entry.alias : entry.skill.name;
        return h(
          'button',
          {
            key: entry.skill.name,
            type: 'button',
            role: 'menuitem',
            className: 'jelly-tool-menu-row jelly-tool-menu-row-skill',
            'data-skill-name': entry.skill.name,
            onMouseDown: (event) => event.preventDefault(),
            onMouseEnter: () => setHovered(entry),
            onFocus: () => setHovered(entry),
            onClick: () => insert(entry.skill.name),
          },
          h('span', { className: 'jelly-tool-menu-name' }, display),
          entry.alias.trim().length > 0 && entry.alias !== entry.skill.name
            ? h('span', { className: 'jelly-tool-menu-origin' }, entry.skill.name)
            : null,
          entry.pinned ? h('span', { className: 'jelly-tool-menu-pin' }, t('toolboxPinned')) : null,
        );
      }) : null;
      const previewDescription = hovered !== null && typeof hovered.skill.description === 'string'
        ? hovered.skill.description
        : '';
      const previewWhenToUse = hovered !== null && typeof hovered.skill.whenToUse === 'string'
        ? hovered.skill.whenToUse
        : '';

      return h(
        'span',
        { className: 'jelly-tool-wrap', ref: wrapRef },
        h(
          'button',
          {
            type: 'button',
            className: 'jelly-tool-trigger',
            'aria-label': t('toolboxSkillMenuTitle'),
            'aria-haspopup': 'menu',
            'aria-expanded': open ? 'true' : 'false',
            title: t('toolboxSkillMenuTitle'),
            onMouseDown: (event) => event.preventDefault(),
            onClick: () => {
              if (open) {
                setOpen(false);
                setHovered(null);
              } else {
                setHovered(null);
                setMenuStyle(positionMenu());
                setOpen(true);
              }
            },
          },
          h(ToolboxSkillIcon),
        ),
        open
          ? portalComposerMenu(
              h(
                'div',
                { ref: menuRef, className: 'jelly-tool-menu jelly-tool-menu-skill', role: 'menu', 'aria-label': t('toolboxSkillMenuTitle'), 'aria-busy': catalog.status === 'loading' || catalog.status === 'idle' ? 'true' : 'false', style: menuStyle ?? undefined },
              h(
                'div',
                { className: 'jelly-tool-menu-head' },
                h('span', { className: 'jelly-tool-menu-title' }, t('toolboxSkillMenuTitle')),
                h('span', { className: 'jelly-tool-menu-count' }, fillText(t('toolboxSkillMenuCount'), { count: entries.length })),
              ),
              h(
                'div',
                { className: 'jelly-tool-menu-list', role: 'none' },
                typeof props.sessionId !== 'string' || props.sessionId.length === 0
                  ? h('p', { className: 'jelly-tool-menu-empty' }, t('toolboxSkillNoSession'))
                  : (catalog.status === 'loading' || catalog.status === 'idle') && entries.length === 0
                    ? h('p', { className: 'jelly-tool-menu-empty' }, t('toolboxSkillMenuLoading'))
                    : catalog.status === 'error' && entries.length === 0
                    ? h(
                        'p',
                        { className: 'jelly-tool-menu-empty' },
                        t('toolboxSkillMenuError'),
                        h('button', { type: 'button', className: 'jelly-tool-menu-retry', onMouseDown: (event) => event.preventDefault(), onClick: retry }, t('toolboxSkillRefresh')),
                      )
                      : entries.length === 0
                      ? h('p', { className: 'jelly-tool-menu-empty' }, t('toolboxSkillMenuEmpty'))
                      : rows,
              ),
              // Reserve the preview's full height before the first hover:
              // growing the bottom-anchored menu on mouseenter moves the row
              // under the pointer, which fires another enter and makes the
              // list twitch. A fixed frame keeps every row still.
              h(
                'div',
                { className: 'jelly-tool-preview jelly-tool-preview-fixed', 'aria-hidden': 'true' },
                h('span', { className: 'jelly-tool-preview-label' }, t('toolboxSkillPreviewLabel')),
                h(
                  'div',
                  { className: 'jelly-tool-preview-body' },
                  hovered === null ? t('toolboxSkillPreviewHint') : previewDescription,
                ),
                hovered !== null && previewWhenToUse.length > 0
                  ? h('div', { className: 'jelly-tool-preview-note' }, `${t('toolboxSkillWhenToUse')} · ${previewWhenToUse}`)
                  : null,
                hovered !== null
                  ? h('div', { className: 'jelly-tool-preview-meta' }, `${t('toolboxSkillInvoke')} /${hovered.skill.name}`)
                  : null,
              ),
              h('p', { className: 'jelly-tool-menu-foot' }, t('toolboxSkillMenuHint')),
              ),
            )
          : null,
      );
    }

    /**
     * A month grid drawn in the settings card's own material.
     *
     * The browser's native date picker opens a blue OS calendar that has no
     * relationship to this surface. This popover keeps the same paper, ink
     * and neutral selection as the rest of the toolbox; the selected day is
     * an ink-filled square, never a blue pill.
     */
    function TodoCalendarPopover({ t, value, triggerRef, onSelect, onClose, placement = 'below' }) {
      const start = todoDayFromKey(value);
      const [view, setView] = useState({ year: start.getFullYear(), month: start.getMonth() });
      const [draftDay, setDraftDay] = useState(value);
      const [place, setPlace] = useState({ left: -9999, top: -9999 });
      const popRef = useRef(null);

      useEffect(() => {
        let lastPlacement = 0;
        const placePopover = () => {
          const now = Date.now();
          if (now - lastPlacement < 16) return;
          lastPlacement = now;
          const box = triggerRef.current === null ? null : triggerRef.current.getBoundingClientRect();
          if (box === null) return;
          const pop = popRef.current;
          const width = pop === null ? 292 : pop.offsetWidth;
          const height = pop === null ? 356 : pop.offsetHeight;
          const viewportWidth = globalThis.innerWidth || 1200;
          const viewportHeight = globalThis.innerHeight || 800;
          const useLeft = placement === 'left' && box.left - width - 8 >= 8;
          const left = useLeft
            ? box.left - width - 8
            : Math.max(8, Math.min(box.left, viewportWidth - width - 8));
          const top = useLeft
            ? Math.max(8, Math.min(box.top - 4, viewportHeight - height - 8))
            : box.bottom + height + 8 <= viewportHeight
              ? box.bottom + 6
              : Math.max(8, box.top - height - 6);
          setPlace((current) => (current.left === left && current.top === top ? current : { left, top }));
        };
        placePopover();
        globalThis.addEventListener?.('resize', placePopover);
        globalThis.addEventListener?.('scroll', placePopover, true);
        return () => {
          globalThis.removeEventListener?.('resize', placePopover);
          globalThis.removeEventListener?.('scroll', placePopover, true);
        };
      }, [placement, triggerRef]);

      useEffect(() => {
        const away = (event) => {
          if (!(event.target instanceof Node)) return;
          if (popRef.current !== null && popRef.current.contains(event.target)) return;
          if (triggerRef.current !== null && triggerRef.current.contains(event.target)) return;
          onClose();
        };
        const key = (event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          onClose();
        };
        document.addEventListener('pointerdown', away, true);
        document.addEventListener('keydown', key, true);
        return () => {
          document.removeEventListener('pointerdown', away, true);
          document.removeEventListener('keydown', key, true);
        };
      }, []);

      const first = new Date(view.year, view.month, 1);
      const offset = (first.getDay() + 6) % 7;
      const today = todoDayValue(Date.now());
      const cells = Array.from({ length: 42 }, (_, index) => {
        const at = new Date(view.year, view.month, 1 - offset + index);
        return {
          key: todoDayValue(at.getTime()),
          day: at.getDate(),
          inMonth: at.getMonth() === view.month,
        };
      });
      const weekdays = t('todoWeekdays').split(/\s+/);
      const previousMonth = () => setView((current) => (
        current.month === 0 ? { year: current.year - 1, month: 11 } : { ...current, month: current.month - 1 }
      ));
      const nextMonth = () => setView((current) => (
        current.month === 11 ? { year: current.year + 1, month: 0 } : { ...current, month: current.month + 1 }
      ));

      return ReactDOM.createPortal(
        h(
          'div',
          {
            ref: popRef,
            className: 'jelly-todo-cal-pop',
            role: 'dialog',
            'aria-label': t('todoReminderDate'),
            style: { left: `${place.left}px`, top: `${place.top}px` },
          },
          h(
            'div',
            { className: 'jelly-todo-cal-head' },
            h(
              'button',
              { type: 'button', className: 'jelly-todo-cal-nav', 'aria-label': t('todoPrevMonth'), onClick: previousMonth },
              h(NativeIcon, { name: 'dsw-icon-chevron-left-outline-regular', size: 14 }),
            ),
            h('b', { className: 'jelly-todo-cal-title' }, fillText(t('todoMonthTitle'), { year: view.year, month: view.month + 1 })),
            h(
              'button',
              { type: 'button', className: 'jelly-todo-cal-nav', 'aria-label': t('todoNextMonth'), onClick: nextMonth },
              h(NativeIcon, { name: 'dsw-icon-chevron-right-outline-regular', size: 14 }),
            ),
          ),
          h(
            'div',
            { className: 'jelly-todo-cal-dow' },
            weekdays.map((label, index) => h('span', { key: `${index}-${label}` }, label)),
          ),
          h(
            'div',
            { className: 'jelly-todo-cal-grid' },
            cells.map((cell) => h(
              'button',
              {
                key: cell.key,
                type: 'button',
                className: 'jelly-todo-cal-day',
                'data-outside': cell.inMonth ? 'false' : 'true',
                'data-today': cell.key === today ? 'true' : 'false',
                'data-selected': cell.key === draftDay ? 'true' : 'false',
                'data-day': cell.key,
                'aria-pressed': cell.key === draftDay ? 'true' : 'false',
                onClick: () => setDraftDay(cell.key),
              },
              String(cell.day),
            )),
          ),
          h(
            'div',
            { className: 'jelly-todo-cal-foot' },
            h(
              'button',
              { type: 'button', className: 'jelly-todo-cal-today', onClick: () => setDraftDay(todoDayValue(Date.now())) },
              t('todoToday'),
            ),
            h(
              'div',
              { className: 'jelly-todo-cal-actions' },
              h('span', { className: 'jelly-todo-cal-hint' }, t('todoCalendarHint')),
              h('button', { type: 'button', className: 'jelly-todo-cal-confirm', onClick: () => onSelect(draftDay) }, t('todoConfirm')),
            ),
          ),
        ),
        globalThis.document?.body ?? globalThis.document?.documentElement,
      );
    }

    /**
     * The repeat chooser. It is a small neutral listbox instead of a native
     * <select>, because the operating system paints the highlighted option
     * with its own blue and ignores the calendar's paper-and-ink selection.
     */
    function TodoRepeatPopover({ t, value, triggerRef, onSelect, onClose }) {
      const [place, setPlace] = useState({ left: -9999, top: -9999 });
      const popRef = useRef(null);
      const options = [
        { value: 'none', label: t('todoRepeatNone') },
        { value: 'day', label: t('todoRepeatDay') },
        { value: 'week', label: t('todoRepeatWeek') },
        { value: 'month', label: t('todoRepeatMonth') },
      ];

      useEffect(() => {
        const box = triggerRef.current?.getBoundingClientRect();
        if (box === undefined) return;
        const pop = popRef.current;
        const width = pop?.offsetWidth || 104;
        const height = pop?.offsetHeight || 132;
        const left = Math.max(8, Math.min(box.left, (globalThis.innerWidth || 1200) - width - 8));
        const top = box.bottom + height + 8 <= (globalThis.innerHeight || 800)
          ? box.bottom + 4
          : Math.max(8, box.top - height - 4);
        setPlace({ left, top, width });
      }, [triggerRef]);

      useEffect(() => {
        const pop = popRef.current;
        const selected = pop?.querySelector('[data-selected="true"]');
        if (selected instanceof HTMLElement) selected.focus();
      }, []);

      useEffect(() => {
        const away = (event) => {
          if (!(event.target instanceof Node)) return;
          if (popRef.current !== null && popRef.current.contains(event.target)) return;
          if (triggerRef.current !== null && triggerRef.current.contains(event.target)) return;
          onClose();
        };
        const key = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            onClose();
          }
        };
        document.addEventListener('pointerdown', away, true);
        document.addEventListener('keydown', key, true);
        return () => {
          document.removeEventListener('pointerdown', away, true);
          document.removeEventListener('keydown', key, true);
        };
      }, []);

      const onKeyDown = (event) => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        const buttons = [...event.currentTarget.querySelectorAll('[role="option"]')];
        const current = buttons.indexOf(document.activeElement);
        if (current < 0) {
          buttons[event.key === 'ArrowDown' ? 0 : buttons.length - 1]?.focus();
          return;
        }
        const next = event.key === 'ArrowDown'
          ? (current + 1) % buttons.length
          : (current - 1 + buttons.length) % buttons.length;
        buttons[next]?.focus();
      };

      return ReactDOM.createPortal(
        h(
          'div',
          {
            ref: popRef,
            className: 'jelly-todo-repeat-pop',
            role: 'listbox',
            'aria-label': t('todoRepeat'),
            style: { left: `${place.left}px`, top: `${place.top}px`, width: `${place.width}px` },
            onKeyDown,
          },
          options.map((option) => h(
            'button',
            {
              key: option.value,
              type: 'button',
              role: 'option',
              className: 'jelly-todo-repeat-option',
              'data-value': option.value,
              'data-selected': option.value === value ? 'true' : undefined,
              'aria-selected': option.value === value ? 'true' : 'false',
              onMouseDown: (event) => event.preventDefault(),
              onClick: () => onSelect(option.value),
            },
            option.label,
          )),
        ),
        globalThis.document?.body ?? globalThis.document?.documentElement,
      );
    }

    /**
    * The reminder sub-form of the todo editor.
     *
     * One date trigger and one two-drum time field. The calendar is owned by
     * the card; the drums show only the live center digit and answer each
     * notch with a spring and a hardware pulse. Clearing returns the todo to
     * a plain note shape.
     */
    function TodoReminderField({ t, value, onChange, repeatEvery = 0, repeatUnit = 'day', onRepeatChange, compact = false }) {
      const enabled = Number.isFinite(value) && value > 0;
      const parts = todoReminderParts(enabled ? value : todoDefaultReminder());
      const now = Date.now();
      const dateRef = useRef(null);
      const repeatRef = useRef(null);
      const [calendarOpen, setCalendarOpen] = useState(false);
      const [repeatOpen, setRepeatOpen] = useState(false);
      const setTime = (hours, minutes) => onChange(todoStamp(parts.day, hours, minutes));
      const setDay = (day) => onChange(todoStamp(day, parts.hours, parts.minutes));
      const past = enabled && value <= now;
      const repeatUnitKey = repeatUnit === 'week' ? 'todoRepeatUnitWeek' : repeatUnit === 'month' ? 'todoRepeatUnitMonth' : 'todoRepeatUnitDay';
      const repeatOptionKey = repeatUnit === 'week' ? 'todoRepeatWeek' : repeatUnit === 'month' ? 'todoRepeatMonth' : 'todoRepeatDay';
      const repeatTriggerLabel = repeatEvery > 0 ? t(repeatOptionKey) : t('todoRepeatNone');
      return h(
        'div',
        { className: 'jelly-todo-remind' },
        h(
          'div',
          { className: 'jelly-todo-remind-head' },
          h('span', { className: 'jelly-todo-remind-label' }, t('todoReminder')),
          enabled
            ? h('span', { className: 'jelly-todo-remind-summary', 'data-overdue': past ? 'true' : undefined }, todoReminderLabel(value, t, now))
            : h('span', { className: 'jelly-todo-remind-summary' }, t('todoReminderOff')),
        ),
        enabled
          ? h(
              'div',
              { className: 'jelly-todo-remind-body' },
              h(
                'div',
                { className: 'jelly-todo-remind-date-row' },
                h('span', { className: 'jelly-todo-remind-key' }, t('todoReminderDateShort')),
                h(
                  'div',
                  { className: 'jelly-todo-remind-controls' },
                  h(
                    'button',
                    {
                      ref: dateRef,
                      type: 'button',
                      className: 'jelly-todo-date-trigger',
                      'aria-haspopup': 'dialog',
                      'aria-expanded': calendarOpen ? 'true' : 'false',
                      'aria-label': t('todoReminderDate'),
                      onClick: () => setCalendarOpen((open) => !open),
                    },
                    h(ToolboxCalendarIcon, { size: 14 }),
                    h('span', null, todoDayDisplay(parts.day, t, now)),
                    h(NativeIcon, { name: 'dsw-icon-chevron-down-outline-regular', size: 12 }),
                  ),
                  h('span', { className: 'jelly-todo-remind-window' }, t('todoReminderLead')),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'jelly-todo-remind-clear',
                      onClick: () => {
                        setCalendarOpen(false);
                        setRepeatOpen(false);
                        onChange(0);
                      },
                    },
                    t('todoReminderClear'),
                  ),
                ),
              ),
              h(
                'div',
                { className: 'jelly-todo-timerow' },
                h('span', { className: 'jelly-todo-remind-key' }, t('todoReminderTimeShort')),
                h(
                  'div',
                  { className: 'jelly-todo-remind-controls' },
                  h(TodoTimeWheel, {
                    t,
                    hours: parts.hours,
                    minutes: parts.minutes,
                    onChange: setTime,
                  }),
                  h('span', { className: 'jelly-todo-wheel-hint' }, t('todoReminderWheelHint')),
                ),
              ),
              h(
                'div',
                { className: 'jelly-todo-repeat' },
                h('span', { className: 'jelly-todo-remind-key' }, t('todoRepeat')),
                h(
                  'div',
                  { className: 'jelly-todo-remind-controls' },
                  h(
                    'button',
                    {
                      ref: repeatRef,
                      type: 'button',
                      className: 'jelly-todo-repeat-trigger',
                      'aria-haspopup': 'listbox',
                      'aria-expanded': repeatOpen ? 'true' : 'false',
                      'aria-label': t('todoRepeat'),
                      onClick: () => setRepeatOpen((open) => !open),
                    },
                    h('span', null, repeatTriggerLabel),
                    h(NativeIcon, { name: 'dsw-icon-chevron-down-outline-regular', size: 12 }),
                  ),
                  repeatEvery > 0
                    ? h(
                        'span',
                        { className: 'jelly-todo-repeat-every' },
                        h('span', null, t('todoEvery')),
                        h(TodoTimeDrum, {
                          label: t('todoRepeatCount'),
                          value: repeatEvery,
                          min: 1,
                          max: 99,
                          pad: false,
                          compact: true,
                          onChange: (next) => onRepeatChange(next, repeatUnit),
                        }),
                        h('span', null, t(repeatUnitKey)),
                      )
                    : null,
                ),
              ),
              past ? h('p', { className: 'jelly-todo-remind-warn', role: 'status' }, t('todoReminderPast')) : null,
            )
          : h(
              'button',
              { type: 'button', className: 'jelly-todo-remind-add', onClick: () => onChange(todoDefaultReminder()) },
              h(ToolboxAlarmIcon, { size: 14 }),
              t('todoReminderSet'),
            ),
        calendarOpen
          ? h(TodoCalendarPopover, {
              t,
              value: parts.day,
              triggerRef: dateRef,
              placement: compact ? 'left' : 'below',
              onSelect: (day) => {
                setDay(day);
                setCalendarOpen(false);
              },
              onClose: () => setCalendarOpen(false),
            })
          : null,
        repeatOpen
          ? h(TodoRepeatPopover, {
              t,
              value: repeatEvery > 0 ? repeatUnit : 'none',
              triggerRef: repeatRef,
              onSelect: (unit) => {
                if (unit === 'none') onRepeatChange(0, 'day');
                else onRepeatChange(repeatEvery > 0 ? repeatEvery : 1, unit);
                setRepeatOpen(false);
              },
              onClose: () => setRepeatOpen(false),
            })
          : null,
      );
    }

    /**
     * The shared todo editor used by the settings card and the composer menu.
     * `initial` is `{ id, name, text, remindAt }`; `onSave` receives the same
     * shape after trimming the short name and normalising the reminder stamp.
     */
    function TodoEditor({ t, initial, onSave, onCancel, compact = false }) {
      const [draft, setDraft] = useState(initial);
      useEffect(() => {
        setDraft(initial);
      }, [initial]);
      const save = () => {
        if (draft === null) return;
        onSave({
          ...draft,
          name: draft.name.trim().slice(0, TOOLBOX_MAX_NAME) || t('toolboxUntitledTodo'),
          text: draft.text.slice(0, TOOLBOX_MAX_TEXT),
          remindAt: Number.isFinite(draft.remindAt) && draft.remindAt > 0 ? Math.round(draft.remindAt) : 0,
        });
      };
      const reminderOn = Number.isFinite(draft.remindAt) && draft.remindAt > 0;
      return h(
        'div',
        { className: compact ? 'jelly-tool-menu-editor jelly-todo-editor-compact' : 'jelly-tool-editor jelly-todo-editor' },
        compact ? h('div', { className: 'jelly-tool-menu-editor-head' }, initial.id === null ? t('toolboxAddTodo') : t('toolboxEditTodo')) : null,
        h(
          'label',
          { className: compact ? 'jelly-tool-menu-field' : 'jelly-tool-field' },
          h('span', null, t('toolboxName')),
          h('input', {
            className: 'jelly-tool-input',
            value: draft.name,
            maxLength: TOOLBOX_MAX_NAME,
            placeholder: t('toolboxTodoNamePlaceholder'),
            'aria-label': t('toolboxName'),
            onChange: (event) => setDraft({ ...draft, name: event.currentTarget.value }),
          }),
        ),
        h(
          'label',
          { className: compact ? 'jelly-tool-menu-field' : 'jelly-tool-field' },
          h('span', null, t('toolboxText')),
          h('textarea', {
            className: 'jelly-tool-textarea',
            value: draft.text,
            rows: 3,
            maxLength: TOOLBOX_MAX_TEXT,
            placeholder: t('toolboxTodoTextPlaceholder'),
            'aria-label': t('toolboxText'),
            onChange: (event) => setDraft({ ...draft, text: event.currentTarget.value }),
          }),
        ),
        h(TodoReminderField, {
          t,
          value: draft.remindAt,
          onChange: (remindAt) => setDraft({
            ...draft,
            remindAt,
            ...(remindAt > 0 ? {} : { repeatEvery: 0, repeatUnit: 'day' }),
          }),
          repeatEvery: draft.repeatEvery,
          repeatUnit: draft.repeatUnit,
          onRepeatChange: (every, unit) => setDraft({ ...draft, repeatEvery: every, repeatUnit: unit }),
          compact,
        }),
        h(
          'div',
          {
            className: compact ? 'jelly-tool-menu-editor-actions' : 'jelly-tool-editor-actions',
            'data-remind': reminderOn ? 'true' : undefined,
          },
          h('button', { type: 'button', className: 'jelly-button', onClick: save }, t('toolboxSave')),
          h('button', { type: 'button', className: 'jelly-button jelly-button-quiet', onClick: onCancel }, t('toolboxCancel')),
        ),
      );
    }

    /** One library card: add, edit, duplicate, delete, pin and drag-order. */
    function ToolLibrary({ t, kind, titleKey, copyKey, addKey, emptyKey, namePlaceholder, textPlaceholder }) {
      const toolbox = useToolbox();
      const items = orderedToolboxItems(toolbox[kind]);
      const [editing, setEditing] = useState(null);
      const [dragId, setDragId] = useState(null);
      const [overId, setOverId] = useState(null);
      const [notice, setNotice] = useState('');

      const beginAdd = () => {
        setNotice('');
        setEditing({ id: null, name: '', text: '' });
      };

      const beginEdit = (item) => {
        setNotice('');
        setEditing({ id: item.id, name: item.name, text: item.text });
      };

      const save = () => {
        if (editing === null) return;
        const name = editing.name.trim().slice(0, TOOLBOX_MAX_NAME)
          || (kind === 'notes' ? t('toolboxUntitledNote') : t('toolboxUntitledPrompt'));
        const text = editing.text.slice(0, TOOLBOX_MAX_TEXT);
        const current = readToolbox();
        const list = current[kind];
        if (editing.id === null && list.length >= TOOLBOX_MAX_ITEMS) {
          setNotice(fillText(t('toolboxLimit'), { count: TOOLBOX_MAX_ITEMS }));
          return;
        }
        mutateToolbox(kind, (entries) =>
          editing.id === null
            ? (kind === 'notes'
                ? addNewToolboxItem(entries, { id: toolboxId(kind), name, text, pinned: false, createdAt: Date.now(), updatedAt: Date.now() })
                : [...entries, { id: toolboxId(kind), name, text, pinned: false, createdAt: Date.now(), updatedAt: Date.now() }])
            : entries.map((entry) => (entry.id === editing.id ? { ...entry, name, text, updatedAt: Date.now() } : entry)),
        );
        setEditing(null);
      };

      const duplicate = (item) => {
        if (items.length >= TOOLBOX_MAX_ITEMS) {
          setNotice(fillText(t('toolboxLimit'), { count: TOOLBOX_MAX_ITEMS }));
          return;
        }
        mutateToolbox(kind, (entries) => duplicateToolboxItem(entries, item.id, t('toolboxCopySuffix')));
      };

      const remove = (item) => {
        mutateToolbox(kind, (entries) => entries.filter((entry) => entry.id !== item.id));
        if (editing !== null && editing.id === item.id) setEditing(null);
      };

      const pin = (item) => {
        mutateToolbox(kind, (entries) => toggleToolboxPin(entries, item.id));
      };

      const move = (fromId, toId) => {
        mutateToolbox(kind, (entries) => moveToolboxItem(orderedToolboxItems(entries), fromId, toId));
      };

      const action = (label, glyph, onClick) =>
        h(
          'button',
          {
            type: 'button',
            className: 'jelly-tool-icon-button',
            title: label,
            'aria-label': label,
            onMouseDown: (event) => event.preventDefault(),
            onClick: onClick,
          },
          glyph,
        );

      const rows = items.map((item, index) =>
        h(
          'div',
          {
            key: item.id,
            className: 'jelly-tool-row',
            draggable: editing === null,
            'data-toolbox-id': item.id,
            'data-toolbox-kind': kind,
            'data-pinned': item.pinned ? 'true' : 'false',
            'data-dragging': dragId === item.id ? 'true' : undefined,
            'data-drop': overId === item.id && dragId !== item.id ? 'true' : undefined,
            onDragStart: (event) => {
              if (editing !== null) return;
              setDragId(item.id);
              if (event.dataTransfer) {
                event.dataTransfer.effectAllowed = 'move';
                try {
                  event.dataTransfer.setData('text/plain', item.id);
                } catch {
                  /* a read-only dataTransfer must not cancel the move */
                }
              }
            },
            onDragOver: (event) => {
              if (dragId === null || dragId === item.id) return;
              const source = items.find((entry) => entry.id === dragId);
              if (source === undefined || source.pinned !== item.pinned) return;
              event.preventDefault();
              if (overId !== item.id) setOverId(item.id);
            },
            onDrop: (event) => {
              event.preventDefault();
              const source = items.find((entry) => entry.id === dragId);
              if (dragId !== null && dragId !== item.id && source !== undefined && source.pinned === item.pinned) move(dragId, item.id);
              setDragId(null);
              setOverId(null);
            },
            onDragEnd: () => {
              setDragId(null);
              setOverId(null);
            },
            onKeyDown: (event) => {
              if (!event.altKey || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
              event.preventDefault();
              mutateToolbox(kind, (entries) => nudgeToolboxItem(entries, item.id, event.key === 'ArrowUp' ? -1 : 1));
            },
            tabIndex: 0,
            role: 'listitem',
          },
          h('span', { className: 'jelly-tool-grip', 'aria-hidden': 'true' }, h(NativeIcon, { name: 'dsw-icon-drag-handle-outline-regular', size: 14 })),
          h(
            'div',
            { className: 'jelly-tool-row-main' },
            h(
              'span',
              { className: 'jelly-tool-row-title' },
              h('span', { className: 'jelly-tool-row-name', title: item.text }, item.name || t('toolboxUntitled')),
              item.pinned ? h('span', { className: 'jelly-tool-row-pin' }, t('toolboxPinned')) : null,
            ),
            h('span', { className: 'jelly-tool-row-hint' }, item.text.length > 0 ? item.text.slice(0, 92) : t('toolboxEmptyText')),
          ),
          h(
            'span',
            { className: 'jelly-tool-row-actions' },
            action(item.pinned ? t('toolboxUnpin') : t('toolboxPin'), h(ToolboxPinIcon), () => pin(item)),
            action(t('toolboxCopy'), h(ToolboxCopyIcon), () => duplicate(item)),
            action(t('toolboxEdit'), h(ToolboxEditIcon), () => beginEdit(item)),
            action(t('toolboxDelete'), h(ToolboxTrashIcon), () => remove(item)),
          ),
        ),
      );

      return h(
        'article',
        { className: 'jelly-tool-card', 'data-toolbox-card': kind },
        h(
          'div',
          { className: 'jelly-tool-card-head' },
          h('span', { className: 'jelly-tool-card-icon', 'aria-hidden': 'true' }, kind === 'notes' ? h(ToolboxNoteIcon, { size: 16 }) : h(ToolboxPromptIcon, { size: 16 })),
          h('h4', null, t(titleKey)),
          h('span', { className: 'jelly-tool-count' }, fillText(t('toolboxCardCount'), { count: items.length })),
        ),
        h('p', { className: 'jelly-tool-copy' }, t(copyKey)),
        editing !== null
          ? h(
              'div',
              { className: 'jelly-tool-editor' },
              h(
                'label',
                { className: 'jelly-tool-field' },
                h('span', null, t('toolboxName')),
                h('input', {
                  className: 'jelly-tool-input',
                  value: editing.name,
                  maxLength: TOOLBOX_MAX_NAME,
                  placeholder: namePlaceholder,
                  'aria-label': t('toolboxName'),
                  onChange: (event) => setEditing({ ...editing, name: event.currentTarget.value }),
                }),
              ),
              h(
                'label',
                { className: 'jelly-tool-field' },
                h('span', null, t('toolboxText')),
                h('textarea', {
                  className: 'jelly-tool-textarea',
                  value: editing.text,
                  rows: 4,
                  maxLength: TOOLBOX_MAX_TEXT,
                  placeholder: textPlaceholder,
                  'aria-label': t('toolboxText'),
                  onChange: (event) => setEditing({ ...editing, text: event.currentTarget.value }),
                }),
              ),
              h(
                'div',
                { className: 'jelly-tool-editor-actions' },
                h('button', { type: 'button', className: 'jelly-button', onClick: save }, t('toolboxSave')),
                h('button', { type: 'button', className: 'jelly-button jelly-button-quiet', onClick: () => setEditing(null) }, t('toolboxCancel')),
              ),
            )
          : null,
        h(
          'div',
          { className: 'jelly-tool-list', role: 'list' },
          items.length === 0 ? h('p', { className: 'jelly-tool-empty' }, t(emptyKey)) : rows,
        ),
        h(
          'div',
          { className: 'jelly-tool-actions' },
          h('button', { type: 'button', className: 'jelly-button', onClick: beginAdd }, h(ToolboxPlusIcon), t(addKey)),
          notice.length > 0 ? h('span', { className: 'jelly-tool-notice', role: 'status' }, notice) : null,
        ),
      );
    }

    /**
     * The todo card: the note library's management grammar, plus a checkbox
     * and a reminder field. The row keeps the whole task visible at a glance;
     * the full text stays one hover away on the short name.
     */
    function TodoLibrary({ t }) {
      const toolbox = useToolbox();
      const renderNow = Date.now();
      const items = orderedToolboxItems(toolbox.todos);
      const [editing, setEditing] = useState(null);
      const [dragId, setDragId] = useState(null);
      const [overId, setOverId] = useState(null);
      const [notice, setNotice] = useState('');
      const [preview, setPreview] = useState(null);

      useEffect(() => {
        if (preview === null) return undefined;
        const hide = () => setPreview(null);
        globalThis.addEventListener?.('scroll', hide, true);
        return () => globalThis.removeEventListener?.('scroll', hide, true);
      }, [preview]);

      const beginAdd = () => {
        setNotice('');
        setEditing({ id: null, name: '', text: '', remindAt: 0, repeatEvery: 0, repeatUnit: 'day' });
      };

      const beginEdit = (item) => {
        setNotice('');
        setEditing({ id: item.id, name: item.name, text: item.text, remindAt: item.remindAt, repeatEvery: item.repeatEvery, repeatUnit: item.repeatUnit });
      };

      const save = (draft) => {
        if (editing === null) return;
        const current = readToolbox();
        if (editing.id === null && current.todos.length >= TOOLBOX_MAX_ITEMS) {
          setNotice(fillText(t('toolboxLimit'), { count: TOOLBOX_MAX_ITEMS }));
          return;
        }
        mutateToolbox('todos', (entries) => (
          editing.id === null
            ? addNewToolboxItem(entries, { ...draft, repeatAnchor: todoRepeatAnchorForSave(null, draft), id: toolboxId('todo'), pinned: false, done: false, remindedAt: 0, createdAt: Date.now(), updatedAt: Date.now() })
            : entries.map((entry) => (
                entry.id === editing.id
                  ? { ...entry, ...draft, repeatAnchor: todoRepeatAnchorForSave(entry, draft), remindedAt: entry.remindAt === draft.remindAt ? entry.remindedAt : 0, updatedAt: Date.now() }
                  : entry
              ))
        ));
        setEditing(null);
      };

      const toggle = (item) => {
        mutateToolbox('todos', (entries) => completeTodoEntries(entries, item.id));
      };

      const duplicate = (item) => {
        if (items.length >= TOOLBOX_MAX_ITEMS) {
          setNotice(fillText(t('toolboxLimit'), { count: TOOLBOX_MAX_ITEMS }));
          return;
        }
        mutateToolbox('todos', (entries) => duplicateToolboxItem(entries, item.id, t('toolboxCopySuffix')));
      };

      const remove = (item) => {
        mutateToolbox('todos', (entries) => entries.filter((entry) => entry.id !== item.id));
        if (editing !== null && editing.id === item.id) setEditing(null);
      };

      const pin = (item) => {
        mutateToolbox('todos', (entries) => toggleToolboxPin(entries, item.id));
      };

      const move = (fromId, toId) => {
        mutateToolbox('todos', (entries) => moveToolboxItem(orderedToolboxItems(entries), fromId, toId));
      };

      const action = (label, glyph, onClick) =>
        h(
          'button',
          {
            type: 'button',
            className: 'jelly-tool-icon-button',
            title: label,
            'aria-label': label,
            onMouseDown: (event) => event.preventDefault(),
            onClick,
          },
          glyph,
        );

      const showPreview = (item, event) => {
        if (item.text.length === 0) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const viewportWidth = globalThis.innerWidth || 1200;
        const viewportHeight = globalThis.innerHeight || 800;
        const width = Math.min(360, Math.max(160, viewportWidth - 24));
        setPreview({
          name: item.name || t('toolboxUntitled'),
          text: item.text,
          left: Math.max(8, Math.min(rect.left, viewportWidth - width - 8)),
          top: Math.max(8, Math.min(rect.bottom + 6, viewportHeight - 150)),
          width,
        });
      };

      const rows = items.map((item, index) => {
        const done = item.done === true;
        const dueLabel = done ? '' : todoDueLabel(item, t, renderNow);
        const repeatText = todoRepeatLabel(item, t);
        return h(
          'div',
          {
            key: item.id,
            className: 'jelly-tool-row jelly-todo-row',
            draggable: editing === null,
            'data-toolbox-id': item.id,
            'data-toolbox-kind': 'todos',
            'data-done': done ? 'true' : 'false',
            'data-pinned': item.pinned ? 'true' : 'false',
            'data-dragging': dragId === item.id ? 'true' : undefined,
            'data-drop': overId === item.id && dragId !== item.id ? 'true' : undefined,
            onDragStart: (event) => {
              if (editing !== null) return;
              setDragId(item.id);
              if (event.dataTransfer) {
                event.dataTransfer.effectAllowed = 'move';
                try {
                  event.dataTransfer.setData('text/plain', item.id);
                } catch {
                  /* a read-only dataTransfer must not cancel the move */
                }
              }
            },
            onDragOver: (event) => {
              if (dragId === null || dragId === item.id) return;
              const source = items.find((entry) => entry.id === dragId);
              if (source === undefined || source.pinned !== item.pinned) return;
              event.preventDefault();
              if (overId !== item.id) setOverId(item.id);
            },
            onDrop: (event) => {
              event.preventDefault();
              const source = items.find((entry) => entry.id === dragId);
              if (dragId !== null && dragId !== item.id && source !== undefined && source.pinned === item.pinned) move(dragId, item.id);
              setDragId(null);
              setOverId(null);
            },
            onDragEnd: () => {
              setDragId(null);
              setOverId(null);
            },
            onKeyDown: (event) => {
              if (!event.altKey || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
              event.preventDefault();
              mutateToolbox('todos', (entries) => nudgeToolboxItem(entries, item.id, event.key === 'ArrowUp' ? -1 : 1));
            },
            tabIndex: 0,
            role: 'listitem',
          },
          h(
            'button',
            {
              type: 'button',
              className: 'jelly-todo-check',
              role: 'checkbox',
              'aria-checked': done ? 'true' : 'false',
              'aria-label': done ? t('todoMarkOpen') : t('todoMarkDone'),
              title: done ? t('todoMarkOpen') : t('todoMarkDone'),
              onClick: () => toggle(item),
            },
            done ? h(ToolboxCheckIcon) : null,
          ),
          h('span', { className: 'jelly-tool-grip', 'aria-hidden': 'true' }, h(NativeIcon, { name: 'dsw-icon-drag-handle-outline-regular', size: 14 })),
          h(
            'div',
            { className: 'jelly-tool-row-main' },
            h(
              'span',
              { className: 'jelly-tool-row-title' },
              h(
                'span',
                {
                  className: 'jelly-tool-row-name jelly-todo-name',
                  title: item.text,
                  tabIndex: -1,
                  onMouseEnter: (event) => showPreview(item, event),
                  onMouseLeave: () => setPreview(null),
                },
                item.name || t('toolboxUntitled'),
              ),
              item.pinned ? h('span', { className: 'jelly-tool-row-pin' }, t('toolboxPinned')) : null,
            ),
            dueLabel.length > 0 || repeatText.length > 0
              ? h(
                  'span',
                  { className: 'jelly-todo-row-meta' },
                  dueLabel.length > 0
                    ? h(
                        'span',
                        {
                          className: 'jelly-todo-remind-chip',
                          'data-overdue': !done && item.repeatEvery <= 0 && item.remindAt <= renderNow ? 'true' : undefined,
                          title: dueLabel,
                        },
                        h(ToolboxAlarmIcon, { size: 12 }),
                        dueLabel,
                      )
                    : null,
                  repeatText.length > 0
                    ? h('span', { className: 'jelly-todo-repeat-chip', title: repeatText }, repeatText)
                    : null,
                )
              : null,
            h('span', { className: 'jelly-tool-row-hint' }, item.text.length > 0 ? item.text.slice(0, 92) : t('toolboxEmptyText')),
          ),
          h(
            'span',
            { className: 'jelly-tool-row-actions' },
            action(item.pinned ? t('toolboxUnpin') : t('toolboxPin'), h(ToolboxPinIcon), () => pin(item)),
            action(t('toolboxCopy'), h(ToolboxCopyIcon), () => duplicate(item)),
            action(t('toolboxEdit'), h(ToolboxEditIcon), () => beginEdit(item)),
            action(t('toolboxDelete'), h(ToolboxTrashIcon), () => remove(item)),
          ),
        );
      });

      const openCount = items.filter((item) => item.done !== true).length;
      return h(
        'article',
        { className: 'jelly-tool-card jelly-tool-card-todos', 'data-toolbox-card': 'todos' },
        h(
          'div',
          { className: 'jelly-tool-card-head' },
          h('span', { className: 'jelly-tool-card-icon', 'aria-hidden': 'true' }, h(ToolboxTodoIcon, { size: 16 })),
          h('h4', null, t('toolboxTodoTitle')),
          h('span', { className: 'jelly-tool-count' }, fillText(t('toolboxTodoCount'), { open: openCount, count: items.length })),
        ),
        h('p', { className: 'jelly-tool-copy' }, t('toolboxTodoCopy')),
        editing !== null
          ? h(TodoEditor, {
              key: editing.id ?? 'new',
              t,
              initial: editing,
              onSave: save,
              onCancel: () => setEditing(null),
            })
          : null,
        h(
          'div',
          { className: 'jelly-tool-list jelly-todo-list', role: 'list' },
          items.length === 0 ? h('p', { className: 'jelly-tool-empty' }, t('toolboxEmptyTodo')) : rows,
        ),
        h(
          'div',
          { className: 'jelly-tool-actions' },
          h('button', { type: 'button', className: 'jelly-button', onClick: beginAdd }, h(ToolboxPlusIcon), t('toolboxAddTodo')),
          notice.length > 0 ? h('span', { className: 'jelly-tool-notice', role: 'status' }, notice) : null,
        ),
        preview === null
          ? null
          : ReactDOM.createPortal(
              h(
                'div',
                {
                  className: 'jelly-todo-hover',
                  style: { left: `${preview.left}px`, top: `${preview.top}px`, width: `${preview.width}px` },
                  role: 'tooltip',
                },
                h('span', { className: 'jelly-todo-hover-name' }, preview.name),
                h('div', { className: 'jelly-todo-hover-text' }, preview.text),
              ),
              globalThis.document?.body ?? globalThis.document?.documentElement,
            ),
      );
    }

    /**
     * The skill card: live catalog × local display preferences.
     *
     * There is no create/delete here because a skill is installed elsewhere.
     * The card's authority stops at how the catalog is presented: alias, pin
     * and order. A missing skill's preference stays in storage, hidden until
     * the skill returns.
     */
    function SkillLibrary({ t, sessionId }) {
      const toolbox = useToolbox();
      const [catalog, retry] = useSkillCatalog(sessionId);
      const entries = orderedSkillEntries(mergeSkillEntries(catalog.skills, toolbox.skills));
      /** Rebuild from the live document, not this render's prefs snapshot. */
      const liveEntries = (prefs) => orderedSkillEntries(mergeSkillEntries(catalog.skills, prefs));
      const [editing, setEditing] = useState(null);
      const [dragName, setDragName] = useState(null);
      const [overName, setOverName] = useState(null);

      const beginRename = (entry) => {
        setEditing({ name: entry.skill.name, alias: entry.alias });
      };

      const saveAlias = () => {
        if (editing === null) return;
        const alias = editing.alias.trim().slice(0, TOOLBOX_MAX_NAME);
        mutateToolbox('skills', (live) => patchSkillEntry(liveEntries(live), editing.name, { alias }, live));
        setEditing(null);
      };

      const resetAlias = (entry) => {
        mutateToolbox('skills', (live) => patchSkillEntry(liveEntries(live), entry.skill.name, { alias: '' }, live));
        if (editing !== null && editing.name === entry.skill.name) setEditing(null);
      };

      const pin = (entry) => {
        mutateToolbox('skills', (live) => materializeSkillPrefs(pinSkillEntry(liveEntries(live), entry.skill.name), live));
      };

      const move = (fromName, toName) => {
        mutateToolbox('skills', (live) => materializeSkillPrefs(moveSkillEntry(liveEntries(live), fromName, toName), live));
      };

      const action = (label, glyph, onClick) =>
        h(
          'button',
          {
            type: 'button',
            className: 'jelly-tool-icon-button',
            title: label,
            'aria-label': label,
            onMouseDown: (event) => event.preventDefault(),
            onClick: onClick,
          },
          glyph,
        );

      const rows = entries.map((entry) => {
        const display = entry.alias.trim().length > 0 ? entry.alias : entry.skill.name;
        const description = typeof entry.skill.description === 'string' && entry.skill.description.length > 0
          ? entry.skill.description
          : t('toolboxEmptyText');
        return h(
          'div',
          {
            key: entry.skill.name,
            className: 'jelly-tool-row',
            draggable: editing === null,
            'data-skill-name': entry.skill.name,
            'data-toolbox-kind': 'skills',
            'data-pinned': entry.pinned ? 'true' : 'false',
            'data-dragging': dragName === entry.skill.name ? 'true' : undefined,
            'data-drop': overName === entry.skill.name && dragName !== entry.skill.name ? 'true' : undefined,
            onDragStart: (event) => {
              if (editing !== null) return;
              setDragName(entry.skill.name);
              if (event.dataTransfer) {
                event.dataTransfer.effectAllowed = 'move';
                try {
                  event.dataTransfer.setData('text/plain', entry.skill.name);
                } catch {
                  /* a read-only dataTransfer must not cancel the move */
                }
              }
            },
            onDragOver: (event) => {
              if (dragName === null || dragName === entry.skill.name) return;
              const source = entries.find((item) => item.skill.name === dragName);
              if (source === undefined || source.pinned !== entry.pinned) return;
              event.preventDefault();
              if (overName !== entry.skill.name) setOverName(entry.skill.name);
            },
            onDrop: (event) => {
              event.preventDefault();
              const source = entries.find((item) => item.skill.name === dragName);
              if (dragName !== null && dragName !== entry.skill.name && source !== undefined && source.pinned === entry.pinned) move(dragName, entry.skill.name);
              setDragName(null);
              setOverName(null);
            },
            onDragEnd: () => {
              setDragName(null);
              setOverName(null);
            },
            onKeyDown: (event) => {
              if (!event.altKey || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
              event.preventDefault();
              mutateToolbox('skills', (live) => materializeSkillPrefs(nudgeSkillEntry(liveEntries(live), entry.skill.name, event.key === 'ArrowUp' ? -1 : 1), live));
            },
            tabIndex: 0,
            role: 'listitem',
          },
          h('span', { className: 'jelly-tool-grip', 'aria-hidden': 'true' }, h(NativeIcon, { name: 'dsw-icon-drag-handle-outline-regular', size: 14 })),
          h(
            'div',
            { className: 'jelly-tool-row-main' },
            h(
              'span',
              { className: 'jelly-tool-row-title' },
              h('span', { className: 'jelly-tool-row-name', title: description }, display),
              entry.pinned ? h('span', { className: 'jelly-tool-row-pin' }, t('toolboxPinned')) : null,
            ),
            h('span', { className: 'jelly-tool-row-hint' }, entry.alias.trim().length > 0 && entry.alias !== entry.skill.name
              ? `${entry.skill.name} · ${description.slice(0, 92)}`
              : description.slice(0, 92)),
          ),
          h(
            'span',
            { className: 'jelly-tool-row-actions' },
            action(entry.pinned ? t('toolboxUnpin') : t('toolboxPin'), h(ToolboxPinIcon), () => pin(entry)),
            action(t('toolboxSkillRename'), h(ToolboxEditIcon), () => beginRename(entry)),
            entry.alias.trim().length > 0 ? action(t('toolboxSkillResetAlias'), h(ToolboxResetIcon), () => resetAlias(entry)) : null,
          ),
        );
      });

      return h(
        'article',
        { className: 'jelly-tool-card jelly-tool-card-skills', 'data-toolbox-card': 'skills' },
        h(
          'div',
          { className: 'jelly-tool-card-head' },
          h('span', { className: 'jelly-tool-card-icon', 'aria-hidden': 'true' }, h(ToolboxSkillIcon, { size: 16, weight: 1 })),
          h('h4', null, t('toolboxSkillTitle')),
          h('span', { className: 'jelly-tool-count' }, fillText(t('toolboxCardCount'), { count: entries.length })),
        ),
        h('p', { className: 'jelly-tool-copy' }, t('toolboxSkillCopy')),
        editing !== null
          ? h(
              'div',
              { className: 'jelly-tool-editor' },
              h(
                'label',
                { className: 'jelly-tool-field' },
                h('span', null, t('toolboxSkillAlias')),
                h('input', {
                  className: 'jelly-tool-input',
                  value: editing.alias,
                  maxLength: TOOLBOX_MAX_NAME,
                  placeholder: t('toolboxSkillAliasPlaceholder'),
                  'aria-label': t('toolboxSkillAlias'),
                  onChange: (event) => setEditing({ ...editing, alias: event.currentTarget.value }),
                }),
              ),
              h('p', { className: 'jelly-tool-skill-note' }, `${t('toolboxSkillOriginal')} · ${editing.name}`),
              h(
                'div',
                { className: 'jelly-tool-editor-actions' },
                h('button', { type: 'button', className: 'jelly-button', onClick: saveAlias }, t('toolboxSave')),
                h('button', { type: 'button', className: 'jelly-button jelly-button-quiet', onClick: () => setEditing(null) }, t('toolboxCancel')),
              ),
            )
          : null,
        h(
          'div',
          { className: 'jelly-tool-list', role: 'list' },
          typeof sessionId !== 'string' || sessionId.length === 0
            ? h('p', { className: 'jelly-tool-empty' }, t('toolboxSkillNoSession'))
            : (catalog.status === 'loading' || catalog.status === 'idle') && entries.length === 0
              ? h('p', { className: 'jelly-tool-empty' }, t('toolboxSkillLoading'))
              : catalog.status === 'error' && entries.length === 0
                ? h('p', { className: 'jelly-tool-empty' }, t('toolboxSkillUnavailable'))
                : entries.length === 0
                  ? h('p', { className: 'jelly-tool-empty' }, t('toolboxSkillEmpty'))
                  : rows,
        ),
        h(
          'div',
          { className: 'jelly-tool-actions' },
          h('button', { type: 'button', className: 'jelly-button jelly-button-quiet', onClick: retry, disabled: typeof sessionId !== 'string' || catalog.status === 'loading' }, t('toolboxSkillRefresh')),
        ),
      );
    }

    /**
     * The lower-left reminder seat.
     *
     * It lives in `sidebar.footer.action`, so it is present on every panel,
     * not just the settings page. The trigger row is the always-visible part;
     * when a reminder minute arrives it opens the panel above the sidebar foot
     * by itself, over the Session list, and keeps due tasks there until they
     * are checked off or snoozed. The panel is portalled to <body> so the
     * sidebar's scroll container can never clip it.
     */
    function TodoReminderDock({ wide }) {
      useLocaleVersion();
      const t = translate();
      const toolbox = useToolbox();
      const [now, setNow] = useState(Date.now);
      const [open, setOpen] = useState(false);
      const [snoozeUntil, setSnoozeUntil] = useState(0);
      const [rowSnooze, setRowSnooze] = useState({});
      const [panelStyle, setPanelStyle] = useState(null);
      const triggerRef = useRef(null);
      const panelRef = useRef(null);
      const listRef = useRef(null);
      const reminders = reminderWindowTodos(toolbox.todos, now)
        .filter((item) => {
          const snooze = rowSnooze[item.id];
          return !(snooze !== undefined && snooze.remindAt === item.remindAt && snooze.until > now);
        });
      const next = upcomingTodos(toolbox.todos, now)[0] ?? null;
      const autoExpanded = reminders.length > 0 && (snoozeUntil === 0 || now >= snoozeUntil);
      const expanded = open || autoExpanded;
      const previousReminderCount = useRef(0);

      useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 15000);
        const onVisible = () => {
          if (document.visibilityState === 'visible') setNow(Date.now());
        };
        document.addEventListener('visibilitychange', onVisible);
        return () => {
          clearInterval(timer);
          document.removeEventListener('visibilitychange', onVisible);
        };
      }, []);

      useEffect(() => {
        if (previousReminderCount.current > 0 && reminders.length === 0) {
          setOpen(false);
          setSnoozeUntil(0);
        }
        previousReminderCount.current = reminders.length;
      }, [reminders.length]);

      useEffect(() => {
        if (snoozeUntil === 0) return undefined;
        const timer = setTimeout(() => {
          setSnoozeUntil(0);
          if (reminders.length > 0) setOpen(true);
        }, Math.max(0, snoozeUntil - Date.now()));
        return () => clearTimeout(timer);
      }, [snoozeUntil, reminders.length]);

      const place = () => {
        const rect = triggerRef.current?.getBoundingClientRect();
        if (rect === undefined) return;
        const viewportWidth = globalThis.innerWidth || 1200;
        const viewportHeight = globalThis.innerHeight || 800;
        // Keep the tray inside the sidebar's own column whenever it has room;
        // in the 56px rail it may grow right rather than become unreadable.
        const width = Math.min(360, Math.max(240, Math.round(rect.width) || 264));
        setPanelStyle({
          left: `${Math.max(8, Math.min(rect.left, viewportWidth - width - 8))}px`,
          bottom: `${Math.max(8, viewportHeight - rect.top + 8)}px`,
          width: `${width}px`,
          maxHeight: `${Math.max(180, rect.top - 18)}px`,
        });
      };

      useEffect(() => {
        if (!expanded) return undefined;
        place();
        const onResize = () => place();
        globalThis.addEventListener?.('resize', onResize);
        return () => globalThis.removeEventListener?.('resize', onResize);
      }, [expanded, wide]);

      useEffect(() => {
        if (!expanded) return undefined;
        const away = (event) => {
          if (!(event.target instanceof Node)) return;
          // The tray is deliberately persistent while a task is inside its
          // reminder window; a click elsewhere must not hide it.
          if (reminders.length > 0) return;
          if (triggerRef.current !== null && triggerRef.current.contains(event.target)) return;
          if (panelRef.current !== null && panelRef.current.contains(event.target)) return;
          setOpen(false);
        };
        const key = (event) => {
          if (event.key !== 'Escape') return;
          if (reminders.length > 0) return;
          event.stopPropagation();
          setOpen(false);
        };
        document.addEventListener('pointerdown', away, true);
        document.addEventListener('keydown', key, true);
        return () => {
          document.removeEventListener('pointerdown', away, true);
          document.removeEventListener('keydown', key, true);
        };
      }, [expanded, reminders.length]);

      useEffect(() => {
        if (!expanded) return undefined;
        const list = listRef.current;
        if (list === null) return undefined;
        const rows = [...list.querySelectorAll('.jelly-todo-reminder-row')];
        if (rows.length <= 1) return undefined;
        const rowHeight = rows[0].getBoundingClientRect().height || 84;
        let lastStep = 0;
        const onWheel = (event) => {
          if (event.deltaY === 0) return;
          event.preventDefault();
          const stamp = Date.now();
          if (stamp - lastStep < 260) return;
          const current = Math.round(list.scrollTop / rowHeight);
          const next = Math.max(0, Math.min(rows.length - 1, current + (event.deltaY > 0 ? 1 : -1)));
          if (next === current) return;
          lastStep = stamp;
          list.scrollTo({
            top: next * rowHeight,
            behavior: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ? 'auto' : 'smooth',
          });
        };
        list.addEventListener('wheel', onWheel, { passive: false });
        return () => list.removeEventListener('wheel', onWheel);
      }, [expanded, reminders.length]);

      const toggle = (item) => {
        mutateToolbox('todos', (entries) => completeTodoEntries(entries, item.id));
      };

      const snooze = (item) => {
        // Snooze is a temporary hide for this row, not a rewrite of its
        // scheduled time: the task returns after ten minutes if still open.
        const stamp = Date.now();
        const until = stamp + 10 * 60 * 1000;
        setRowSnooze((current) => {
          const next = {};
          for (const [id, entry] of Object.entries(current)) {
            if (entry === null || typeof entry !== 'object' || !(entry.until > stamp)) continue;
            // A rescheduled or deleted todo must not stay hidden by an older
            // snooze keyed only by its id.
            const row = toolbox.todos.find((todo) => todo.id === id);
            if (row !== undefined && row.remindAt === entry.remindAt) next[id] = entry;
          }
          next[item.id] = { until, remindAt: item.remindAt };
          return next;
        });
      };

      const rows = reminders.map((item) => {
        const dueAt = todoNextDueStamp(item, now);
        const late = item.repeatEvery <= 0 && item.remindAt <= now;
        const days = Math.max(0, Math.round((todoDayStart(dueAt) - todoDayStart(now)) / 86400000));
        const time = item.repeatEvery > 0 ? todoDueLabel(item, t, now) : todoReminderLabel(dueAt, t, now);
        const repeat = todoRepeatLabel(item, t);
        const baseMeta = !late && days >= 2 ? `${time} · ${fillText(t('todoDaysLeft'), { days })}` : time;
        const meta = repeat.length > 0 ? `${baseMeta} · ${repeat}` : baseMeta;
        return h(
          'div',
          { key: item.id, className: 'jelly-todo-reminder-row', role: 'listitem', 'data-todo-id': item.id, 'data-late': late ? 'true' : 'false' },
          h(
            'button',
            {
              type: 'button',
              className: 'jelly-todo-check',
              role: 'checkbox',
              'aria-checked': 'false',
              'aria-label': t('todoMarkDone'),
              title: t('todoMarkDone'),
              onClick: () => toggle(item),
            },
            null,
          ),
          h(
            'div',
            { className: 'jelly-todo-reminder-main' },
            h('span', { className: 'jelly-todo-reminder-name', title: item.text }, item.name || t('toolboxUntitled')),
            h('span', { className: 'jelly-todo-reminder-meta', 'data-late': late ? 'true' : 'false' }, meta),
            item.text.length > 0 ? h('span', { className: 'jelly-todo-reminder-text' }, item.text) : null,
          ),
          late
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'jelly-todo-reminder-snooze',
                  title: t('todoSnoozeTitle'),
                  onClick: () => snooze(item),
                },
                t('todoSnooze'),
              )
            : null,
        );
      });

      const panel = expanded
        ? ReactDOM.createPortal(
            h(
              'div',
              {
                ref: panelRef,
                className: 'jelly-todo-reminder-panel',
                role: 'dialog',
                'aria-label': t('todoReminderTitle'),
                style: panelStyle ?? { left: '-9999px', bottom: '0px', width: '320px' },
              },
              h(
                'div',
                { className: 'jelly-todo-reminder-head' },
                h('span', { className: 'jelly-todo-reminder-title' }, t('todoReminderTitle')),
                reminders.length > 0
                  ? h('span', { className: 'jelly-todo-reminder-count' }, fillText(t('todoReminderCount'), { count: reminders.length }))
                  : null,
                reminders.length === 0
                  ? h(
                      'button',
                      { type: 'button', className: 'jelly-todo-reminder-close', 'aria-label': t('todoReminderClose'), title: t('todoReminderClose'), onClick: () => setOpen(false) },
                      h(NativeIcon, { name: 'dsw-icon-close-outline-regular', size: 14 }),
                    )
                  : null,
              ),
              reminders.length === 0
                ? h(
                    'div',
                    { className: 'jelly-todo-reminder-empty' },
                    h(ToolboxAlarmIcon, { size: 18 }),
                    h('p', null, t('todoReminderNone')),
                    next === null ? null : h('span', null, fillText(t('todoReminderNext'), { time: todoReminderLabel(todoNextDueStamp(next, now), t, now), name: next.name || t('toolboxUntitled') })),
                  )
                : h('div', { ref: listRef, className: 'jelly-todo-reminder-list', role: 'list' }, rows),
            ),
            globalThis.document?.body ?? globalThis.document?.documentElement,
          )
        : null;

      return h(
        'span',
        { className: 'jelly-todo-dock-wrap' },
        h(
          'button',
          {
            ref: triggerRef,
            type: 'button',
            className: 'jelly-todo-dock',
            'data-wide': wide ? 'true' : 'false',
            'data-snooze-until': snoozeUntil > 0 ? String(snoozeUntil) : undefined,
            'aria-label': t('todoReminderTitle'),
            'aria-haspopup': 'dialog',
            'aria-expanded': expanded ? 'true' : 'false',
            title: expanded ? t('todoReminderClose') : t('todoReminderTitle'),
            onClick: () => {
              if (expanded) {
                setOpen(false);
                if (reminders.length > 0) setSnoozeUntil(Date.now() + 10 * 60 * 1000);
              } else {
                setSnoozeUntil(0);
                place();
                setOpen(true);
              }
            },
          },
          h(ToolboxAlarmIcon, { size: 16 }),
          wide ? h('span', { className: 'jelly-todo-dock-label' }, t('todoReminderTitle')) : null,
        ),
        panel,
      );
    }

    function ToolboxChapter({ t, skillSessionId }) {
      return h(
        'div',
        { className: 'jelly-toolbox' },
        h(SkillLibrary, { t, sessionId: skillSessionId }),
        h(TodoLibrary, { t }),
        h(
          'div',
          { className: 'jelly-toolbox-grid' },
          h(ToolLibrary, {
            t,
            kind: 'prompts',
            titleKey: 'toolboxPromptTitle',
            copyKey: 'toolboxPromptCopy',
            addKey: 'toolboxAddPrompt',
            emptyKey: 'toolboxEmptyPrompt',
            namePlaceholder: t('toolboxPromptNamePlaceholder'),
            textPlaceholder: t('toolboxPromptTextPlaceholder'),
          }),
          h(ToolLibrary, {
            t,
            kind: 'notes',
            titleKey: 'toolboxNoteTitle',
            copyKey: 'toolboxNoteCopy',
            addKey: 'toolboxAddNote',
            emptyKey: 'toolboxEmptyNote',
            namePlaceholder: t('toolboxNoteNamePlaceholder'),
            textPlaceholder: t('toolboxNoteTextPlaceholder'),
          }),
        ),
      );
    }

    // ── the plugin: a quiet skin, a loud boot, a small chime, a toolbox
    //
    // Four independent features live in this bundle:
    //
    //   01 开机动画   a full-screen 550C boot sequence, played once per page load
    //   02 皮肤       the system-wide still-water skin, applied to the whole shell
    //   03 提示音     a local completion tone, played when an Agent turn ends
    //   04 工具箱     a skill picker, a prompt/note library and a todo list
    //
    // The switches, previews and the sound picker are owned by the Settings
    // section below. The skin is installed only while its switch (or its preview)
    // is active, so turning it off removes every token, rule, marker and canvas
    // in one step.

    const React = require('react');
    const ReactDOM = (() => {
      try {
        const dom = require('react-dom');
        return dom !== null && dom !== undefined && typeof dom.createPortal === 'function'
          ? dom
          : { createPortal: (element) => element };
      } catch {
        // A loader without ReactDOM still renders the menu in place; the
        // fixed coordinates remain correct outside transformed ancestors.
        return { createPortal: (element) => element };
      }
    })();
    const h = React.createElement;
    const { useEffect, useRef, useState } = React;

    /** Dictionary namespace owned by this plugin. */
    const NS = 'appearance-boot';
    /** Marker on <body>; every skin rule is gated by it. */
    const BODY_MARK = 'data-dsh-appearance-boot';
    /** Where the browser remembers the chapters. The switches default to ON. */
    const SKIN_KEY = 'dsh-appearance-boot:skin';
    const BOOT_KEY = 'dsh-appearance-boot:boot';
    const SOUND_KEY = 'dsh-appearance-boot:sound';
    const SOUND_VOLUME_KEY = 'dsh-appearance-boot:sound-volume';
    const SOUND_CHOICE_KEY = 'dsh-appearance-boot:sound-choice';
    /** One uploaded sound lives in IndexedDB; it never leaves this device. */
    const SOUND_DB_NAME = 'dsh-appearance-boot:sounds';
    const SOUND_DB_STORE = 'custom';
    const SOUND_CUSTOM_MAX_BYTES = 8 * 1024 * 1024;
    /** A completion cue is short; cap decoded PCM too, not just the upload. */
    const SOUND_CUSTOM_MAX_SECONDS = 120;
    /** Some platforms report an OGG/M4A upload as application/* despite its extension. */
    const AUDIO_FILE_EXTENSION = /\.(?:mp3|wav|ogg|oga|m4a|aac|flac|opus)$/iu;
    const SOUND_VOLUME_DEFAULT = 60;
    /** Perceptual loudness curve: 100% is a near-full-scale notification. */
    const SOUND_BUILTIN_GAIN = 7.6;
    const SOUND_CUSTOM_GAIN = 3;
    /** Same-page notification for switch changes; storage events cover other tabs. */
    const CHANGE_EVENT = 'dsh-appearance-boot:change';
    /** Route served by the Host half. */
    const BOOT_SRC = '/dsh-appearance-boot/boot/550c.html';
    /** Body marker that lets the decorative water yield to the boot overlay. */
    const BOOT_PLAYING_CLASS = 'dsh-jelly-boot-playing';

    const SOURCE = '@local/dsh-appearance-boot';

    /** The built-in completion tones: synthesised in the page, never fetched. */
    const BUILTIN_SOUNDS = [
      { id: 'drop', label: 'soundDrop', meta: 'DROP' },
      { id: 'chime', label: 'soundChime', meta: 'CHIME' },
      { id: 'glass', label: 'soundGlass', meta: 'GLASS' },
      { id: 'signal', label: 'soundSignal', meta: 'SIGNAL' },
    ];

    /** A token value that is the same in the daylight and night faces. */
    const both = (value) => ({ light: value, dark: value });

    /**
     * The shell's alias tokens, re-pointed at the skin palette.
     *
     * Values reference variables declared by this plugin's stylesheet on
     * `body[data-dsh-appearance-boot]` (and on the Settings page itself); the shell's
     * own `data-ds-dark-theme` switch swaps those variables, so one layer
     * serves both appearances.
     */
    const TOKEN_OVERRIDES = {
      '--dsw-alias-bg-base': both('var(--jelly-skin-ground)'),
      '--dsw-alias-bg-layer-1': both('var(--jelly-skin-sheet)'),
      '--dsw-alias-bg-layer-2': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-bg-layer-3': both('var(--jelly-skin-sheet)'),
      '--dsw-alias-bg-overlay': both('var(--jelly-skin-paper)'),
      '--dsw-alias-bg-module-platform': both('var(--jelly-skin-sheet)'),
      '--dsw-alias-bg-document-selection': both('color-mix(in srgb, var(--jelly-skin-accent) 28%, transparent)'),
      // 0.3.0 added the pre-defined appearance picker and presentation masks;
      // keep them on the same neutral materials as the rest of the skin.
      '--dsw-alias-appearance-selected-fill': both('var(--jelly-skin-accent-soft)'),
      '--dsw-alias-appearance-selected-border': both('var(--jelly-skin-accent)'),
      '--dsw-alias-bg-mask-1': both('rgba(15,17,21,.24)'),
      '--dsw-alias-bg-mask-2': both('rgba(15,17,21,.12)'),
      '--dsw-alias-bg-mask-3': both('rgba(15,17,21,.48)'),
      '--dsw-alias-bg-mask-drop': both('rgba(249,250,251,.70)'),
      '--dsw-alias-bg-mask-photo': both('rgba(15,17,21,.88)'),
      '--dsw-alias-bg-presentation-stage': both('var(--jelly-skin-ground)'),
      '--dsw-alias-brand-primary-new-colorprimary-new-color': both('var(--jelly-skin-accent)'),
      '--dsw-alias-code-diff-added': both('color-mix(in srgb, var(--jelly-skin-ok) 8%, transparent)'),
      '--dsw-alias-code-diff-deleted': both('color-mix(in srgb, var(--jelly-skin-verm) 8%, transparent)'),
      '--dsw-alias-file-diff-added-bg': both('color-mix(in srgb, var(--jelly-skin-ok) 10%, var(--jelly-skin-sheet))'),
      '--dsw-alias-file-diff-added-gutter': both('color-mix(in srgb, var(--jelly-skin-ok) 6%, var(--jelly-skin-sheet))'),
      '--dsw-alias-file-diff-added-marker': both('var(--jelly-skin-ok)'),
      '--dsw-alias-file-diff-deleted-bg': both('color-mix(in srgb, var(--jelly-skin-verm) 10%, var(--jelly-skin-sheet))'),
      '--dsw-alias-file-diff-deleted-gutter': both('color-mix(in srgb, var(--jelly-skin-verm) 6%, var(--jelly-skin-sheet))'),
      '--dsw-alias-file-diff-deleted-marker': both('var(--jelly-skin-verm)'),
      // 0.2.2-rc.2 split the old settings-card pair into the general card tokens
      // and added the surfaces below. They are declared against the shell's
      // static palette, so a skin that only repoints the older aliases leaves
      // cards, hover cards, notifications, menus, charts and chat code blocks
      // in the unskinned palette. Keep every new alias on the same neutral
      // materials as the rest of the skin.
      '--dsw-alias-card-fill': both('var(--jelly-skin-sheet)'),
      '--dsw-alias-card-fill-hover': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-card-tile-fill': both('var(--jelly-skin-bubble)'),
      // Older settings-card and onboarding aliases are still shipped by the
      // 0.3.0 theme bundle; keep them on the same neutral materials.
      '--dsw-alias-settings-card-fill': both('var(--jelly-skin-sheet)'),
      '--dsw-alias-settings-card-stroke': both('var(--jelly-skin-rule)'),
      '--dsw-alias-onboarding-accent': both('var(--jelly-skin-accent)'),
      '--dsw-alias-onboarding-card-fill': both('var(--jelly-skin-sheet)'),
      '--dsw-alias-onboarding-checkbox-border': both('var(--jelly-skin-rule-2)'),
      '--dsw-alias-onboarding-secondary-fill': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-border-selected': both('var(--jelly-skin-accent)'),
      '--dsw-alias-hovercard-bg': both('var(--jelly-skin-window)'),
      '--dsw-alias-hovercard-label-primary': both('var(--jelly-skin-window-ink)'),
      '--dsw-alias-hovercard-label-secondary': both('color-mix(in srgb, var(--jelly-skin-window-ink) 72%, transparent)'),
      '--dsw-alias-hovercard-label-tertiary': both('color-mix(in srgb, var(--jelly-skin-window-ink) 54%, transparent)'),
      '--dsw-alias-hovercard-state-done': both('var(--jelly-skin-jelly-purple)'),
      '--dsw-alias-hovercard-state-error': both('var(--jelly-skin-verm)'),
      '--dsw-alias-toast-action': both('var(--jelly-skin-accent)'),
      '--dsw-alias-tooltip-label': both('var(--jelly-skin-ink)'),
      '--dsw-alias-trajectory-accent': both('var(--jelly-skin-accent)'),
      '--dsw-alias-label-on-color': both('var(--jelly-skin-window-ink)'),
      '--dsw-alias-chart-messages': both('var(--jelly-skin-jelly-blue)'),
      '--dsw-alias-chart-system': both('var(--jelly-skin-jelly-teal)'),
      '--dsw-alias-chart-tools': both('var(--jelly-skin-jelly-purple)'),
      '--dsw-alias-json-tree-hover': both('var(--jelly-skin-hover)'),
      '--dsw-alias-json-tree-icon': both('var(--jelly-skin-ink-2)'),
      '--dsw-alias-json-tree-keyword': both('var(--jelly-skin-jelly-purple)'),
      '--dsw-alias-json-tree-number': both('var(--jelly-skin-jelly-blue)'),
      '--dsw-alias-json-tree-property': both('var(--jelly-skin-jelly-teal)'),
      '--dsw-alias-json-tree-punctuation': both('var(--jelly-skin-ink-2)'),
      '--dsw-alias-json-tree-string': both('var(--jelly-skin-jelly-red)'),
      '--dsw-menu-surface-fill': both('var(--jelly-skin-paper)'),
      '--dsw-alias-menu-group-header-fill': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-menu-icon': both('var(--jelly-skin-ink-2)'),
      '--dsw-specific-file-upload-track': both('var(--jelly-skin-bubble)'),
      '--dsw-specific-guide-hero': both('var(--jelly-skin-sheet-2)'),
      '--dsw-specific-sidebar-glass-fill': both('transparent'),
      '--dsw-specific-sidebar-glass-hover': both('var(--jelly-skin-hover)'),
      '--dsw-specific-sidebar-glass-collapsed-fill': both('transparent'),
      '--dsw-specific-sidebar-glass-collapsed-hover': both('var(--jelly-skin-hover)'),
      '--dsw-specific-sidebar-tint': both('transparent'),
      '--dsw-specific-sidebar-right-flash': both('transparent'),
      '--dsw-specific-sidebar-wash-top': both('var(--jelly-skin-ground)'),
      '--dsw-specific-sidebar-wash-top-clear': both('transparent'),
      '--dsw-specific-sidebar-wash-bottom': both('var(--jelly-skin-ground)'),
      '--dsw-specific-sidebar-wash-bottom-clear': both('transparent'),
      '--dsw-alias-bg-document-preview': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-bg-multi-select': both('var(--jelly-skin-bubble)'),
      '--dsw-alias-bg-skeleton': both('var(--jelly-skin-bubble)'),
      '--dsw-alias-border-l2-darkmode-thin': both('var(--jelly-skin-rule)'),
      '--dsw-alias-button-contrast-fill': both('var(--jelly-skin-window)'),
      '--dsw-alias-button-ghost-active-border': both('var(--jelly-skin-rule-2)'),
      '--dsw-alias-button-ghost-active-fill': both('var(--jelly-skin-accent-soft)'),
      '--dsw-alias-button-ghost-active-hover': both('var(--jelly-skin-hover)'),
      '--dsw-alias-button-tool-bar-hover': both('var(--jelly-skin-hover)'),
      '--dsw-alias-interactive-bg-hover-accent': both('var(--jelly-skin-accent-soft)'),
      '--dsw-alias-interactive-bg-hover-danger': both('color-mix(in srgb, var(--jelly-skin-verm) 8%, transparent)'),
      '--dsw-alias-label-primary-dimmed': both('var(--jelly-skin-ink-2)'),
      '--dsw-alias-label-shimmer': both('var(--jelly-skin-ink-3)'),
      '--dsw-alias-label-deep-diving': both('var(--jelly-skin-ink-2)'),
      '--dsw-alias-label-deep-diving-shimmer': both('var(--jelly-skin-ink-3)'),
      '--dsw-alias-label-document-preview': both('var(--jelly-skin-ink-2)'),
      '--dsw-alias-markdown-citation': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-markdown-code-segment-selected': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-markdown-code-segment-unselected': both('var(--jelly-skin-sheet)'),
      '--dsw-alias-markdown-placeholder': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-state-business-tertiary': both('var(--jelly-skin-accent-soft)'),
      '--dsw-alias-state-done-primary': both('var(--jelly-skin-jelly-purple)'),
      '--dsw-alias-state-error-secondary': both('var(--jelly-skin-verm)'),
      '--dsw-alias-state-success-secondary': both('var(--jelly-skin-ok)'),
      '--dsw-alias-state-success-tertiary': both('var(--jelly-skin-accent-soft)'),
      '--dsw-alias-state-warn-label': both('var(--jelly-skin-today)'),
      '--dsw-alias-state-warn-secondary': both('var(--jelly-skin-today)'),
      '--dsw-alias-state-warn-tertiary': both('var(--jelly-skin-accent-soft)'),
      '--dsw-alias-switch-thumb': both('var(--jelly-skin-sheet)'),
      '--dsw-specific-bubble-highlight': both('var(--jelly-skin-accent-soft)'),
      '--dsw-specific-login-input': both('var(--jelly-skin-sheet)'),
      '--dsw-specific-tip': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-illustration-background': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-illustration-backing': both('var(--jelly-skin-rule-2)'),
      '--dsw-alias-illustration-detail': both('var(--jelly-skin-ink-3)'),
      '--dsw-alias-illustration-inset': both('var(--jelly-skin-sheet)'),
      '--dsw-alias-illustration-shadow': both('var(--jelly-skin-rule)'),
      '--dsw-alias-illustration-surface': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-markdown-code-block': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-markdown-code-block-banner': both('var(--jelly-skin-sheet)'),
      '--dsw-alias-markdown-inline-code': both('var(--jelly-skin-sheet-2)'),
      // 0.4.1 adds the blockquote bar token; keep quotes on the skin's rule ink.
      '--dsw-alias-markdown-quote-bar': both('var(--jelly-skin-rule-2)'),
      '--dsw-alias-markdown-tag': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-turn-trigger-bg': both('var(--jelly-skin-hover)'),
      '--dsw-alias-turn-trigger-bg-hover': both('var(--jelly-skin-accent-soft)'),
      '--dsw-specific-sidebar-fill': both('transparent'),
      '--dsw-specific-sidebar-nav-item-active': both('var(--jelly-skin-sheet-2)'),
      // The question card's "Recommended" chip uses this token as its fill and
      // paints the label with --dsw-alias-button-info-fill (the inverse window
      // here). A full accent made both ends the same near-white in the night
      // face and near-black in the day face, so the chip read as a blank pill.
      '--dsw-specific-sidebar-nav-item-active-accent': both('var(--jelly-skin-accent-soft)'),
      '--dsw-specific-bubble': both('var(--jelly-skin-bubble)'),
      '--dsw-specific-input-major': both('var(--jelly-skin-sheet)'),
      '--dsw-specific-selector': both('var(--jelly-skin-accent-soft)'),
      '--dsw-specific-menu': both('var(--jelly-skin-paper)'),
      '--dsw-alias-toast-bg': both('var(--jelly-skin-paper)'),
      '--dsw-alias-toast-label': both('var(--jelly-skin-ink)'),
      '--dsw-alias-tooltip-bg': both('var(--jelly-skin-paper)'),
      '--dsw-alias-tooltip-key-bg': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-border-inverted': both('var(--jelly-skin-rule)'),
      '--dsw-alias-border-inverted2': both('var(--jelly-skin-rule)'),
      '--dsw-alias-border-l1': both('var(--jelly-skin-rule)'),
      '--dsw-alias-border-l2': both('var(--jelly-skin-rule-2)'),
      '--dsw-alias-border-l3': both('var(--jelly-skin-rule-2)'),
      '--dsw-alias-border-l4': both('var(--jelly-skin-rule-2)'),
      '--dsw-alias-label-primary': both('var(--jelly-skin-ink)'),
      '--dsw-alias-label-primary-bluish': both('var(--jelly-skin-ink)'),
      '--dsw-alias-label-primary-inverted': both('var(--jelly-skin-window-ink)'),
      '--dsw-alias-label-primary-foreground': both('var(--jelly-skin-window-ink)'),
      '--dsw-alias-label-secondary': both('var(--jelly-skin-ink-2)'),
      '--dsw-alias-label-tertiary': both('var(--jelly-skin-ink-3)'),
      '--dsw-alias-label-caption': both('var(--jelly-skin-ink-3)'),
      '--dsw-alias-label-dimmed': both('var(--jelly-skin-ink-3)'),
      '--dsw-alias-brand-primary': both('var(--jelly-skin-accent)'),
      '--dsw-alias-brand-primary-invert': both('var(--jelly-skin-window)'),
      '--dsw-alias-brand-text': both('var(--jelly-skin-accent)'),
      '--dsw-alias-state-error-primary': both('var(--jelly-skin-verm)'),
      '--dsw-alias-state-success-primary': both('var(--jelly-skin-ok)'),
      '--dsw-alias-state-warn-primary': both('var(--jelly-skin-today)'),
      '--dsw-alias-state-idle-primary': both('var(--jelly-skin-ink-3)'),
      '--dsw-alias-state-business-primary': both('var(--jelly-skin-accent)'),
      '--dsw-alias-link': both('var(--jelly-skin-accent)'),
      '--dsw-alias-interactive-bg-hover': both('var(--jelly-skin-hover)'),
      '--dsw-alias-interactive-bg-hover-solid': both('var(--jelly-skin-hover)'),
      '--dsw-alias-interactive-bg-active': both('var(--jelly-skin-accent-soft)'),
      '--dsw-alias-button-primary-fill': both('var(--jelly-skin-window)'),
      '--dsw-alias-button-primary-hover': both('var(--jelly-skin-accent)'),
      '--dsw-alias-button-primary-dimmed': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-button-info-fill': both('var(--jelly-skin-window)'),
      '--dsw-alias-button-info-hover': both('var(--jelly-skin-accent)'),
      '--dsw-alias-button-floating-fill': both('var(--jelly-skin-sheet)'),
      '--dsw-alias-button-floating-hover': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-button-elevated-fill': both('var(--jelly-skin-sheet-2)'),
      '--dsw-alias-button-tool-bar-fill': both('var(--jelly-skin-bubble)'),
      '--dsw-alias-button-tool-bar-fill-invisible': both('transparent'),
      '--dsw-alias-scrollbar-bg-l1': both('var(--jelly-skin-rule-2)'),
      '--dsw-alias-scrollbar-bg-l2': both('var(--jelly-skin-rule-2)'),
      '--dsw-alias-scrollbar-hover-l1': both('var(--jelly-skin-ink-3)'),
      '--dsw-alias-scrollbar-hover-l2': both('var(--jelly-skin-ink-3)'),
      '--dsw-elevation-soft': both('none'),
      '--dsw-elevation-panel': both('0 0 0 1px var(--jelly-skin-rule)'),
      '--dsw-elevation-prominent': both('0 18px 44px -26px rgba(15,17,21,.32)'),
      '--dsw-shadow-lv1': both('none'),
      '--dsw-shadow-lv2': both('0 18px 44px -26px rgba(15,17,21,.32)'),
      '--dsw-shadow-lv3': both('0 30px 70px -36px rgba(15,17,21,.55)'),
      '--dsw-radius-xs': both('0px'),
      '--dsw-radius-sm': both('0px'),
      '--dsw-radius-md': both('0px'),
      '--dsw-radius-lg': both('0px'),
      '--dsw-radius-xl': both('0px'),
      '--dsw-radius-panel': both('0px'),
      // `corner-shape` only accepts shape keywords; `0` is invalid and gets
      // dropped at computed-value time. The square corners come from the zero
      // radii above, so this simply states the fallback shape explicitly.
      '--dsw-corner-shape': both('round'),
      '--dsw-focus-ring-color': both('var(--jelly-skin-focus)'),
    };

    /**
     * Put one shared tank behind the shell frame.
     *
     * `[data-shell-overlay]` is the frame's own overlay layer, so its parent is
     * exactly the frame that holds the sidebar, the center column and the right
     * track. The canvas is prepended there, never inside a page: one school can
     * swim from the rail across a conversation without being cloned.
     */
    function installJellySurface() {
      const dom = typeof globalThis !== 'undefined' && globalThis.document ? globalThis.document : null;
      if (dom === null || typeof dom.querySelector !== 'function' || typeof dom.querySelectorAll !== 'function') return () => {};
      let frame = null;
      let side = null;
      let center = null;
      let right = null;
      let tank = null;
      let tankCanvas = null;
      let disposeTank = null;
      let applyQueued = false;
      let disposed = false;
      // A failed canvas mount must not turn every later shell mutation into
      // another synchronous canvas attempt. Retry only after the frame is
      // replaced or the skin is re-engaged.
      let tankFailed = false;

      // Use data attributes, not React-owned class names: a re-render may rewrite
      // `className` and silently drop a marker that the skin depends on.
      const mark = (node, attribute) => {
        if (node === null || node === undefined) return;
        node.setAttribute(attribute, 'true');
      };

      const unmark = (node, attribute) => {
        if (node === null || node === undefined) return;
        node.removeAttribute(attribute);
      };

      const hasShellColumns = (parent) => {
        for (const child of parent.children) {
          if (typeof child.className !== 'string') continue;
          if (child.className.includes('sidebarCol') || child.className.includes('centerCol')) return true;
        }
        return false;
      };

      // Prefer the last overlay whose parent owns the shell columns. A page or
      // message that happens to reuse `data-shell-overlay` cannot divert the
      // decorative canvas into content because it has no column siblings.
      const findFrame = () => {
        const overlays = dom.querySelectorAll('[data-shell-overlay]');
        for (let index = overlays.length - 1; index >= 0; index -= 1) {
          const parent = overlays[index].parentElement;
          if (parent !== null && hasShellColumns(parent)) return parent;
        }
        return null;
      };

      /** Direct shell children by class substring; never count the tank itself. */
      const part = (root, name) => {
        for (const child of root.children) {
          if (child !== tank && typeof child.className === 'string' && child.className.includes(name)) return child;
        }
        return null;
      };

      const childAt = (root, index) => {
        const children = [...root.children].filter((child) => child !== tank);
        return children[index] ?? null;
      };

      /** Whether the exact mounted canvas is still the tank's live child. */
      const tankAttached = () =>
        tank !== null &&
        tank.isConnected &&
        tank.parentElement === frame &&
        tankCanvas !== null &&
        tankCanvas.parentElement === tank &&
        tankCanvas.classList?.contains('jelly-skin-canvas') === true;

      const tearDownFrame = () => {
        unmark(frame, 'data-jelly-skin-frame');
        unmark(side, 'data-jelly-skin-side');
        unmark(center, 'data-jelly-skin-center');
        unmark(right, 'data-jelly-skin-right');
        try {
          disposeTank?.();
        } finally {
          disposeTank = null;
          tank?.remove();
          tank = null;
          tankCanvas = null;
          side = null;
          center = null;
          right = null;
          tankFailed = false;
        }
      };

      const apply = () => {
        applyQueued = false;
        if (disposed) return;
        const nextFrame = findFrame();
        if (nextFrame === null) {
          // The overlay can disappear from a still-connected frame when the
          // shell tears down its overlay layer. Do not leave a tank attached to
          // a frame that no longer exposes the skin anchor.
          if (frame !== null || tank !== null) {
            tearDownFrame();
            frame = null;
          }
          return;
        }
        if (nextFrame !== frame) {
          tearDownFrame();
          frame = nextFrame;
          mark(frame, 'data-jelly-skin-frame');
        }
        const nextSide = part(frame, 'sidebarCol') ?? childAt(frame, 0);
        const nextCenter = part(frame, 'centerCol') ?? childAt(frame, 1);
        const nextRight = part(frame, 'rightbarCol') ?? childAt(frame, 2);
        if (side !== nextSide) {
          unmark(side, 'data-jelly-skin-side');
          side = nextSide;
        }
        if (center !== nextCenter) {
          unmark(center, 'data-jelly-skin-center');
          center = nextCenter;
        }
        if (right !== nextRight) {
          unmark(right, 'data-jelly-skin-right');
          right = nextRight;
        }
        mark(side, 'data-jelly-skin-side');
        mark(center, 'data-jelly-skin-center');
        mark(right, 'data-jelly-skin-right');

        if (!tankAttached() && !tankFailed) {
          if (tank !== null) {
            try {
              disposeTank?.();
            } finally {
              disposeTank = null;
              tank.remove();
              tank = null;
              tankCanvas = null;
            }
          }
          tank = dom.createElement('div');
          tank.className = 'jelly-skin-tank';
          tank.setAttribute('aria-hidden', 'true');
          frame.prepend(tank);
          try {
            disposeTank = mountJellyTank(tank);
            tankCanvas = tank.querySelector('.jelly-skin-canvas');
            if (tankCanvas === null) throw new Error('jelly tank did not mount a canvas');
          } catch {
            // The water is decorative: a canvas failure must never take the
            // shell down with it.
            try {
              disposeTank?.();
            } finally {
              tank.remove();
              tank = null;
              tankCanvas = null;
              disposeTank = null;
            }
            tankFailed = true;
          }
        }
      };

      const scheduleApply = () => {
        if (applyQueued || disposed) return;
        applyQueued = true;
        // The water is decorative: a failed DOM scan must not surface as an
        // unhandled rejection (or take the shell down with it).
        Promise.resolve().then(apply).catch(() => {});
      };

      /** Cheap structural check: text streaming must not rescan the whole shell. */
      const contains = (nodes, selector) => {
        for (const node of nodes) {
          if (node.nodeType !== 1) continue;
          if (typeof node.matches === 'function' && node.matches(selector)) return true;
          if (typeof node.querySelector === 'function' && node.querySelector(selector) !== null) return true;
        }
        return false;
      };

      try {
        apply();
      } catch {
        // The water is decorative: a failed first DOM scan must never take the
        // client module down. The observer below retries on later mutations.
      }
      const observeRoot = dom.documentElement ?? dom.body;
      const observer =
        typeof MutationObserver === 'function' && observeRoot !== null && observeRoot !== undefined
          ? new MutationObserver((records) => {
              if (disposed) return;
              let structural = (!tankFailed && !tankAttached()) || frame === null || !frame.isConnected;
              if ((side !== null && !side.isConnected) || (center !== null && !center.isConnected) || (right !== null && !right.isConnected)) structural = true;
              for (const record of records) {
                if (record.type !== 'childList' || record.target === tank) continue;
                // Page content lives inside the frame; only a change at or above
                // the frame can replace the shell layer this skin is attached to.
                if (record.target !== frame && frame !== null && frame.contains(record.target)) continue;
                if (!structural && (contains(record.addedNodes, '[data-shell-overlay]') || contains(record.removedNodes, '[data-shell-overlay]'))) structural = true;
                if (structural) break;
              }
              if (structural) scheduleApply();
            })
          : null;
      if (observer !== null) {
        try {
          observer.observe(observeRoot, { childList: true, subtree: true });
        } catch {
          /* an unobservable root leaves the first frame layer attached */
        }
      }

      return () => {
        disposed = true;
        if (observer !== null) observer.disconnect();
        try {
          tearDownFrame();
        } catch {
          /* decorative teardown must not break the plugin lifecycle */
        } finally {
          frame = null;
        }
      };
    }

    /** The four Settings chapters and their addressable hashes. */
    const TAB_HASH = {
      boot: '#jelly-settings-boot',
      skin: '#jelly-settings-skin',
      sound: '#jelly-settings-sound',
      toolbox: '#jelly-settings-toolbox',
    };

    /** Read a tab only when the hash names one; an unrelated hash keeps the default. */
    function tabFromLocation() {
      const hash = globalThis.location?.hash;
      if (hash === TAB_HASH.skin) return 'skin';
      if (hash === TAB_HASH.sound) return 'sound';
      if (hash === TAB_HASH.toolbox) return 'toolbox';
      if (hash === TAB_HASH.boot) return 'boot';
      return null;
    }

    const zh = {
      nav: '外观与启动',
      title: '外观与启动',
      lede: '管理开机动画、皮肤、任务完成提示音与工具箱；四章各自独立，可随时开关、编辑或预览。',
      indexBoot: '开机动画',
      indexSkin: '皮肤',
      indexSound: '提示音',
      indexToolbox: '工具箱',
      sectionBoot: '开机动画',
      sectionBootHint: '启动 Harness 时先播放一段终端接管，每次打开只播一次；点击画面或按 Esc 可跳过。',
      sectionSkin: '皮肤',
      sectionSkinHint: '一套覆盖整个 Harness 的中性皮肤，包含一群共享同一帧的 ASCII 水母。',
      sectionSound: '提示音',
      sectionSoundHint: '任务完成时播放一段简短提示音；可选内置音色、调节音量，或上传自己的音频。',
      sectionToolbox: '工具箱',
      sectionToolboxHint: '技能、提示词、笔记与待办任务。它们会出现在输入框工具栏中，点击图标即可选用；待办到点后会出现在左侧栏下方。',
      bootTitle: '550C 开机动画',
      bootCopy: '从基站终端开始，47 个节点逐一覆写，最后定格于 SYSTEM IS REWRITTEN。约 10 秒；点击或按 Esc 随时跳过。',
      bootNotePre: '参考 Voidpocket 的',
      bootNotePost: '，已省略原片头的 logo 书写段落。',
      skinTitle: '水母皮肤',
      skinCopy: '中性纸感、直角材料与程序化 ASCII 水母。覆盖整个 Harness，明暗外观跟随 Harness 主题；不改变任何页面布局与操作。',
      skinMetaOne: '全帧水族箱',
      skinMetaTwo: '六种水母',
      skinMetaThree: '120 Hz 模拟',
      soundTitle: '任务完成提示音',
      soundCopy: '每次 Agent 完成回答后播放一次。内置音色由浏览器本机合成，自定义音频只保存在本机，不会上传到任何服务器。',
      soundPickLabel: '提示音',
      soundPickMeta: '选择即试听',
      soundVolume: '音量',
      soundVolumeAria: '提示音音量',
      soundDrop: '水滴',
      soundChime: '风铃',
      soundGlass: '琉璃',
      soundSignal: '信标',
      soundCustom: '自定义',
      soundUpload: '上传音频',
      soundReplace: '更换音频',
      soundRemove: '移除',
      soundReading: '读取中…',
      soundUploadHint: '支持 MP3 / WAV / OGG，最大 8 MB、最长 120 秒；只保存在本机。',
      soundUploadType: '请选择音频文件。',
      soundUploadSize: '音频文件不能超过 8 MB。',
      soundUploaded: '已保存自定义提示音。',
      soundUploadedMemory: '已加载；此浏览器无法持久保存。',
      soundUploadFailed: '无法读取这个音频文件。',
      soundRemoved: '已移除自定义提示音。',
      soundRemoveFailed: '无法删除自定义提示音，请稍后重试。',
      soundPreview: '试听',
      soundSpecimenSynth: 'SYNTH',
      soundSpecimenLocal: 'LOCAL FILE',
      toolboxPromptTitle: '提示词',
      toolboxPromptCopy: '维护常用提示词。点击输入框工具栏的提示词图标，选一个简称即可导入当前输入框；悬停简称可看全文。',
      toolboxAddPrompt: '新建提示词',
      toolboxEmptyPrompt: '还没有提示词。新建一条，写下简称与完整内容。',
      toolboxPromptNamePlaceholder: '例如：润色、翻译、复盘',
      toolboxPromptTextPlaceholder: '完整提示词内容',
      toolboxNoteTitle: '笔记',
      toolboxNoteCopy: '记下想法和片段。点击输入框工具栏的笔记图标，选一个简称即可导入当前输入框；悬停简称可看全文。',
      toolboxAddNote: '新建笔记',
      toolboxEmptyNote: '还没有笔记。新建一条，记下一个想法。',
      toolboxNoteNamePlaceholder: '例如：选题、灵感、待查',
      toolboxNoteTextPlaceholder: '笔记正文',
      toolboxTodoTitle: '待办任务',
      toolboxTodoCopy: '把要做的事收在这里。勾选完成，拖动排序；悬停简称可看全文；设好提醒，到点会在左侧栏下方出现。',
      toolboxAddTodo: '新建待办',
      toolboxEmptyTodo: '还没有待办。新建一条，写下要做的事。',
      toolboxTodoNamePlaceholder: '例如：交周报、买牛奶、回电话',
      toolboxTodoTextPlaceholder: '补充说明（可选）',
      toolboxEditTodo: '编辑待办',
      toolboxUntitledTodo: '未命名待办',
      toolboxTodoCount: '未完成 {open} / {count}',
      toolboxMenuTodoTitle: '待办',
      toolboxTodoMenuHint: '点击编辑 · 悬停看全文 · 勾选完成',
      toolboxEmptyTodoMenu: '还没有待办。点下方「新建待办」写一条。',
      todoMarkDone: '标记完成',
      todoMarkOpen: '取消完成',
      todoReminder: '提醒',
      todoReminderOff: '未设置',
      todoReminderSet: '设置提醒时间',
      todoReminderClear: '清除',
      todoReminderDate: '提醒日期',
      todoReminderTime: '提醒时间',
      todoReminderDateShort: '日期',
      todoReminderTimeShort: '时间',
      todoReminderHour: '小时',
      todoReminderMinute: '分钟',
      todoReminderWheelHint: '滚轮或方向键调整',
      todoReminderPast: '提醒时间已过，保存后会立即提醒。',
      todoReminderLead: '提前 3 天显示',
      todoRepeat: '重复',
      todoRepeatNone: '不重复',
      todoRepeatDay: '按天',
      todoRepeatWeek: '按周',
      todoRepeatMonth: '按月',
      todoEvery: '每',
      todoRepeatCount: '重复间隔',
      todoRepeatUnitDay: '天',
      todoRepeatUnitWeek: '周',
      todoRepeatUnitMonth: '月',
      todoRepeatShortDay: '每 {count} 天',
      todoRepeatShortWeek: '每 {count} 周',
      todoRepeatShortMonth: '每 {count} 个月',
      todoToday: '今天',
      todoTomorrow: '明天',
      todoOverdue: '已逾期',
      todoNextDue: '下次 {time}',
      todoReminderTitle: '待办提醒',
      todoReminderCount: '{count} 条',
      todoReminderNone: '接下来三天没有提醒。',
      todoReminderNext: '下一条：{time} · {name}',
      todoReminderClose: '收起提醒',
      todoSnooze: '稍后',
      todoSnoozeTitle: '推迟 10 分钟',
      todoDaysLeft: '还有 {days} 天',
      todoMonthTitle: '{year}年{month}月',
      todoMonthDay: '{month}月{day}日',
      todoMonthDayYear: '{year}年{month}月{day}日',
      todoWeekdays: '一 二 三 四 五 六 日',
      todoPrevMonth: '上个月',
      todoNextMonth: '下个月',
      todoCalendarHint: '点击日期选择',
      todoConfirm: '确定',
      toolboxSkillTitle: '技能',
      toolboxSkillCopy: '从当前会话的技能目录里选一个。点击输入框工具栏的技能图标即可导入；这里可以修改显示名、置顶和拖动排序，实际调用的仍是原始技能名。',
      toolboxSkillEmpty: '当前会话没有可用的技能。',
      toolboxSkillNoSession: '打开一个会话后，这里会列出该会话可用的技能。',
      toolboxSkillLoading: '读取技能目录…',
      toolboxSkillUnavailable: '无法读取技能目录。请确认技能服务已启用，然后重试。',
      toolboxSkillRefresh: '刷新',
      toolboxSkillAlias: '显示名称',
      toolboxSkillAliasPlaceholder: '留空则使用原始技能名',
      toolboxSkillOriginal: '原名',
      toolboxSkillRename: '修改显示名称',
      toolboxSkillResetAlias: '恢复原名',
      toolboxSkillMenuTitle: '技能',
      toolboxSkillMenuCount: '{count} 个',
      toolboxSkillMenuEmpty: '当前会话没有可用技能。',
      toolboxSkillMenuLoading: '读取技能…',
      toolboxSkillMenuError: '技能目录读取失败。',
      toolboxSkillMenuHint: '点击导入 /技能名 · 悬停查看说明',
      toolboxSkillPreviewLabel: '技能说明',
      toolboxSkillPreviewHint: '悬停一个技能，查看它的用途与调用名。',
      toolboxSkillWhenToUse: '何时使用',
      toolboxSkillInvoke: '调用',
      toolboxName: '简称',
      toolboxText: '内容',
      toolboxSave: '保存',
      toolboxCancel: '取消',
      toolboxEdit: '编辑',
      toolboxCopy: '复制',
      toolboxDelete: '删除',
      toolboxPin: '置顶',
      toolboxUnpin: '取消置顶',
      toolboxPinned: '置顶',
      toolboxFullText: '全文',
      toolboxEmptyText: '（空）',
      toolboxEmptyMenu: '还没有内容。先到 设置 › 外观与启动 › 工具箱 里新建一条。',
      toolboxEmptyNoteMenu: '还没有笔记。点下方「新建笔记」写一条。',
      toolboxMenuHint: '点击简称导入输入框 · 悬停查看全文',
      toolboxNoteMenuHint: '点击导入 · 悬停看全文 · 行尾管理笔记',
      toolboxPreviewHint: '悬停简称查看全文',
      toolboxEditNote: '编辑笔记',
      toolboxMenuPromptTitle: '提示词',
      toolboxMenuNoteTitle: '笔记',
      toolboxMenuCount: '{count} 条',
      toolboxCardCount: '{count} 项',
      toolboxUntitled: '未命名',
      toolboxUntitledPrompt: '未命名提示词',
      toolboxUntitledNote: '未命名笔记',
      toolboxCopySuffix: '副本',
      toolboxLimit: '最多保存 {count} 条。',
      statusOn: '已开启',
      statusOff: '已关闭',
      toggleOn: '关闭',
      toggleOff: '开启',
      preview: '预览',
      previewing: '播放中…',
      previewSkin: '在界面中预览',
      previewSkinBusy: '预览中…',
      previewPill: '正在预览水母皮肤',
      previewPillEnd: '结束预览',
      skinOnHint: '已在界面中生效 · 下方为实时预览。',
      localHint: '开关、提示音、提示词、笔记、待办与技能偏好都保存在本机浏览器，刷新后继续生效。',
      stageLive: 'LIVE SPECIMEN',
      stageComposer: '问点什么…',
      stageRailOne: '对话',
      stageRailTwo: '文档',
      stageRailThree: '待办',
      switchAria: '切换{name}',
      previewAria: '预览{name}',
    };

    const en = {
      nav: 'Appearance & Boot',
      title: 'Appearance & Boot',
      lede: 'Manage the boot animation, skin, task-completion sound and toolbox. Each chapter switches, edits and previews independently.',
      indexBoot: 'Boot animation',
      indexSkin: 'Skin',
      indexSound: 'Sound',
      indexToolbox: 'Toolbox',
      sectionBoot: 'Boot animation',
      sectionBootHint: 'A terminal takeover plays once each time Harness starts; click the frame or press Esc to skip.',
      sectionSkin: 'Skin',
      sectionSkinHint: 'A neutral skin for the whole Harness, with one shared school of ASCII jellyfish behind every surface.',
      sectionSound: 'Sound',
      sectionSoundHint: 'Play a short tone when an Agent turn finishes; choose a built-in voice, set the volume, or upload your own audio.',
      sectionToolbox: 'Toolbox',
      sectionToolboxHint: 'Skills, prompts, notes and to-dos. They also sit in the composer toolbar; due reminders appear at the lower left of the sidebar.',
      bootTitle: '550C boot animation',
      bootCopy: 'The base-station terminal opens, all 47 nodes are rewritten one by one, and the sequence settles on SYSTEM IS REWRITTEN. About 10 seconds; click or press Esc to skip.',
      bootNotePre: 'Based on',
      bootNotePost: ' by Voidpocket; the original logo-drawing opening is omitted.',
      skinTitle: 'Jelly Skin',
      skinCopy: 'Neutral paper, square materials and procedural ASCII jellyfish. It covers the entire Harness and follows the Harness light/dark appearance without changing any layout or control.',
      skinMetaOne: 'Frame-wide tank',
      skinMetaTwo: 'Six species',
      skinMetaThree: '120 Hz simulation',
      soundTitle: 'Task completion sound',
      soundCopy: 'Plays once each time an Agent answer completes. Built-in tones are synthesised in this browser; a custom file stays on this device and is never uploaded.',
      soundPickLabel: 'Tone',
      soundPickMeta: 'Pick to preview',
      soundVolume: 'Volume',
      soundVolumeAria: 'Completion sound volume',
      soundDrop: 'Drop',
      soundChime: 'Chime',
      soundGlass: 'Glass',
      soundSignal: 'Signal',
      soundCustom: 'Custom',
      soundUpload: 'Upload audio',
      soundReplace: 'Replace audio',
      soundRemove: 'Remove',
      soundReading: 'Reading…',
      soundUploadHint: 'MP3, WAV or OGG up to 8 MB and 120 seconds; stored on this device only.',
      soundUploadType: 'Choose an audio file.',
      soundUploadSize: 'Audio files must be 8 MB or smaller.',
      soundUploaded: 'Custom sound saved.',
      soundUploadedMemory: 'Loaded; this browser cannot persist it.',
      soundUploadFailed: 'This audio file could not be read.',
      soundRemoved: 'Custom sound removed.',
      soundRemoveFailed: 'The custom sound could not be removed. Try again.',
      soundPreview: 'Preview',
      soundSpecimenSynth: 'SYNTH',
      soundSpecimenLocal: 'LOCAL FILE',
      toolboxPromptTitle: 'Prompts',
      toolboxPromptCopy: 'Keep reusable prompts here. Click the prompt icon in the composer toolbar, choose a short name, and it lands in the draft; hover a name to read the full text.',
      toolboxAddPrompt: 'New prompt',
      toolboxEmptyPrompt: 'No prompts yet. Create one with a short name and its full text.',
      toolboxPromptNamePlaceholder: 'e.g. Polish, Translate, Review',
      toolboxPromptTextPlaceholder: 'Full prompt text',
      toolboxNoteTitle: 'Notes',
      toolboxNoteCopy: 'Capture thoughts and fragments. Click the note icon in the composer toolbar, choose a short name, and it lands in the draft; hover a name to read the full text.',
      toolboxAddNote: 'New note',
      toolboxEmptyNote: 'No notes yet. Create one to capture a thought.',
      toolboxNoteNamePlaceholder: 'e.g. Idea, To check, Draft',
      toolboxNoteTextPlaceholder: 'Note body',
      toolboxTodoTitle: 'To-do tasks',
      toolboxTodoCopy: 'Keep the day’s tasks here. Check one off, drag to order, hover a short name for the full text, and set a reminder that surfaces at the lower left of the sidebar when it comes due.',
      toolboxAddTodo: 'New to-do',
      toolboxEmptyTodo: 'No to-dos yet. Create one and write down what needs doing.',
      toolboxTodoNamePlaceholder: 'e.g. Send report, Buy milk, Call back',
      toolboxTodoTextPlaceholder: 'Details (optional)',
      toolboxEditTodo: 'Edit to-do',
      toolboxUntitledTodo: 'Untitled to-do',
      toolboxTodoCount: '{open} open / {count}',
      toolboxMenuTodoTitle: 'To-dos',
      toolboxTodoMenuHint: 'Click to edit · hover for full text · check to finish',
      toolboxEmptyTodoMenu: 'No to-dos yet. Use “New to-do” below to add one.',
      todoMarkDone: 'Mark done',
      todoMarkOpen: 'Mark not done',
      todoReminder: 'Reminder',
      todoReminderOff: 'Not set',
      todoReminderSet: 'Set a reminder',
      todoReminderClear: 'Clear',
      todoReminderDate: 'Reminder date',
      todoReminderTime: 'Reminder time',
      todoReminderDateShort: 'Date',
      todoReminderTimeShort: 'Time',
      todoReminderHour: 'Hour',
      todoReminderMinute: 'Minute',
      todoReminderWheelHint: 'Scroll or use the arrow keys',
      todoReminderPast: 'This reminder is already past; saving will surface it at once.',
      todoReminderLead: 'Shows 3 days early',
      todoRepeat: 'Repeat',
      todoRepeatNone: 'Never',
      todoRepeatDay: 'Days',
      todoRepeatWeek: 'Weeks',
      todoRepeatMonth: 'Months',
      todoEvery: 'Every',
      todoRepeatCount: 'Repeat interval',
      todoRepeatUnitDay: 'days',
      todoRepeatUnitWeek: 'weeks',
      todoRepeatUnitMonth: 'months',
      todoRepeatShortDay: 'Every {count} days',
      todoRepeatShortWeek: 'Every {count} weeks',
      todoRepeatShortMonth: 'Every {count} months',
      todoToday: 'Today',
      todoTomorrow: 'Tomorrow',
      todoOverdue: 'Overdue',
      todoNextDue: 'Next {time}',
      todoReminderTitle: 'To-do reminders',
      todoReminderCount: '{count}',
      todoReminderNone: 'No reminders in the next three days.',
      todoReminderNext: 'Next: {time} · {name}',
      todoReminderClose: 'Collapse reminders',
      todoSnooze: 'Snooze',
      todoSnoozeTitle: 'Snooze for 10 minutes',
      todoDaysLeft: '{days} days left',
      todoMonthTitle: '{month}/{year}',
      todoMonthDay: '{month}/{day}',
      todoMonthDayYear: '{month}/{day}/{year}',
      todoWeekdays: 'M T W T F S S',
      todoPrevMonth: 'Previous month',
      todoNextMonth: 'Next month',
      todoCalendarHint: 'Click a day',
      todoConfirm: 'Done',
      toolboxSkillTitle: 'Skills',
      toolboxSkillCopy: 'Pick from this Session’s skill catalog. Click the skill mark in the composer toolbar to insert one; rename it here, pin it, or drag to reorder. The original skill name is still what runs.',
      toolboxSkillEmpty: 'This Session has no available skills.',
      toolboxSkillNoSession: 'Open a Session to see the skills available to it.',
      toolboxSkillLoading: 'Reading the skill catalog…',
      toolboxSkillUnavailable: 'The skill catalog could not be read. Check that the skill service is enabled, then retry.',
      toolboxSkillRefresh: 'Refresh',
      toolboxSkillAlias: 'Display name',
      toolboxSkillAliasPlaceholder: 'Leave blank to use the original skill name',
      toolboxSkillOriginal: 'Original name',
      toolboxSkillRename: 'Rename in the picker',
      toolboxSkillResetAlias: 'Restore original name',
      toolboxSkillMenuTitle: 'Skills',
      toolboxSkillMenuCount: '{count} skills',
      toolboxSkillMenuEmpty: 'No skills are available in this Session.',
      toolboxSkillMenuLoading: 'Reading skills…',
      toolboxSkillMenuError: 'The skill catalog could not be read.',
      toolboxSkillMenuHint: 'Click to insert /skill-name · hover to read the description',
      toolboxSkillPreviewLabel: 'Skill',
      toolboxSkillPreviewHint: 'Hover a skill to read its purpose and invocation name.',
      toolboxSkillWhenToUse: 'When to use',
      toolboxSkillInvoke: 'Insert',
      toolboxName: 'Short name',
      toolboxText: 'Content',
      toolboxSave: 'Save',
      toolboxCancel: 'Cancel',
      toolboxEdit: 'Edit',
      toolboxCopy: 'Duplicate',
      toolboxDelete: 'Delete',
      toolboxPin: 'Pin to top',
      toolboxUnpin: 'Unpin',
      toolboxPinned: 'Pinned',
      toolboxFullText: 'Full text',
      toolboxEmptyText: '(empty)',
      toolboxEmptyMenu: 'Nothing here yet. Create an entry in Settings › Appearance & Boot › Toolbox.',
      toolboxEmptyNoteMenu: 'No notes yet. Use “New note” below to write one.',
      toolboxMenuHint: 'Click a name to insert · hover to read it in full',
      toolboxNoteMenuHint: 'Click to insert · hover for full text · manage at the row end',
      toolboxPreviewHint: 'Hover a short name to read it in full',
      toolboxEditNote: 'Edit note',
      toolboxMenuPromptTitle: 'Prompts',
      toolboxMenuNoteTitle: 'Notes',
      toolboxMenuCount: '{count}',
      toolboxCardCount: '{count} items',
      toolboxUntitled: 'Untitled',
      toolboxUntitledPrompt: 'Untitled prompt',
      toolboxUntitledNote: 'Untitled note',
      toolboxCopySuffix: 'copy',
      toolboxLimit: 'Up to {count} entries can be saved.',
      statusOn: 'On',
      statusOff: 'Off',
      toggleOn: 'Turn off',
      toggleOff: 'Turn on',
      preview: 'Preview',
      previewing: 'Playing…',
      previewSkin: 'Preview in the app',
      previewSkinBusy: 'Previewing…',
      previewPill: 'Previewing Jelly Skin',
      previewPillEnd: 'End preview',
      skinOnHint: 'Live in the app — the specimen below is a live preview.',
      localHint: 'Switches, sound, prompts, notes, to-dos and skill preferences are stored in this browser and survive a refresh.',
      stageLive: 'LIVE SPECIMEN',
      stageComposer: 'Ask something…',
      stageRailOne: 'Chat',
      stageRailTwo: 'Docs',
      stageRailThree: 'To-dos',
      switchAria: 'Toggle {name}',
      previewAria: 'Preview {name}',
    };

    // ── switches ─────────────────────────────────────────────────────────────

    /**
     * Last values written by this page. They keep the UI honest when storage
     * throws (private windows, disabled site data) instead of letting the next
     * read snap a just-flipped switch back to its default.
     */
    const memoryValues = new Map();
    let storageBlocked = false;
    /** Last preference snapshot used by the per-gesture prime listener. */
    let primeSettingsCache = null;

    /** Read one raw value; an unavailable storage keeps the in-memory value. */
    function readStored(key) {
      if (!storageBlocked) {
        try {
          const storage = globalThis.localStorage;
          if (storage === null || storage === undefined) {
            /* Absent storage is a read miss, not a failed write: retry next read. */
          } else {
            const value = storage.getItem(key);
            // Keep the last good value for the rest of this page lifetime.
            // If site storage disappears later, switch reads must not snap
            // back to their defaults.
            if (value === null) memoryValues.delete(key);
            else memoryValues.set(key, value);
            return value;
          }
        } catch {
          // A single failed read may be transient (a throttled storage call or
          // a privacy extension). Do not latch: the next read retries the real
          // value instead of serving defaults for the rest of the page.
        }
      }
      return memoryValues.get(key) ?? null;
    }

    /** Read one switch; an unset or unreadable key keeps the feature on. */
    function readFlag(key) {
      const value = readStored(key);
      return value === null ? true : value !== 'off';
    }

    /** The volume is a whole percentage; anything malformed falls back to 60. */
    function readVolume() {
      const raw = (readStored(SOUND_VOLUME_KEY) ?? '').trim();
      // Accept only a complete decimal percentage. `parseInt` would otherwise
      // turn values such as "60abc" into a silently valid setting.
      if (!/^\d{1,3}$/u.test(raw)) return SOUND_VOLUME_DEFAULT;
      const value = Number(raw);
      return Math.max(0, Math.min(100, value));
    }

    /** The selected tone must be a built-in id or the one custom slot. */
    function readSoundChoice() {
      const value = readStored(SOUND_CHOICE_KEY);
      if (value === 'wood') return 'glass';
      if (value === 'custom' || BUILTIN_SOUNDS.some((sound) => sound.id === value)) return value;
      return BUILTIN_SOUNDS[0].id;
    }

    /** The complete live preference snapshot. */
    function readSettings() {
      return {
        skin: readFlag(SKIN_KEY),
        boot: readFlag(BOOT_KEY),
        sound: readFlag(SOUND_KEY),
        volume: readVolume(),
        soundChoice: readSoundChoice(),
      };
    }

    const settingsListeners = new Set();

    /** Wake every mounted settings page without duplicating the notification path. */
    function notifySettings() {
      let notified = false;
      try {
        if (typeof Event === 'function' && typeof globalThis.dispatchEvent === 'function') {
          globalThis.dispatchEvent(new Event(CHANGE_EVENT));
          notified = true;
        }
      } catch {
        /* fall through to the direct listener loop */
      }
      if (!notified) {
        for (const listener of settingsListeners) {
          try {
            listener();
          } catch {
            /* one broken subscriber must not stop the others */
          }
        }
      }
    }

    /** Persist one value and wake every mounted settings page. */
    function writeSetting(key, value) {
      const text = String(value);
      memoryValues.set(key, text);
      primeSettingsCache = null;
      try {
        const storage = globalThis.localStorage;
        if (storage === null || storage === undefined) {
          storageBlocked = true;
        } else {
          storage.setItem(key, text);
          storageBlocked = false;
        }
      } catch {
        storageBlocked = true;
      }
      notifySettings();
    }

    /** Persist one boolean switch as the historical on/off spelling. */
    function writeFlag(key, on) {
      writeSetting(key, on ? 'on' : 'off');
    }

    const SETTING_KEYS = new Set([SKIN_KEY, BOOT_KEY, SOUND_KEY, SOUND_VOLUME_KEY, SOUND_CHOICE_KEY]);

    function subscribeSettings(listener) {
      settingsListeners.add(listener);
      const onStorage = (event) => {
        if (event.key === null) {
          memoryValues.clear();
        } else if (SETTING_KEYS.has(event.key)) {
          if (event.newValue === null) memoryValues.delete(event.key);
          else memoryValues.set(event.key, event.newValue);
        } else {
          return;
        }
        // A storage event proves storage is reachable again after a failed
        // write; let the next read consult it instead of a stale memory copy.
        storageBlocked = false;
        primeSettingsCache = null;
        listener();
      };
      const onLocal = () => {
        primeSettingsCache = null;
        listener();
      };
      globalThis.addEventListener?.('storage', onStorage);
      globalThis.addEventListener?.(CHANGE_EVENT, onLocal);
      return () => {
        settingsListeners.delete(listener);
        globalThis.removeEventListener?.('storage', onStorage);
        globalThis.removeEventListener?.(CHANGE_EVENT, onLocal);
      };
    }

    /** Subscribe a React view to the live preference snapshot. */
    function useJellySettings() {
      const [state, setState] = useState(readSettings);
      useEffect(() => {
        const update = () => setState(readSettings());
        const stop = subscribeSettings(update);
        // Catch a change that landed between render and subscription.
        update();
        return stop;
      }, []);
      return state;
    }

    // ── the completion sound ────────────────────────────────────────────────
    //
    // The sound is local by construction: built-ins are synthesised with Web
    // Audio, and a custom upload is decoded from one IndexedDB record. Nothing
    // here fetches, uploads, or touches the Session log.

    /** One uploaded sound kept for browsers where IndexedDB is unavailable. */
    let memoryCustomSound = null;
    /** A failed save lives in memory and must beat the older record still in IndexedDB. */
    let memoryCustomPreferred = false;
    /**
     * Whether IndexedDB is known to hold a record: null is unknown, true means
     * an older upload is still persisted, false means a successful read saw an
     * empty store. A failed delete may only clear a memory-only upload when no
     * older persisted record can come back later.
     */
    let customSoundPersisted = null;
    let soundDatabase = null;

    /** Reject a malformed IndexedDB record before it reaches the picker or player. */
    function isCustomSoundRecord(record) {
      return record !== null
        && typeof record === 'object'
        && record.blob !== null
        && record.blob !== undefined
        && typeof record.blob.arrayBuffer === 'function'
        && typeof record.name === 'string'
        && Number.isFinite(record.size)
        && record.size >= 0
        && record.size <= SOUND_CUSTOM_MAX_BYTES
        && (record.blob.size === undefined
          || (Number.isFinite(record.blob.size) && record.blob.size >= 0 && record.blob.size <= SOUND_CUSTOM_MAX_BYTES));
    }

    function openSoundDatabase() {
      if (soundDatabase !== null) return soundDatabase;
      let failed = false;
      const opening = new Promise((resolve, reject) => {
        let factory = null;
        try {
          factory = globalThis.indexedDB;
        } catch {
          factory = null;
        }
        if (!factory) {
          reject(new Error('indexedDB unavailable'));
          return;
        }
        const request = factory.open(SOUND_DB_NAME, 1);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains(SOUND_DB_STORE)) db.createObjectStore(SOUND_DB_STORE);
        };
        request.onsuccess = () => {
          const db = request.result;
          // A blocked request can still succeed after the promise rejected; a
          // late connection must be closed instead of being leaked.
          if (failed) {
            try {
              db.close();
            } catch {
              /* nothing to release */
            }
            return;
          }
          db.onversionchange = () => {
            try {
              db.close();
            } catch {
              /* already closed */
            }
            if (soundDatabase === opening) soundDatabase = null;
          };
          resolve(db);
        };
        request.onerror = () => {
          failed = true;
          reject(request.error ?? new Error('indexedDB open failed'));
        };
        request.onblocked = () => {
          failed = true;
          reject(new Error('indexedDB blocked'));
        };
      });
      soundDatabase = opening;
      // Do not cache a failed open forever: a transient block (another tab
      // holding the old version) must not disable persistence for the session.
      opening.catch(() => {
        if (soundDatabase === opening) soundDatabase = null;
      });
      return opening;
    }

    /** Close the shared connection when the plugin is torn down or reloaded. */
    function closeSoundDatabase() {
      const opening = soundDatabase;
      soundDatabase = null;
      if (opening === null) return;
      opening.then(
        (db) => {
          try {
            db.close();
          } catch {
            /* already closed */
          }
        },
        () => {},
      );
    }

    async function soundStore(mode) {
      const db = await openSoundDatabase();
      return db.transaction(SOUND_DB_STORE, mode).objectStore(SOUND_DB_STORE);
    }

    async function readCustomSound() {
      return (await readCustomSoundResult()).record;
    }

    /**
     * Distinguish a confirmed empty record from an IndexedDB read failure so
     * the Settings page never discards a saved custom choice on a transient error.
     */
    async function readCustomSoundResult() {
      try {
        const store = await soundStore('readonly');
        return await new Promise((resolve, reject) => {
          const request = store.get('custom');
          request.onsuccess = () => {
            const record = request.result;
            const storedRecord = isCustomSoundRecord(record) ? record : null;
            customSoundPersisted = storedRecord !== null;
            const stored = storedRecord ?? memoryCustomSound;
            resolve({ ok: true, record: memoryCustomPreferred ? memoryCustomSound : stored });
          };
          request.onerror = () => reject(request.error ?? new Error('indexedDB read failed'));
        });
      } catch {
        return { ok: false, record: memoryCustomSound };
      }
    }

    /** Save one uploaded sound; true when it survives this browser session. */
    async function saveCustomSound(record) {
      memoryCustomSound = record;
      try {
        const store = await soundStore('readwrite');
        await waitForSoundWrite(store.put(record, 'custom'));
        memoryCustomPreferred = false;
        customSoundPersisted = true;
        return true;
      } catch {
        // The in-memory copy is now newer than whatever IndexedDB still holds.
        memoryCustomPreferred = true;
        return false;
      }
    }

    /**
     * Wait for the write transaction to commit, not just for its request to
     * succeed: a quota or abort error lands on the transaction afterwards.
     * Resolving at `request.onsuccess` used to report "saved" for a write that
     * was never committed.
     */
    function waitForSoundWrite(request) {
      return new Promise((resolve, reject) => {
        request.onerror = () => reject(request.error ?? new Error('indexedDB write failed'));
        request.onsuccess = () => {
          const transaction = request.transaction;
          if (transaction === null || transaction === undefined) {
            resolve();
            return;
          }
          transaction.oncomplete = () => resolve();
          transaction.onerror = () => reject(transaction.error ?? new Error('indexedDB write failed'));
          transaction.onabort = () => reject(transaction.error ?? new Error('indexedDB write aborted'));
        };
      });
    }

    async function deleteCustomSound() {
      let factory = null;
      try {
        factory = globalThis.indexedDB;
      } catch {
        factory = null;
      }
      // Without IndexedDB the in-memory record is the only copy, so removing
      // it is already complete once memory is cleared.
      if (!factory) {
        memoryCustomSound = null;
        memoryCustomPreferred = false;
        customSoundPersisted = false;
        return true;
      }
      try {
        const store = await soundStore('readwrite');
        await waitForSoundWrite(store.delete('custom'));
        memoryCustomSound = null;
        memoryCustomPreferred = false;
        customSoundPersisted = false;
        return true;
      } catch {
        // A record that only ever lived in memory is still removable when the
        // store was confirmed empty before the failed save. If an older
        // persisted record may exist, reporting success would resurrect it.
        if (memoryCustomPreferred && customSoundPersisted === false) {
          memoryCustomSound = null;
          memoryCustomPreferred = false;
          return true;
        }
        return false;
      }
    }

    /**
     * One page-lifetime audio player.
     *
     * A gesture primes the AudioContext so a later autonomous completion may
     * speak; if the browser still keeps it suspended, the attempt is silent
     * rather than an error. Playback failures never reach the application.
     */
    function createSoundPlayer() {
      let audio = null;
      let master = null;
      let disposed = false;
      let lastPlayed = Number.NEGATIVE_INFINITY;
      let customBuffer = null;
      let customToken = '';
      /** Invalidate an older upload decode that finishes after a newer one. */
      let validationSeq = 0;
      /** The latest Settings preview; starting another one stops it first. */
      let previewHandle = null;
      let previewSeq = 0;
      /** Which tone the active/last preview uses, so removing custom never cuts a built-in preview. */
      let previewChoice = '';
      const stopPreview = () => {
        const handle = previewHandle;
        previewHandle = null;
        previewChoice = '';
        if (handle !== null) {
          try {
            handle.stop();
          } catch {
            /* already ended or the context is closed */
          }
        }
      };
      /** Whether this context has already run its silent warm-up. */
      let warmed = false;
      /** Whether this context has produced an audible note yet. */
      let hasPlayed = false;
      const doc = globalThis.document ?? null;

      const getAudio = () => {
        if (disposed) return null;
        if (audio !== null) {
          if (audio.state === 'closed') {
            audio = null;
            master = null;
            warmed = false;
            hasPlayed = false;
          } else {
            return audio;
          }
        }
        const Ctor = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (typeof Ctor !== 'function') return null;
        try {
          audio = new Ctor();
        } catch {
          audio = null;
        }
        return audio;
      };

      const customTokenOf = (record) => `${record.name}:${record.size}:${record.updatedAt ?? ''}`;

      /**
       * Decode one custom upload and reject absurd decoded lengths.
       *
       * The upload cap bounds the compressed file, not the PCM allocation:
       * an 8 MB compressed stream can decode to a much larger AudioBuffer.
       * A completion cue should be short, so keep the decoded duration
       * bounded as well and fail the upload instead of risking an OOM.
       */
      const decodeCustom = async (context, record) => {
        const bytes = await record.blob.arrayBuffer();
        const buffer = await context.decodeAudioData(bytes);
        if (
          buffer === null ||
          buffer === undefined ||
          !Number.isFinite(buffer.duration) ||
          buffer.duration <= 0 ||
          buffer.duration > SOUND_CUSTOM_MAX_SECONDS
        ) {
          throw new Error('custom sound duration is out of range');
        }
        return buffer;
      };

      /** Decode one uploaded file before it is selected, so a corrupt file is
       *  rejected instead of silently falling back to the default tone later. */
      const validateCustom = async (record) => {
        const context = getAudio();
        if (context === null) return null;
        const seq = ++validationSeq;
        try {
          const buffer = await decodeCustom(context, record);
          if (seq !== validationSeq) return null;
          customBuffer = buffer;
          customToken = customTokenOf(record);
          return true;
        } catch {
          if (seq !== validationSeq) return null;
          // A rejected candidate must not clear the decoded buffer of the
          // saved tone that is still selected.
          return false;
        }
      };

      const resume = (context) => {
        try {
          // Safari can report `interrupted` in addition to `suspended`; treat
          // every non-running state as resumable and keep failure best-effort.
          if (context.state === 'running') return Promise.resolve();
          // A suspended context may have released its output stream; treat the
          // first note after it like a cold first note again.
          warmed = false;
          hasPlayed = false;
          return Promise.resolve(context.resume()).catch(() => {});
        } catch {
          /* audio is best-effort */
          return Promise.resolve();
        }
      };

      /**
       * Wake the output pipeline with one silent sample on the first gesture.
       *
       * The first audible play after an AudioContext is created (or resumed
       * after a long idle) otherwise races the audio device's own start-up:
       * the context reports `running` and `currentTime` advances while the
       * device is still waking, so the first 20–100 ms of the envelope never
       * reach the speakers. Browser audio threads may also insert a small
       * silence ramp after a cold start. A zero-valued buffer schedules no
       * sound but forces that start-up to happen on the user's gesture, long
       * before the completion tone.
       */
      const warm = (context) => {
        if (warmed) return;
        warmed = true;
        try {
          if (typeof context.createBuffer !== 'function') return;
          const buffer = context.createBuffer(1, 1, context.sampleRate || 44100);
          const source = context.createBufferSource();
          source.buffer = buffer;
          source.connect(context.destination);
          source.start(0);
        } catch {
          /* a context without buffer support still plays oscillators */
        }
      };

      /**
       * The master path: the slider maps to a generous linear gain, then a
       * limiter catches the rare summed peak so 100% is loud without clipping.
       * Custom files are already mastered, so they take the same slider with a
       * unity scale instead of the built-in synthesis boost.
       */
      const outputNode = (context, volume, scale) => {
        const gain = context.createGain();
        const level = Math.max(0, Math.min(100, volume)) / 100;
        gain.gain.value = Math.pow(level, 1.35) * scale;
        // One limiter per AudioContext, not one per note: repeated previews and
        // completions must not accumulate compressor nodes on the destination.
        if (master === null || master.context !== context) {
          let destination = context.destination;
          if (typeof context.createDynamicsCompressor === 'function') {
            try {
              const limiter = context.createDynamicsCompressor();
              limiter.threshold.value = -0.5;
              limiter.knee.value = 0;
              limiter.ratio.value = 50;
              limiter.attack.value = 0.003;
              limiter.release.value = 0.25;
              limiter.connect(context.destination);
              destination = limiter;
            } catch {
              destination = context.destination;
            }
          }
          master = { context, destination };
        }
        gain.connect(master.destination);
        return gain;
      };

      /** One enveloped oscillator note; exponential edges stay click-free. */
      const blip = (context, output, start, frequency, duration, level, type = 'sine', endFrequency = null, onEnd = null) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, start);
        if (endFrequency !== null) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(level, start + Math.min(0.015, duration / 3));
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        oscillator.connect(gain).connect(output);
        // Release the per-note graph when the source ends. Without this a long
        // page lifetime accumulates one gain node per preview/completion.
        oscillator.onended = () => {
          try {
            oscillator.disconnect();
            gain.disconnect();
          } catch {
            /* a closed context is already gone */
          }
          if (onEnd !== null) onEnd();
        };
        oscillator.start(start);
        oscillator.stop(start + duration + 0.02);
        return oscillator;
      };

      const playBuiltin = async (id, volume) => {
        const context = getAudio();
        if (context === null) return false;
        await resume(context);
        warm(context);
        // The first audible note gets a longer lead so the output device can
        // finish waking before the attack; later notes stay tight.
        const lead = hasPlayed ? 0.02 : 0.09;
        hasPlayed = true;
        const output = outputNode(context, volume, SOUND_BUILTIN_GAIN);
        const now = context.currentTime + lead;
        const oscillators = [];
        let latestEnd = now;
        // Release the shared output only after every scheduled note has ended.
        // A wall-clock timeout here would disconnect the graph while the audio
        // clock is paused (for example while the window is suspended), cutting
        // the tail off a tone that would otherwise finish after resume.
        let remaining = 0;
        const ended = () => {
          remaining -= 1;
          if (remaining > 0) return;
          try {
            output.disconnect();
          } catch {
            /* a closed context is already gone */
          }
        };
        const voice = (start, frequency, duration, level, type = 'sine', endFrequency = null) => {
          remaining += 1;
          oscillators.push(blip(context, output, start, frequency, duration, level, type, endFrequency, ended));
          latestEnd = Math.max(latestEnd, start + duration);
        };
        if (id === 'chime') {
          // A soft D-major wind-chime arpeggio; pure tones, no clangy partials.
          voice(now, 587.33, 0.9, 0.18);
          voice(now + 0.14, 880, 0.8, 0.12);
          voice(now + 0.28, 1174.66, 0.7, 0.08);
        } else if (id === 'glass') {
          // A bright, short glass ping with two quiet upper partials.
          voice(now, 1046.5, 0.48, 0.16);
          voice(now, 2093, 0.3, 0.055);
          voice(now, 3139.5, 0.18, 0.025);
        } else if (id === 'signal') {
          voice(now, 659.25, 0.12, 0.16, 'triangle');
          voice(now + 0.15, 987.77, 0.26, 0.14, 'triangle');
        } else {
          // A soft marimba-like water drop: warm fall plus a quiet octave.
          voice(now, 392, 0.45, 0.25, 'sine', 261.63);
          voice(now, 784, 0.12, 0.045, 'sine', 523.25);
        }
        return {
          durationMs: Math.max(0, latestEnd - context.currentTime) * 1000,
          stop() {
            for (const oscillator of oscillators) {
              try {
                oscillator.stop();
              } catch {
                /* already ended */
              }
            }
            try {
              output.disconnect();
            } catch {
              /* a closed context is already gone */
            }
          },
        };
      };

      const playCustom = async (volume) => {
        const context = getAudio();
        if (context === null) return false;
        await resume(context);
        warm(context);
        const record = await readCustomSound();
        if (!isCustomSoundRecord(record)) return playBuiltin(BUILTIN_SOUNDS[0].id, volume);
        const token = customTokenOf(record);
        if (customBuffer === null || customToken !== token) {
          // A decode that finishes after a newer validation or forgetCustom()
          // must not repopulate the cache it was superseded by.
          const seq = validationSeq;
          const decoded = await decodeCustom(context, record);
          if (seq === validationSeq) {
            customBuffer = decoded;
            customToken = token;
          }
          return startCustom(context, decoded, volume);
        }
        return startCustom(context, customBuffer, volume);
      };

      const startCustom = (context, buffer, volume) => {
        const lead = hasPlayed ? 0.01 : 0.09;
        hasPlayed = true;
        const source = context.createBufferSource();
        source.buffer = buffer;
        const output = outputNode(context, volume, SOUND_CUSTOM_GAIN);
        source.connect(output);
        source.onended = () => {
          try {
            source.disconnect();
            output.disconnect();
          } catch {
            /* a closed context is already gone */
          }
        };
        source.start(context.currentTime + lead);
        return {
          durationMs: (buffer.duration + lead) * 1000,
          stop() {
            try {
              source.stop();
            } catch {
              /* already ended */
            }
            try {
              source.disconnect();
              output.disconnect();
            } catch {
              /* a closed context is already gone */
            }
          },
        };
      };

      const play = (choice, volume) => {
        try {
          if (choice === 'custom') {
            return playCustom(volume).catch(() => playBuiltin(BUILTIN_SOUNDS[0].id, volume));
          }
          return Promise.resolve(playBuiltin(choice, volume));
        } catch {
          // Web Audio can throw synchronously for a closed/limited context;
          // never let a completion notification escape as an uncaught error.
          return Promise.resolve(null);
        }
      };

      const prime = (volumeOverride) => {
        if (audio !== null && audio.state !== 'closed') {
          // An existing context needs no repeated storage reads.
          resume(audio);
          warm(audio);
          return;
        }
        const settings = primeSettingsCache ?? (primeSettingsCache = readSettings());
        const volume = Number.isFinite(volumeOverride) ? volumeOverride : settings.volume;
        // Do not create an AudioContext just because the user clicked
        // anywhere with the sound switched off or turned all the way down;
        // a muted page pays no audio cost.
        if (!settings.sound || volume <= 0) return;
        const context = getAudio();
        if (context !== null) {
          // Resume and warm in the same gesture. `warm()` is synchronous so
          // its silent source is created while the gesture is still active.
          resume(context);
          warm(context);
        }
      };
      try {
        doc?.addEventListener('pointerdown', prime, true);
        doc?.addEventListener('keydown', prime, true);
      } catch {
        /* a document without listeners leaves playback best-effort */
      }

      return {
        /** Prime the context from a real user gesture. */
        prime,
        /** Play for a completed Agent turn, honouring the stored preferences. */
        playCompletion() {
          const settings = readSettings();
          if (!settings.sound || settings.volume <= 0) return;
          const now = typeof globalThis.performance?.now === 'function' ? globalThis.performance.now() : Date.now();
          const elapsed = now - lastPlayed;
          if (elapsed >= 0 && elapsed < 600) return;
          lastPlayed = now;
          play(settings.soundChoice, settings.volume).catch(() => {});
        },
        /** Preview one tone through the same engine the completion path uses. */
        preview(choice) {
          const settings = readSettings();
          const preferred = choice ?? settings.soundChoice;
          stopPreview();
          previewSeq += 1;
          previewChoice = preferred;
          const seq = previewSeq;
          return Promise.resolve(play(preferred, settings.volume))
            .then((handle) => {
              if (handle === null || handle === undefined || typeof handle.stop !== 'function') return 0;
              // A decode that finishes after a newer preview (or teardown) must
              // not start a second voice over the one already playing.
              if (seq !== previewSeq || disposed) {
                try {
                  handle.stop();
                } catch {
                  /* already gone */
                }
                return 0;
              }
              previewHandle = handle;
              return Number.isFinite(handle.durationMs) ? handle.durationMs : 0;
            })
            .catch(() => 0);
        },
        /** Decode an upload before it is saved; null means Web Audio is unavailable. */
        validateCustom,
        /** Drop the decoded custom buffer after the user removes the file. */
        forgetCustom() {
          validationSeq += 1;
          if (previewChoice === 'custom') stopPreview();
          customBuffer = null;
          customToken = '';
        },
        dispose() {
          disposed = true;
          previewSeq += 1;
          stopPreview();
          try {
            doc?.removeEventListener('pointerdown', prime, true);
            doc?.removeEventListener('keydown', prime, true);
          } catch {
            /* listener cleanup is best-effort */
          }
          const context = audio;
          audio = null;
          master = null;
          try {
            context?.close?.().catch?.(() => {});
          } catch {
            /* a closed context is already gone */
          }
        },
      };
    }

    /**
     * Watch Session running state and report each true → false edge.
     *
     * `uiSession.sessionStatus` is the public UI status projection: it already
     * reconciles Host list baselines with `api-session/status` events, so this
     * observer does not need to touch Remote internals or poll.
     */
    function watchCompletions(uiSession, sessions, onComplete) {
      const status = uiSession?.sessionStatus;
      if (status === null || status === undefined || typeof status.subscribe !== 'function') return () => {};
      const previous = new Map();
      const read = () => {
        try {
          const snapshot = status.getSnapshot?.();
          if (snapshot === null || snapshot === undefined || typeof snapshot.forEach !== 'function') return;
          // Read the Session catalog once per status update, not once per
          // status row: the old helper took a full snapshot for every session
          // on every running/idle transition.
          let byId;
          try {
            byId = sessions?.list?.getSnapshot?.()?.byId;
          } catch {
            byId = undefined;
          }
          // A missing list row is unknown, not proof of a main Session: fail
          // closed so a subagent completion can never chime for its parent.
          const isMainSession = (id) => {
            const row = byId?.[id];
            return row !== undefined && row.origin !== 'subagent';
          };
          let completed = false;
          const seen = new Set();
          snapshot.forEach((entry, id) => {
            seen.add(id);
            if (previous.get(id) === true && entry?.running === false && isMainSession(id)) completed = true;
            previous.set(id, entry?.running === true);
          });
          for (const id of previous.keys()) {
            if (!seen.has(id)) previous.delete(id);
          }
          if (completed) onComplete();
        } catch {
          // A projection change must never turn into an uncaught error in the
          // ui-session subscriber; the next snapshot can still complete.
        }
      };
      read();
      let stop;
      try {
        stop = status.subscribe(read);
      } catch {
        // A service that is already shutting down leaves the settings page and
        // previews intact; there is simply no completion stream to observe.
        return () => {};
      }
      return () => {
        try {
          stop();
        } catch {
          /* the service may already be gone during teardown */
        }
      };
    }

    // ── the skin binding ─────────────────────────────────────────────────────

    /**
     * Apply or remove the skin on demand.
     *
     * The stylesheet is always mounted (the Settings page uses its palette and
     * its rule vocabulary); the body marker is the actual switch. The token
     * override and the shared canvas are created only while the skin is active,
     * and both are disposed when it goes off.
     */
    function createSkinBinding(ctx) {
      let tokenDispose = null;
      let surfaceDispose = null;
      let markedBody = null;
      let previewing = false;
      let previewTimer = 0;
      let previewEnd = null;
      let pill = null;
      let bodyObserver = null;

      const isActive = () => readFlag(SKIN_KEY) || previewing;

      const markBody = () => {
        const body = globalThis.document?.body ?? null;
        if (body === null) return;
        // The body observer fires for every body-level toast/menu append. If the
        // marker is already in place, avoid both a storage read and an attribute
        // write; only a replaced body or a removed marker needs work.
        if (markedBody === body && body.getAttribute(BODY_MARK) === 'true') return;
        if (!isActive()) return;
        if (markedBody !== null && markedBody !== body) markedBody.removeAttribute(BODY_MARK);
        body.setAttribute(BODY_MARK, 'true');
        markedBody = body;
      };

      const unmarkBody = () => {
        markedBody?.removeAttribute(BODY_MARK);
        const body = globalThis.document?.body ?? null;
        if (body !== null && body !== markedBody) body.removeAttribute(BODY_MARK);
        markedBody = null;
      };

      /** Re-mark a replaced <body> only while the skin is actually engaged. */
      const watchBody = () => {
        if (bodyObserver !== null || typeof MutationObserver !== 'function') return;
        const root = globalThis.document?.documentElement;
        if (!root) return;
        bodyObserver = new MutationObserver(() => markBody());
        bodyObserver.observe(root, { childList: true });
      };

      const unwatchBody = () => {
        bodyObserver?.disconnect();
        bodyObserver = null;
      };

      const engage = () => {
        // Mark the body before the canvas mount: mountJellyTank reads the
        // palette from the canvas immediately, and the skin variables (and the
        // tank's positioning rule) only exist while the body is marked.
        try {
          markBody();
          watchBody();
          if (tokenDispose === null) tokenDispose = ctx.theme.overrideTokens(SOURCE, TOKEN_OVERRIDES);
          if (surfaceDispose === null) surfaceDispose = installJellySurface();
          // A body that appeared between the first mark and the mount still gets
          // the marker without rebuilding a palette that is already correct.
          markBody();
        } catch (error) {
          // A failed engagement must not leave a half-applied skin: the body
          // marker without its tokens, or a canvas without its palette.
          try {
            surfaceDispose?.();
          } finally {
            surfaceDispose = null;
            try {
              tokenDispose?.();
            } finally {
              tokenDispose = null;
              try {
                unmarkBody();
              } finally {
                unwatchBody();
              }
            }
          }
          throw error;
        }
      };

      const disengage = () => {
        try {
          surfaceDispose?.();
        } finally {
          surfaceDispose = null;
          try {
            tokenDispose?.();
          } finally {
            tokenDispose = null;
            try {
              unmarkBody();
            } finally {
              unwatchBody();
            }
          }
        }
      };

      const removePill = () => {
        pill?.remove();
        pill = null;
      };

      const showPill = () => {
        const doc = globalThis.document;
        if (!doc?.body || pill !== null) return;
        pill = doc.createElement('div');
        pill.className = 'jelly-skin-preview-pill';
        pill.setAttribute('role', 'status');
        const t = translate();
        const label = doc.createElement('span');
        label.textContent = t('previewPill');
        const end = doc.createElement('button');
        end.type = 'button';
        end.textContent = t('previewPillEnd');
        end.addEventListener('click', () => stopPreview());
        pill.append(label, end);
        doc.body.appendChild(pill);
      };

      const stopPreview = () => {
        if (!previewing) return;
        previewing = false;
        if (previewTimer !== 0) {
          clearTimeout(previewTimer);
          previewTimer = 0;
        }
        const end = previewEnd;
        previewEnd = null;
        removePill();
        try {
          sync();
        } finally {
          try {
            end?.();
          } catch {
            /* a preview listener must not break the teardown */
          }
        }
      };

      const sync = () => {
        if (isActive()) engage();
        else disengage();
      };

      /** Start a bounded, unpersisted skin preview. False when already on. */
      const preview = (duration = 7000, onEnd = null) => {
        if (readFlag(SKIN_KEY)) return false;
        if (previewing) return true;
        previewing = true;
        previewEnd = typeof onEnd === 'function' ? onEnd : null;
        try {
          sync();
          showPill();
        } catch (error) {
          // A failed surface must leave no half-preview behind: clear the
          // flag and the callback so the next click retries from a clean
          // state, then let the caller report the failure.
          previewing = false;
          previewEnd = null;
          if (previewTimer !== 0) {
            clearTimeout(previewTimer);
            previewTimer = 0;
          }
          removePill();
          try {
            disengage();
          } catch {
            /* the original failure is the one worth reporting */
          }
          throw error;
        }
        if (previewTimer !== 0) clearTimeout(previewTimer);
        previewTimer = setTimeout(stopPreview, duration);
        return true;
      };

      return {
        sync,
        preview,
        stopPreview,
        dispose() {
          try {
            stopPreview();
          } catch {
            /* continue the rest of the teardown */
          } finally {
            if (previewTimer !== 0) {
              clearTimeout(previewTimer);
              previewTimer = 0;
            }
            previewEnd = null;
            unwatchBody();
            removePill();
            try {
              disengage();
            } catch {
              /* the plugin lifecycle must finish even if a disposer fails */
            }
          }
        },
      };
    }

    // ── the boot controller ──────────────────────────────────────────────────

    /** Retire the Host half's solid first frame once the real show is on screen. */
    function endFirstFrame() {
      try {
        globalThis.__dshJellyBootFirstFrame?.end?.();
      } catch {
        /* the cover is best-effort */
      }
    }

    function createBootController() {
      let frame = null;
      let playing = false;
      let pending = null;
      let fallback = 0;
      let settle = null;
      let started = false;
      let listening = false;
      let mountTimer = 0;

      /** Pause the decorative shell water while a full-screen boot is painted. */
      const markPlaying = (on) => {
        try {
          globalThis.document?.body?.classList.toggle(BOOT_PLAYING_CLASS, on);
        } catch {
          /* decorative only; the boot itself must not fail for a class write */
        }
      };

      const clearFallback = () => {
        if (fallback !== 0) {
          clearTimeout(fallback);
          fallback = 0;
        }
      };

      const clearMountTimer = () => {
        if (mountTimer !== 0) {
          clearTimeout(mountTimer);
          mountTimer = 0;
        }
      };

      /** One set of window listeners for the controller, attached on demand. */
      const attach = () => {
        if (listening) return;
        window.addEventListener('message', onMessage);
        // Capture phase so Escape skips the overlay before the Settings modal
        // underneath sees the same key and closes itself.
        window.addEventListener('keydown', onKeyDown, true);
        listening = true;
      };
      const detach = () => {
        if (!listening) return;
        window.removeEventListener('message', onMessage);
        window.removeEventListener('keydown', onKeyDown, true);
        listening = false;
      };

      const cleanup = () => {
        clearFallback();
        clearMountTimer();
        markPlaying(false);
        if (frame !== null) {
          frame.removeEventListener('load', onLoad);
          frame.remove();
          frame = null;
        }
        detach();
        playing = false;
        if (settle !== null) {
          settle(false);
          settle = null;
        }
        // A failed mount or a plugin teardown must not leave the Host's solid
        // first-frame cover on screen until its 6 s safety timer fires.
        endFirstFrame();
      };

      const finish = () => {
        if (!playing || frame === null) {
          cleanup();
          return;
        }
        const leaving = frame;
        leaving.classList.add('is-leaving');
        markPlaying(false);
        // The animation is leaving the screen now, whether it loaded or was
        // skipped during the fade-in; never leave the Host's solid cover to its
        // 6 s safety timer.
        endFirstFrame();
        clearFallback();
        clearMountTimer();
        leaving.removeEventListener('load', onLoad);
        detach();
        const done = settle;
        settle = null;
        playing = false;
        // Capture this exact frame: a later play() must never be removed by
        // the leave timer of the previous animation.
        globalThis.setTimeout(() => {
          leaving.removeEventListener('load', onLoad);
          leaving.remove();
          if (frame === leaving) frame = null;
          done?.(true);
        }, 520);
      };

      const onMessage = (event) => {
        if (frame === null || event.source !== frame.contentWindow) return;
        const origin = globalThis.location?.origin;
        if (origin !== undefined && origin !== 'null' && event.origin !== origin) return;
        const type = event.data?.type;
        if (type === 'jelly-boot:ready') {
          if (!playing) return;
          const loaded = frame;
          if (loaded === null || loaded.classList.contains('is-ready')) return;
          loaded.classList.add('is-ready');
          // The iframe fades in over 350 ms. Keep the opaque host cover until
          // the fade has finished, otherwise the app flashes through it.
          clearMountTimer();
          mountTimer = globalThis.setTimeout(() => {
            mountTimer = 0;
            if (frame !== loaded) return;
            globalThis.__dshJellyBootMounted = true;
            endFirstFrame();
          }, 360);
          return;
        }
        if (type === 'jelly-boot:done') finish();
      };

      const onKeyDown = (event) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        finish();
      };

      function onLoad(event) {
        const loaded = event?.currentTarget ?? frame;
        // A wrong response (404/500, SPA fallback, blank error page) has no
        // boot document at all; reveal the app at once. A correct document
        // whose inline script was blocked is caught by the short grace check
        // below so the normal ready message still has a task turn to arrive.
        let invalid = false;
        try {
          const doc = loaded?.contentDocument;
          if (doc !== undefined && doc !== null && doc.getElementById('app') === null) invalid = true;
        } catch {
          /* an inaccessible document falls back to the grace check */
        }
        if (invalid) {
          finish();
          return;
        }
        globalThis.setTimeout(() => {
          if (!playing || loaded === null || frame !== loaded) return;
          if (!loaded.classList.contains('is-ready')) finish();
        }, 700);
      }

      /** Play the 550C sequence; resolves true when it finished or was skipped. */
      const play = ({ preview = false } = {}) => {
        if (playing) return pending ?? Promise.resolve(false);
        if (!globalThis.document?.body) return Promise.resolve(false);
        playing = true;
        markPlaying(true);
        const doc = globalThis.document;
        let nextFrame = null;
        let promise = null;
        try {
          nextFrame = doc.createElement('iframe');
          nextFrame.className = 'jelly-boot-frame';
          nextFrame.title = translate()('bootTitle');
          nextFrame.name = preview ? 'jelly-boot-preview' : 'jelly-boot';
          // The page is self-contained: scripts and the same-origin handshake
          // are all it needs. Keep popups, forms, top navigation, downloads and
          // device capabilities outside its reach.
          nextFrame.sandbox = 'allow-scripts allow-same-origin';
          nextFrame.referrerPolicy = 'no-referrer';
          nextFrame.addEventListener('load', onLoad);
          promise = new Promise((resolve) => {
            settle = resolve;
          });
          pending = promise;
          // The preview state rides on window.name (the page reads it before
          // painting); a query suffix would be an unused second channel.
          nextFrame.src = BOOT_SRC;
          frame = nextFrame;
          doc.body.appendChild(nextFrame);
          attach();
          fallback = globalThis.setTimeout(finish, 15000);
          return promise;
        } catch {
          // A failed mount must not leave a half-inserted frame, listeners or
          // a pending promise behind; the next preview can retry from scratch.
          if (frame === nextFrame) frame = null;
          nextFrame?.remove();
          cleanup();
          return promise ? promise.finally(() => {}) : Promise.resolve(false);
        }
      };

      return {
        /** Play once, as soon as the body exists, when the switch is on. */
        autoStart() {
          if (started) return () => {};
          if (!readFlag(BOOT_KEY)) {
            // The Host cover is normally absent when the switch is off, but
            // the value can change between the injected head script and this
            // module; never leave the solid first frame behind.
            endFirstFrame();
            return () => {};
          }
          if (globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
            endFirstFrame();
            return () => {};
          }
          started = true;
          let cancelled = false;
          const start = () => {
            if (cancelled) return;
            play()
              .then((played) => {
                if (!played) endFirstFrame();
              })
              .catch(() => endFirstFrame());
          };
          const doc = globalThis.document;
          if (!doc) return () => {};
          if (doc.readyState === 'loading') {
            doc.addEventListener('DOMContentLoaded', start, { once: true });
            return () => {
              cancelled = true;
              doc.removeEventListener('DOMContentLoaded', start);
              cleanup();
            };
          }
          start();
          return () => {
            cancelled = true;
            cleanup();
          };
        },
        preview() {
          return play({ preview: true });
        },
        dispose() {
          cleanup();
        },
      };
    }

    // ── the settings page ────────────────────────────────────────────────────

    let translateFn = (key, values) => fillText(zh[key] ?? key, values);
    let localeVersion = 0;
    const localeListeners = new Set();

    function fillText(template, values) {
      if (values === undefined) return template;
      return template.replace(/\{(\w+)\}/g, (match, name) => (values[name] === undefined ? match : String(values[name])));
    }

    function translate() {
      return translateFn;
    }

    function useLocaleVersion() {
      const [version, setVersion] = useState(localeVersion);
      useEffect(() => {
        const listener = () => setVersion(localeVersion);
        localeListeners.add(listener);
        if (localeVersion !== version) setVersion(localeVersion);
        return () => {
          localeListeners.delete(listener);
        };
        // `version` is read on mount; the listener tracks the live module value.
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, []);
      return version;
    }

    /**
     * The compact screen-and-play mark used by the Settings navigation row.
     * Drawn on the shell's 16px icon grid with its 1.1px line weight so it sits
     * at the same optical size as the shipped Settings glyphs.
     */
    function AppIcon({ size = 16 }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 16 16',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.1,
          strokeLinecap: 'butt',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
          focusable: 'false',
          style: { display: 'block', flex: '0 0 auto' },
        },
        h('rect', { x: 1.7, y: 1.9, width: 12.6, height: 11.8 }),
        h('path', { d: 'M1.7 5.2h12.6', opacity: 0.45 }),
        h('path', { d: 'M5.1 7.3 8 9.2 5.1 11.1V7.3Z', fill: 'currentColor', stroke: 'none' }),
        h('path', { d: 'M9.8 9.2h2.5', opacity: 0.55 }),
      );
    }

    function PlayGlyph() {
      return h(NativeIcon, { name: 'dsw-icon-play-outline-regular', size: 14 });
    }

    function EyeGlyph() {
      return h(NativeIcon, { name: 'dsw-icon-eye-outline-regular', size: 14 });
    }

    /** One labelled switch. */
    function Toggle({ checked, label, title, onChange, disabled = false }) {
      return h(
        'button',
        {
          type: 'button',
          className: 'jelly-switch',
          role: 'switch',
          'aria-checked': checked,
          'aria-label': label,
          title,
          disabled,
          onClick: () => onChange(!checked),
        },
        h('span', { className: 'jelly-switch-knob', 'aria-hidden': 'true' }),
      );
    }

    function Status({ on, t }) {
      return h(
        'span',
        { className: `jelly-status${on ? ' is-on' : ''}` },
        h('span', { className: 'jelly-status-dot', 'aria-hidden': 'true' }),
        on ? t('statusOn') : t('statusOff'),
      );
    }

    /** A miniature 550C terminal, drawn in CSS; no iframe while resting. */
    function BootSpecimen() {
      const nodes = [];
      for (let index = 0; index < 24; index += 1) {
        nodes.push(h('i', { key: index, style: { animationDelay: `${(index % 8) * 0.35}s` } }));
      }
      return h(
        'div',
        { className: 'jelly-boot-specimen', 'aria-hidden': 'true' },
        h(
          'div',
          { className: 'jelly-mini-top' },
          h('span', null, '◢ 550C // UAV-BS-07'),
          h('span', { className: 'jelly-mini-live' }, '● REC'),
        ),
        h(
          'div',
          { className: 'jelly-mini-grid' },
          h(
            'div',
            { className: 'jelly-mini-col' },
            h('b', null, 'TELEMETRY'),
            h('i', null),
            h('i', null),
            h('i', null),
            h('i', null),
          ),
          h(
            'div',
            { className: 'jelly-mini-main' },
            h('span', null, '[550C] 核心在线。'),
            h('span', null, '[550C] 链路污染：是。'),
            h('span', null, '[550C] 目标锁定：UAV-BS-07。'),
            h('span', { className: 'is-hot' }, 'SYSTEM IS REWRITTEN'),
          ),
          h('div', { className: 'jelly-mini-nodes' }, nodes),
        ),
        h(
          'div',
          { className: 'jelly-mini-bar' },
          h('span', null, 'OVERRIDE'),
          h('i', null),
          h('b', null, '100%'),
        ),
      );
    }

    /** The live skin specimen: a small shell mock with the real jelly canvas. */
    function SkinSpecimen({ t, canvasRef }) {
      return h(
        'div',
        { className: 'jelly-stage' },
        h(
          'div',
          { className: 'jelly-stage-rail' },
          h('span', { className: 'jelly-stage-brand' }, '◢ JELLY'),
          h('span', { className: 'jelly-stage-row is-active' }, t('stageRailOne')),
          h('span', { className: 'jelly-stage-row' }, t('stageRailTwo')),
          h('span', { className: 'jelly-stage-row' }, t('stageRailThree')),
          h('span', { className: 'jelly-stage-rail-foot' }, 'STILL WATER'),
        ),
        h(
          'div',
          { className: 'jelly-stage-water', ref: canvasRef },
          h(
            'div',
            { className: 'jelly-stage-toolbar' },
            h('span', null, 'STILL WATER / 01'),
            h('span', null, t('stageLive')),
          ),
          h('div', { className: 'jelly-stage-composer' }, t('stageComposer')),
        ),
      );
    }

    /** A quiet equaliser used by the sound specimen and the option tiles. */
    const SOUND_BARS = [6, 10, 15, 9, 19, 12, 7, 17, 23, 10, 6, 14, 9, 18, 12, 7, 15, 21, 10, 17, 6, 14, 9, 19, 12, 7, 18, 14, 23, 9, 15, 6, 12, 17, 10, 7, 19, 14, 9, 6];
    const SOUND_OPTION_BARS = [4, 9, 6, 11];

    function formatBytes(size) {
      if (!Number.isFinite(size) || size <= 0) return '';
      if (size < 1024) return `${Math.round(size)} B`;
      if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
      return `${(size / (1024 * 1024)).toFixed(1)} MB`;
    }

    /** The sound's own specimen: a waveform strip that moves while previewing. */
    function SoundSpecimen({ choice, customName, playing, t }) {
      const label = choice === 'custom' ? customName || t('soundCustom') : choice.toUpperCase();
      return h(
        'div',
        { className: `jelly-sound-specimen${playing ? ' is-playing' : ''}`, 'aria-hidden': 'true' },
        h(
          'div',
          { className: 'jelly-sound-specimen-head' },
          h('span', null, 'AUDIO / 03'),
          h('span', { className: 'jelly-sound-specimen-name' }, label),
        ),
        h(
          'div',
          { className: 'jelly-sound-bars' },
          SOUND_BARS.map((height, index) =>
            h('i', { key: index, style: { height: `${height}px`, animationDelay: `${(index % 8) * 52}ms` } }),
          ),
        ),
        h(
          'div',
          { className: 'jelly-sound-specimen-foot' },
          h('span', null, '44.1 KHZ'),
          h('span', null, 'MONO'),
          h('span', null, choice === 'custom' ? t('soundSpecimenLocal') : t('soundSpecimenSynth')),
        ),
      );
    }

    /**
     * 03 提示音 — one switch, four synthesised voices, one local upload.
     * The chapter owns its upload lifecycle; the player itself lives with the
     * plugin so it can speak while this page is closed.
     */
    function SoundChapter({ state, t, onToggle }) {
      const [custom, setCustom] = useState(null);
      const [busy, setBusy] = useState(false);
      const [note, setNote] = useState('');
      const [playing, setPlaying] = useState(false);
      const [volume, setVolume] = useState(state.volume);
      const fileRef = useRef(null);
      const playTimer = useRef(0);
      /** Invalidate an older preview's pending duration timer. */
      const playToken = useRef(0);
      const volumeTimer = useRef(0);
      const volumeValue = useRef(state.volume);
      const aliveRef = useRef(true);
      const busyRef = useRef(false);
      /** Invalidate a slow IndexedDB read when a newer upload/remove wins. */
      const customRead = useRef(0);
      /** Invalidate an upload/remove that was overtaken by a newer action. */
      const customMutation = useRef(0);
      /** A later explicit tone choice wins over an earlier upload/remove. */
      const choiceRevision = useRef(0);

      /** Keep the slider local, then persist once the drag settles. */
      const flushVolume = () => {
        if (volumeTimer.current === 0) return;
        clearTimeout(volumeTimer.current);
        volumeTimer.current = 0;
        writeSetting(SOUND_VOLUME_KEY, volumeValue.current);
      };

      /** Persist a pending slider value before the switch primes the player. */
      const toggleSound = (next) => {
        flushVolume();
        onToggle(next);
      };

      const changeVolume = (event) => {
        const next = Number(event.currentTarget.value);
        if (!Number.isFinite(next)) return;
        const previous = volumeValue.current;
        volumeValue.current = next;
        setVolume(next);
        // The document pointerdown prime saw the old 0 volume and returned
        // without creating the AudioContext. Prime now, in this user gesture,
        // with the value the slider is about to persist.
        if (previous <= 0 && next > 0) soundPlayer?.prime?.(next);
        if (volumeTimer.current !== 0) clearTimeout(volumeTimer.current);
        volumeTimer.current = setTimeout(() => {
          volumeTimer.current = 0;
          writeSetting(SOUND_VOLUME_KEY, volumeValue.current);
        }, 120);
      };

      useEffect(() => {
        volumeValue.current = state.volume;
        setVolume(state.volume);
      }, [state.volume]);

      useEffect(() => {
        aliveRef.current = true;
        let alive = true;
        const read = ++customRead.current;
        readCustomSoundResult().then((result) => {
          if (!alive || read !== customRead.current) return;
          if (result.record !== null) {
            setCustom(result.record);
            return;
          }
          setCustom(null);
          // Only a successful empty read proves the saved upload is gone; a
          // transient IndexedDB failure must keep the stored custom choice.
          if (result.ok && readSoundChoice() === 'custom') writeSetting(SOUND_CHOICE_KEY, BUILTIN_SOUNDS[0].id);
        });
        return () => {
          alive = false;
          aliveRef.current = false;
          if (playTimer.current !== 0) {
            clearTimeout(playTimer.current);
            playTimer.current = 0;
          }
          if (volumeTimer.current !== 0) {
            clearTimeout(volumeTimer.current);
            volumeTimer.current = 0;
            writeSetting(SOUND_VOLUME_KEY, volumeValue.current);
          }
        };
        // `state.soundChoice` is read on mount; later changes are user-driven.
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, []);

      const preview = (choice) => {
        flushVolume();
        let result = 0;
        try {
          result = soundPlayer?.preview?.(choice) ?? 0;
        } catch {
          /* the preview is a courtesy; configuration still saves */
        }
        if (playTimer.current !== 0) clearTimeout(playTimer.current);
        const token = ++playToken.current;
        setPlaying(false);
        playTimer.current = setTimeout(() => {
          if (!aliveRef.current || token !== playToken.current) return;
          setPlaying(true);
          Promise.resolve(result).then((durationMs) => {
            if (!aliveRef.current || token !== playToken.current) return;
            // Built-in previews keep the familiar short pulse; a long custom
            // clip keeps the specimen moving while its audio actually plays.
            const ms = Number.isFinite(durationMs) && durationMs > 0
              ? Math.max(1400, Math.min(SOUND_CUSTOM_MAX_SECONDS * 1000, durationMs))
              : 1400;
            playTimer.current = setTimeout(() => {
              if (!aliveRef.current || token !== playToken.current) return;
              setPlaying(false);
              playTimer.current = 0;
            }, ms);
          }).catch(() => {});
        }, 16);
      };

      const chooseSound = (id) => {
        choiceRevision.current += 1;
        writeSetting(SOUND_CHOICE_KEY, id);
        preview(id);
      };

      const onFile = async (event) => {
        const input = event.currentTarget;
        const file = input.files?.[0];
        input.value = '';
        if (!file || busyRef.current) return;
        const type = typeof file.type === 'string' ? file.type.toLowerCase() : '';
        const name = typeof file.name === 'string' ? file.name : '';
        // Some platforms report no MIME type for a drag-and-drop upload. Fall
        // back to the extension in that case instead of skipping the check.
        if (!type.startsWith('audio/') && !AUDIO_FILE_EXTENSION.test(name)) {
          setNote(t('soundUploadType'));
          return;
        }
        if (file.size > SOUND_CUSTOM_MAX_BYTES) {
          setNote(t('soundUploadSize'));
          return;
        }
        busyRef.current = true;
        setBusy(true);
        setNote('');
        customRead.current += 1;
        const mutation = ++customMutation.current;
        const choiceRevisionAtStart = choiceRevision.current;
        const choiceAtStart = readSoundChoice();
        const record = { blob: file, name: file.name, type: file.type || 'audio', size: file.size, updatedAt: Date.now() };
        try {
          const playable = await soundPlayer?.validateCustom?.(record);
          if (!aliveRef.current || mutation !== customMutation.current) return;
          if (playable === false) {
            setNote(t('soundUploadFailed'));
            return;
          }
          const persisted = await saveCustomSound(record);
          if (!aliveRef.current || mutation !== customMutation.current) return;
          setCustom(record);
          const stillChosen = choiceRevision.current === choiceRevisionAtStart && readSoundChoice() === choiceAtStart;
          if (stillChosen) writeSetting(SOUND_CHOICE_KEY, 'custom');
          setNote(persisted ? t('soundUploaded') : t('soundUploadedMemory'));
          if (stillChosen) preview('custom');
        } catch {
          if (aliveRef.current && mutation === customMutation.current) setNote(t('soundUploadFailed'));
        } finally {
          if (aliveRef.current && mutation === customMutation.current) {
            busyRef.current = false;
            setBusy(false);
          }
        }
      };

      const removeCustom = async () => {
        if (busyRef.current) return;
        busyRef.current = true;
        setBusy(true);
        setNote('');
        customRead.current += 1;
        const mutation = ++customMutation.current;
        try {
          const removed = await deleteCustomSound();
          if (!aliveRef.current || mutation !== customMutation.current) return;
          if (removed !== true) {
            setNote(t('soundRemoveFailed'));
            return;
          }
          try {
            soundPlayer?.forgetCustom?.();
          } catch {
            /* the decoded buffer is already gone */
          }
          setCustom(null);
          if (readSoundChoice() === 'custom') writeSetting(SOUND_CHOICE_KEY, BUILTIN_SOUNDS[0].id);
          setNote(t('soundRemoved'));
        } catch {
          if (aliveRef.current && mutation === customMutation.current) setNote(t('soundRemoveFailed'));
        } finally {
          if (aliveRef.current && mutation === customMutation.current) {
            busyRef.current = false;
            setBusy(false);
          }
        }
      };

      const option = (sound) =>
        h(
          'button',
          {
            key: sound.id,
            type: 'button',
            role: 'radio',
            className: 'jelly-sound-option',
            'aria-checked': state.soundChoice === sound.id,
            onClick: () => chooseSound(sound.id),
          },
          h(
            'span',
            { className: 'jelly-sound-wave', 'aria-hidden': 'true' },
            SOUND_OPTION_BARS.map((height, index) => h('i', { key: index, style: { height: `${height}px` } })),
          ),
          h('span', { className: 'jelly-sound-option-name' }, t(sound.label)),
          h('span', { className: 'jelly-sound-option-meta' }, sound.meta),
        );

      return h(
        'article',
        { className: 'jelly-card' },
        h(
          'div',
          { className: 'jelly-card-main' },
          h(
            'div',
            { className: 'jelly-card-title-row' },
            h('h3', null, t('soundTitle')),
            h(Status, { on: state.sound, t }),
          ),
          h('p', { className: 'jelly-card-copy' }, t('soundCopy')),
          h(
            'div',
            { className: 'jelly-card-actions' },
            h(Toggle, {
              checked: state.sound,
              label: fillText(t('switchAria'), { name: t('soundTitle') }),
              title: state.sound ? t('toggleOn') : t('toggleOff'),
              onChange: toggleSound,
            }),
            h(
              'button',
              {
                type: 'button',
                className: 'jelly-button',
                onClick: () => preview(),
                'aria-label': fillText(t('previewAria'), { name: t('soundTitle') }),
              },
              h(PlayGlyph),
              t('soundPreview'),
            ),
          ),
          h(
            'div',
            { className: 'jelly-sound-board' },
            h(
              'div',
              { className: 'jelly-sound-board-head' },
              h('span', { className: 'jelly-sound-board-title' }, t('soundPickLabel')),
              h('span', { className: 'jelly-sound-board-meta' }, t('soundPickMeta')),
            ),
            h(
              'div',
              { className: 'jelly-sound-grid', role: 'radiogroup', 'aria-label': t('soundPickLabel') },
              BUILTIN_SOUNDS.map(option),
              h(
                'button',
                {
                  type: 'button',
                  role: 'radio',
                  className: `jelly-sound-option${custom ? '' : ' is-empty'}`,
                  'aria-checked': state.soundChoice === 'custom' && custom !== null,
                  disabled: busy,
                  onClick: () => {
                    if (busy) return;
                    if (custom) chooseSound('custom');
                    else fileRef.current?.click();
                  },
                },
                h(
                  'span',
                  { className: 'jelly-sound-wave', 'aria-hidden': 'true' },
                  SOUND_OPTION_BARS.map((height, index) => h('i', { key: index, style: { height: `${height}px` } })),
                ),
                h('span', { className: 'jelly-sound-option-name' }, custom ? t('soundCustom') : t('soundUpload')),
                h('span', { className: 'jelly-sound-option-meta' }, custom ? formatBytes(custom.size) : '8 MB'),
              ),
            ),
            h(
              'div',
              { className: 'jelly-volume-row' },
              h('label', { className: 'jelly-sound-board-title', htmlFor: 'jelly-sound-volume' }, t('soundVolume')),
              h('input', {
                id: 'jelly-sound-volume',
                className: 'jelly-volume',
                type: 'range',
                min: 0,
                max: 100,
                step: 1,
                value: volume,
                'aria-label': t('soundVolumeAria'),
                onChange: changeVolume,
              }),
              h('output', { className: 'jelly-volume-value', htmlFor: 'jelly-sound-volume' }, `${volume}%`),
            ),
            h(
              'div',
              { className: 'jelly-upload-row' },
              h('input', {
                ref: fileRef,
                className: 'jelly-file',
                type: 'file',
                accept: 'audio/*',
                onChange: onFile,
                tabIndex: -1,
                'aria-hidden': 'true',
              }),
              h(
                'button',
                {
                  type: 'button',
                  className: 'jelly-button',
                  onClick: () => fileRef.current?.click(),
                  disabled: busy,
                },
                busy ? t('soundReading') : custom ? t('soundReplace') : t('soundUpload'),
              ),
              custom
                ? h('button', { type: 'button', className: 'jelly-button jelly-button-quiet', onClick: removeCustom, disabled: busy }, t('soundRemove'))
                : null,
              custom ? h('span', { className: 'jelly-upload-file' }, `${custom.name} · ${formatBytes(custom.size)}`) : null,
            ),
            h('p', { className: 'jelly-upload-hint' }, t('soundUploadHint')),
            note ? h('p', { className: 'jelly-sound-note', role: 'status' }, note) : null,
          ),
        ),
        h(SoundSpecimen, { choice: state.soundChoice, customName: custom?.name ?? '', playing, t }),
      );
    }

    /**
     * Choose the Session whose skill catalog Settings should preview.
     *
     * The main-view retention is the exact selected Session; when Settings is
     * opened before a Session is retained, the most recently active ordinary
     * Session is the best available catalog address. Subagent Sessions are
     * skipped because their catalogs are not user-invocable.
     */
    function selectSkillSessionId(state) {
      if (state === null || typeof state !== 'object' || !Array.isArray(state.ids)) return undefined;
      let fallback;
      for (const id of state.ids) {
        const row = state.byId?.[id];
        if (row === undefined || row.origin === 'subagent') continue;
        if ((row.retainedBy?.mainView ?? 0) > 0) return id;
        if (fallback === undefined) fallback = id;
      }
      return fallback;
    }

    /** A hook-shaped no-op for hosts whose Settings seat has no Session source. */
    function useNoSessions() {
      return undefined;
    }

    function AppearanceBootSettings(props) {
      useLocaleVersion();
      const t = translate();
      const useSessions = typeof props?.useSessions === 'function' ? props.useSessions : useNoSessions;
      const skillSessionId = useSessions(selectSkillSessionId);
      const state = useJellySettings();
      const [bootBusy, setBootBusy] = useState(false);
      const [skinBusy, setSkinBusy] = useState(false);
      const [tab, setTab] = useState(() => tabFromLocation() ?? 'boot');
      const canvasRef = useRef(null);
      const pageRef = useRef(null);
      const aliveRef = useRef(true);
      const skinBusyTimer = useRef(0);

      /** Keep a tab switch from inheriting the previous chapter's scroll offset. */
      const resetPageScroll = () => {
        const page = pageRef.current;
        if (page?.parentElement) page.parentElement.scrollTop = 0;
      };

      // Keep the visible chapter in step with the hash: a link, Back/Forward or
      // another toolbar action can address a chapter without remounting this page.
      useEffect(() => {
        const syncFromHash = () => {
          const next = tabFromLocation();
          if (next === null) return;
          if (next !== 'skin') skinBinding?.stopPreview?.();
          setTab((current) => (current === next ? current : next));
          resetPageScroll();
        };
        globalThis.addEventListener?.('hashchange', syncFromHash);
        globalThis.addEventListener?.('popstate', syncFromHash);
        return () => {
          globalThis.removeEventListener?.('hashchange', syncFromHash);
          globalThis.removeEventListener?.('popstate', syncFromHash);
        };
      }, []);

      // Mount one real jelly tank inside the specimen card. It is a true sample
      // of the renderer, not a screenshot; when the card leaves the DOM the
      // renderer's own disposer releases its sprites and listeners.
      useEffect(() => {
        const wrap = canvasRef.current;
        if (!wrap) return undefined;
        let dispose = null;
        try {
          dispose = mountJellyTank(wrap, { schoolSize: 4 });
        } catch {
          /* the specimen is decorative; a canvas failure leaves the card calm */
        }
        return () => {
          try {
            dispose?.();
          } catch {
            /* already gone */
          }
        };
      }, [tab]);

      // Leaving Settings ends an unfinished skin preview; a preview is a look,
      // not a saved state, and its floating pill must not outlive the page.
      // The busy timer is cleared with the component so no setState lands after
      // the page has gone.
      useEffect(() => {
        aliveRef.current = true;
        return () => {
          aliveRef.current = false;
          if (skinBusyTimer.current !== 0) clearTimeout(skinBusyTimer.current);
          skinBinding?.stopPreview?.();
        };
      }, []);

      const choose = (key) => (next) => {
        writeFlag(key, next);
        // A preview is only a temporary look; any explicit skin switch must
        // end it so the switch, not the preview timer, owns the live state.
        if (key === SKIN_KEY) skinBinding?.stopPreview();
        // Turning the sound on is itself a user gesture; prime here because the
        // document-level pointerdown listener already saw the old "off" value.
        if (key === SOUND_KEY && next) soundPlayer?.prime?.();
      };

      const selectTab = (next) => {
        if (next !== 'skin') skinBinding?.stopPreview?.();
        setTab(next);
        resetPageScroll();
        try {
          globalThis.history?.replaceState?.(null, '', TAB_HASH[next]);
        } catch {
          /* the hash is a convenience, never a requirement */
        }
      };

      const previewBoot = async () => {
        if (bootBusy) return;
        setBootBusy(true);
        try {
          await bootController?.preview?.();
        } catch {
          // The controller cleans up a failed mount itself; the Settings page
          // must simply become clickable again.
        } finally {
          if (aliveRef.current) setBootBusy(false);
        }
      };

      const endSkinBusy = () => {
        if (skinBusyTimer.current !== 0) {
          clearTimeout(skinBusyTimer.current);
          skinBusyTimer.current = 0;
        }
        if (aliveRef.current) setSkinBusy(false);
      };

      const previewSkin = () => {
        if (skinBusy || state.skin) return;
        let started = false;
        try {
          started = skinBinding?.preview?.(7000, endSkinBusy) === true;
        } catch {
          // A failed preview must fall back to an enabled button, never leave
          // the settings page stuck in its busy state.
          started = false;
        }
        setSkinBusy(started);
        if (started) {
          if (skinBusyTimer.current !== 0) clearTimeout(skinBusyTimer.current);
          skinBusyTimer.current = setTimeout(endSkinBusy, 7100);
        }
      };

      return h(
        'section',
        { ref: pageRef, className: 'jelly-settings', 'aria-labelledby': 'jelly-settings-title' },
        h(
          'header',
          { className: 'jelly-masthead' },
          h(
            'div',
            { className: 'jelly-title-row' },
            h('h1', { id: 'jelly-settings-title' }, t('title')),
          ),
          h('p', { className: 'jelly-lede' }, t('lede')),
        ),
        h(
          'nav',
          { className: 'jelly-index', role: 'tablist', 'aria-label': t('title') },
          h(
            'button',
            {
              type: 'button',
              className: 'jelly-index-item',
              id: 'jelly-tab-boot',
              role: 'tab',
              'aria-selected': tab === 'boot',
              'aria-controls': 'jelly-settings-boot',
              onClick: () => selectTab('boot'),
            },
            h('span', { className: 'jelly-index-name' }, t('indexBoot')),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'jelly-index-item',
              id: 'jelly-tab-skin',
              role: 'tab',
              'aria-selected': tab === 'skin',
              'aria-controls': 'jelly-settings-skin',
              onClick: () => selectTab('skin'),
            },
            h('span', { className: 'jelly-index-name' }, t('indexSkin')),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'jelly-index-item',
              id: 'jelly-tab-sound',
              role: 'tab',
              'aria-selected': tab === 'sound',
              'aria-controls': 'jelly-settings-sound',
              onClick: () => selectTab('sound'),
            },
            h('span', { className: 'jelly-index-name' }, t('indexSound')),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'jelly-index-item',
              id: 'jelly-tab-toolbox',
              role: 'tab',
              'aria-selected': tab === 'toolbox',
              'aria-controls': 'jelly-settings-toolbox',
              onClick: () => selectTab('toolbox'),
            },
            h('span', { className: 'jelly-index-name' }, t('indexToolbox')),
          ),
        ),
        // ── 01 开机动画 ──────────────────────────────────────────────────────
        h(
          'section',
          { className: 'jelly-block', id: 'jelly-settings-boot', role: 'tabpanel', 'aria-labelledby': 'jelly-tab-boot jelly-settings-boot-title', hidden: tab !== 'boot' },
          h(
            'div',
            { className: 'jelly-block-head' },
            h('h2', { id: 'jelly-settings-boot-title' }, t('sectionBoot')),
          ),
          h('p', { className: 'jelly-block-hint' }, t('sectionBootHint')),
          h(
            'article',
            { className: 'jelly-card' },
            h(
              'div',
              { className: 'jelly-card-main' },
              h(
                'div',
                { className: 'jelly-card-title-row' },
                h('h3', null, t('bootTitle')),
                h(Status, { on: state.boot, t }),
              ),
              h('p', { className: 'jelly-card-copy' }, t('bootCopy')),
              h(
                'div',
                { className: 'jelly-card-actions' },
                h(Toggle, {
                  checked: state.boot,
                  label: fillText(t('switchAria'), { name: t('bootTitle') }),
                  title: state.boot ? t('toggleOn') : t('toggleOff'),
                  onChange: choose(BOOT_KEY),
                }),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'jelly-button',
                    onClick: previewBoot,
                    disabled: bootBusy,
                    'aria-label': fillText(t('previewAria'), { name: t('bootTitle') }),
                  },
                  h(PlayGlyph),
                  bootBusy ? t('previewing') : t('preview'),
                ),
              ),
            ),
            tab === 'boot' ? h(BootSpecimen) : null,
          ),
          h(
            'p',
            { className: 'jelly-footnote' },
            t('bootNotePre'),
            ' ',
            h(
              'a',
              { href: 'https://github.com/Voidpocket/html_550c', target: '_blank', rel: 'noopener noreferrer' },
              'html_550c',
            ),
            t('bootNotePost'),
          ),
        ),
        // ── 02 皮肤 ──────────────────────────────────────────────────────────
        h(
          'section',
          { className: 'jelly-block', id: 'jelly-settings-skin', role: 'tabpanel', 'aria-labelledby': 'jelly-tab-skin jelly-settings-skin-title', hidden: tab !== 'skin' },
          h(
            'div',
            { className: 'jelly-block-head' },
            h('h2', { id: 'jelly-settings-skin-title' }, t('sectionSkin')),
          ),
          h('p', { className: 'jelly-block-hint' }, t('sectionSkinHint')),
          h(
            'article',
            { className: 'jelly-card' },
            h(
              'div',
              { className: 'jelly-card-main' },
              h(
                'div',
                { className: 'jelly-card-title-row' },
                h('h3', null, t('skinTitle')),
                h(Status, { on: state.skin, t }),
              ),
              h('p', { className: 'jelly-card-copy' }, t('skinCopy')),
              h(
                'div',
                { className: 'jelly-card-actions' },
                h(Toggle, {
                  checked: state.skin,
                  label: fillText(t('switchAria'), { name: t('skinTitle') }),
                  title: state.skin ? t('toggleOn') : t('toggleOff'),
                  onChange: choose(SKIN_KEY),
                }),
                state.skin
                  ? h('span', { className: 'jelly-card-inline-note' }, t('skinOnHint'))
                  : h(
                      'button',
                      {
                        type: 'button',
                        className: 'jelly-button',
                        onClick: previewSkin,
                        disabled: skinBusy,
                        'aria-label': fillText(t('previewAria'), { name: t('skinTitle') }),
                      },
                      h(EyeGlyph),
                      skinBusy ? t('previewSkinBusy') : t('previewSkin'),
                    ),
              ),
              h(
                'ul',
                { className: 'jelly-meta' },
                h('li', null, t('skinMetaOne')),
                h('li', null, t('skinMetaTwo')),
                h('li', null, t('skinMetaThree')),
              ),
            ),
            tab === 'skin' ? h(SkinSpecimen, { t, canvasRef }) : null,
          ),
        ),
        // ── 03 提示音 ────────────────────────────────────────────────────────
        h(
          'section',
          { className: 'jelly-block', id: 'jelly-settings-sound', role: 'tabpanel', 'aria-labelledby': 'jelly-tab-sound jelly-settings-sound-title', hidden: tab !== 'sound' },
          h(
            'div',
            { className: 'jelly-block-head' },
            h('h2', { id: 'jelly-settings-sound-title' }, t('sectionSound')),
          ),
          h('p', { className: 'jelly-block-hint' }, t('sectionSoundHint')),
          tab === 'sound' ? h(SoundChapter, { state, t, onToggle: choose(SOUND_KEY) }) : null,
        ),
        // ── 04 工具箱 ────────────────────────────────────────────────────────
        h(
          'section',
          { className: 'jelly-block', id: 'jelly-settings-toolbox', role: 'tabpanel', 'aria-labelledby': 'jelly-tab-toolbox jelly-settings-toolbox-title', hidden: tab !== 'toolbox' },
          h(
            'div',
            { className: 'jelly-block-head' },
            h('h2', { id: 'jelly-settings-toolbox-title' }, t('sectionToolbox')),
          ),
          h('p', { className: 'jelly-block-hint' }, t('sectionToolboxHint')),
          tab === 'toolbox' ? h(ToolboxChapter, { t, skillSessionId }) : null,
        ),
        h('p', { className: 'jelly-local-note' }, t('localHint')),
      );
    }

    // ── plugin lifetime ──────────────────────────────────────────────────────

    let skinBinding = null;
    let bootController = null;
    let soundPlayer = null;
    /** The optional live skills remote, published for toolbox actions. */
    let skillsRemote = null;

    /**
     * `remote.skills` is optional: without a skill service the rest of the
     * bundle (boot, skin, sound, prompts, notes and todos) must still load,
     * and the skill card reports itself unavailable.
     */
    const inject = ['slots', 'locale', 'theme'];

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'appearance & boot: dictionaries');
      const bind = () => {
        translateFn = ctx.locale.bind(NS);
      };
      bind();
      ctx.effect(
        () =>
          ctx.locale.subscribe(() => {
            bind();
            localeVersion += 1;
            for (const listener of localeListeners) {
              try {
                listener();
              } catch {
                /* one mounted view must not stop the rest from relabelling */
              }
            }
          }),
        'appearance & boot: locale binding',
      );

      // The stylesheet carries both the skin rules (gated by the body marker)
      // and the Settings page's own palette. Removing the tag unloads all of it.
      ctx.effect(() => {
        const doc = globalThis.document;
        if (!doc) return () => {};
        const tag = doc.createElement('style');
        tag.dataset.plugin = '@local/dsh-appearance-boot';
        tag.textContent = CSS;

        let active = true;
        let headObserver = null;
        let rootObserver = null;
        let watchedHead = null;

        const currentHead = () => doc.head ?? doc.documentElement;
        const ensureStyle = () => {
          if (!active) return;
          const head = currentHead();
          if (head && typeof head.append === 'function' && tag.parentElement !== head) head.append(tag);
        };
        const watchHead = () => {
          if (!active || typeof MutationObserver !== 'function') return;
          const head = currentHead();
          if (head === watchedHead) return;
          headObserver?.disconnect();
          watchedHead = head;
          if (!head) return;
          headObserver = new MutationObserver(() => {
            if (!active) return;
            ensureStyle();
            watchHead();
          });
          headObserver.observe(head, { childList: true });
        };

        ensureStyle();
        watchHead();
        // A replaced or temporarily removed <head> is a direct-child change of
        // <html>; the head observer alone would stay attached to the old head
        // and the stylesheet would never come back.
        if (typeof MutationObserver === 'function' && doc.documentElement) {
          rootObserver = new MutationObserver(() => {
            if (!active) return;
            ensureStyle();
            watchHead();
          });
          rootObserver.observe(doc.documentElement, { childList: true });
        }

        return () => {
          active = false;
          headObserver?.disconnect();
          rootObserver?.disconnect();
          tag.remove();
        };
      }, 'appearance & boot: stylesheet');

      // The player owns one AudioContext and its gesture listeners for the
      // lifetime of the plugin. The completion signal is optional: a profile
      // without ui-session still gets the Settings page and its previews.
      ctx.effect(() => {
        const player = createSoundPlayer();
        soundPlayer = player;
        return () => {
          if (soundPlayer === player) soundPlayer = null;
          player.dispose();
          closeSoundDatabase();
        };
      }, 'appearance & boot: completion sound');
      // Skills are an optional capability. Using a nested injection keeps the
      // boot, skin, sound and local libraries working in a profile that has no
      // skill service; only the skill card reports itself unavailable.
      ctx.inject(['remote', 'remote:skills'], (remoteCtx) => {
        let remote = null;
        try {
          remote = remoteCtx.remote?.skills ?? null;
        } catch {
          remote = null;
        }
        skillsRemote = remote;
        remoteCtx.effect(
          () => () => {
            if (skillsRemote === remote) skillsRemote = null;
          },
          'appearance & boot: skills remote',
        );
      });
      ctx.inject(['uiSession', 'uiSession:sessionStatus', 'sessions'], (soundCtx) =>
        soundCtx.effect(
          () => watchCompletions(soundCtx.uiSession, soundCtx.sessions, () => soundPlayer?.playCompletion()),
          'appearance & boot: completion signal',
        ),
      );

      const binding = createSkinBinding(ctx);
      skinBinding = binding;
      ctx.effect(() => {
        const sync = () => {
          try {
            binding.sync();
          } catch {
            // A theme/token failure must not take the Settings page or the
            // switch storage listeners down with it; the next change retries.
          }
        };
        const stop = subscribeSettings(sync);
        sync();
        return () => {
          stop();
          try {
            binding.dispose();
          } finally {
            if (skinBinding === binding) skinBinding = null;
          }
        };
      }, 'appearance & boot: switch binding');

      const controller = createBootController();
      bootController = controller;
      ctx.effect(() => {
        const stopAuto = controller.autoStart();
        return () => {
          stopAuto();
          try {
            controller.dispose();
          } finally {
            if (bootController === controller) bootController = null;
          }
        };
      }, 'appearance & boot: boot animation');

      // ── the four composer tools ───────────────────────────────────────────
      //
      // `conversation.input.left` begins immediately after the permission and
      // plan seats in the composer's tool row, so order 0/1/2/3 puts the
      // prompt, skill, note and todo glyphs exactly where the toolbox promises:
      // to the right of the permission chip, at the same 28px control height.
      ctx.slots.inject('conversation.input.left', () =>
        ctx.slots.register(
          {
            name: 'conversation.input.left',
            id: 'appearance-boot-prompts',
            order: 0,
            locale: NS,
          },
          PromptComposerButton,
        ),
      );
      ctx.slots.inject('conversation.input.left', () =>
        ctx.slots.register(
          {
            name: 'conversation.input.left',
            id: 'appearance-boot-skills',
            order: 1,
            locale: NS,
          },
          SkillComposerButton,
        ),
      );
      ctx.slots.inject('conversation.input.left', () =>
        ctx.slots.register(
          {
            name: 'conversation.input.left',
            id: 'appearance-boot-notes',
            order: 2,
            locale: NS,
          },
          NoteComposerButton,
        ),
      );
      ctx.slots.inject('conversation.input.left', () =>
        ctx.slots.register(
          {
            name: 'conversation.input.left',
            id: 'appearance-boot-todos',
            order: 3,
            locale: NS,
          },
          TodoComposerButton,
        ),
      );

      // The reminder seat belongs to the sidebar foot on every panel, not to
      // Settings: a reminder must arrive wherever the user is working.
      ctx.slots.inject('sidebar.footer.action', () =>
        ctx.slots.register(
          {
            name: 'sidebar.footer.action',
            id: 'appearance-boot-todos',
            order: 0,
            locale: NS,
          },
          TodoReminderDock,
        ),
      );

      ctx.slots.inject('settings.section', () =>
        ctx.slots.register(
          {
            name: 'settings.section',
            id: 'appearance-boot',
            order: 13,
            locale: NS,
            label: () => translate()('nav'),
          },
          AppearanceBootSettings,
        ),
      );
      ctx.slots.inject('settings.section.icon', () =>
        ctx.slots.register(
          {
            name: 'settings.section.icon',
            id: 'appearance-boot',
            order: 13,
          },
          AppIcon,
        ),
      );
    }

    return { inject, apply };

  },
});
