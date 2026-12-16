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
