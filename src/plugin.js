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
