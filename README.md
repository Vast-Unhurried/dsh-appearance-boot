# Appearance & Boot

`@local/dsh-appearance-boot` (display name **Appearance & Boot** / **外观与启动**)
bundles the system-wide still-water skin, the **550C boot animation**, a
**task-completion sound** and a **toolbox** (技能, 提示词, 笔记, 待办任务). All four
are configured from one page: **设置 → 外观与启动**.

## Requirements

DeepSeek Harness 0.4.1-alpha.2 or a compatible build. The skin covers the card,
hover-card, notification, menu, chat-code, appearance-picker, mask and diff
tokens of the 0.4.1 token surface.

## Settings

The page follows the shell's native Settings typography and controls, with four
tab-filtered chapters. Selecting **开机动画** shows only the boot animation,
**皮肤** only the skin, **提示音** only the completion sound, and **工具箱** only
the toolbox.

| Chapter | What it does |
|---|---|
| **开机动画** | Plays the 550C terminal takeover once per page load, then reveals the app. Preview plays it on demand without changing the startup switch. |
| **皮肤** | Applies the neutral palette, square materials and the shared ASCII-jellyfish canvas to the whole Harness. Preview applies it to the live interface for seven seconds, then restores the previous state. |
| **提示音** | Plays a short tone when an Agent turn finishes. Four built-in tones are synthesised locally; volume is adjustable, and one custom audio file can be uploaded, replaced or removed. |
| **工具箱** | Owns the **技能** picker and three local libraries, **提示词**, **笔记** and **待办任务**. Skills, prompts, notes and todos also appear as four icon controls in the composer toolbar. Every library supports create, edit, copy, delete, pin-to-top and drag ordering; a new note or todo joins the top of its group by default. A todo also has a checkbox and a custom calendar/scroll-wheel reminder whose three-day reminder window surfaces at the lower left of the sidebar. The skill card supports rename, reset, pin-to-top and drag ordering of the live Session catalog. |

The skin and boot switches are stored in `localStorage`
(`dsh-appearance-boot:boot` and `dsh-appearance-boot:skin`) and default to on.
The sound switch, volume and selected tone use their own keys and default to on,
60% and the drop tone. The toolbox document uses
`dsh-appearance-boot:toolbox` (prompts, notes and per-skill display preferences).
They survive a refresh and never touch page layout or information architecture.

## 550C boot animation

The animation comes from [Voidpocket/html_550c](https://github.com/Voidpocket/html_550c)
(MIT). This build starts after the original logo-drawing opening — the first few
seconds with the SVG 550C mark are omitted — and then follows the source's
terminal takeover as-is: access authorization, link monitor, signal pollution,
firmware injection, the 47-node rewrite, and the final `SYSTEM IS REWRITTEN`
card. It runs about ten seconds, can be skipped by clicking the frame or
pressing `Esc`, and is played inside an isolated same-origin iframe so its
stylesheet and script never touch the Harness shell. The final `SYSTEM IS
REWRITTEN` frame is held just long enough to read, then the terminal glitches
and collapses toward the CRT point without drawing a central singular point or
radial light rays. A white-hot flash, shockwave rings, and a final scanline
sweep hand the screen over to the already-loaded Harness interface.

The Host half also injects a solid `#050403` first frame into every index
response while the animation is enabled, so DSH's own "HARNESS / Loading
plugins…" card never flashes underneath. The client replaces that cover with the
real iframe on the first frame.

## The skin

- The neutral shell palette is applied through `ctx.theme.overrideTokens`, so
  the built-in light / dark / system preference remains the only appearance
  switch.
- Square material rules cover the shapes a token cannot express (menus, dialogs,
  tooltips, composer card, scrollbars, selection).
- One `shell`-frame canvas holds six procedural ASCII species (veil, lantern,
  kelp, ghost, deep, pearl). Each animal swims with a true two-dimensional
  heading, pulsing, gliding, banking slightly and trailing a layered skirt.
- Pointer movement is a visible eddy; a click sends a pressure ring through the
  school. Reduced motion holds a composed static frame.
- Each species is rasterised once per theme into seven cached layers; the
  animation loop composites sprites rather than repainting thousands of glyphs.

## The toolbox

- **技能** is a live, Session-scoped view of the user-installed skill
  catalog (`ctx.remote.skills.list`, filtered to `~/.dsh/skills` and project
  `.dsh/skills`). Bundled DSH skills, shared `.agents` skills from other
  tools, and plugin-provided support skills are deliberately left out: this
  picker is the user's own DSH library. Settings lists the catalog for the selected Session and
  lets the user change each skill's display name, restore the original name,
  pin it to the top and drag-order it. Preferences are keyed by the immutable
  skill name in `dsh-appearance-boot:toolbox`, so an uninstalled skill keeps its
  place if it later returns. The card never creates, deletes or edits a skill;
  invocation stays the skill's own `/name` gesture.
- **提示词**, **笔记** and **待办任务** are local libraries in
  `dsh-appearance-boot:toolbox`. Settings supports create, edit, copy, delete,
  pin-to-top and drag ordering (Alt + ↑/↓ also moves a row for keyboard users).
  The composer's note and todo menus also support inline add, edit, duplicate,
  pin and delete, without leaving the conversation.
- **待办任务** adds a completion checkbox and one optional reminder. The
  reminder editor pairs a neutral, custom month grid with two scroll-wheel
  drums for hours and minutes (only the centre digit is drawn; each notch has
  a spring and a hardware pulse where the platform supports it); the stamp is
  stored as an epoch millisecond value. A task enters the tray at
  `sidebar.footer.action` three calendar days before its reminder time, above
  the account row and over the Session list, on every panel. The tray shows
  one reminder row at a time; the wheel scrolls through the rest. It stays
  expanded until the task is completed or snoozed for ten minutes. Clicking
  the footer row collapses the tray for ten minutes, then it expands again
  while a task is still inside its reminder window. A reminder can repeat every
  N days, weeks or months; checking a repeating task advances it to the next
  occurrence instead of closing it. A repeating series stays anchored to its
  original reminder date, so a month-end date only clamps for that occurrence
  (Jan 31 → Feb 28 → Mar 31) and does not drift permanently.
- Four 28×28 icon controls register in `conversation.input.left`, immediately
  after the composer's permission and plan seats, in the order **提示词 → 技能
  → 笔记 → 待办**. The prompt control uses the bulb mark from `icon-studies/set-05`
  (A / Classic); the skill control uses the bolt mark from `icon-studies/set-08`
  (A / 闪电, with the small companion star omitted). Clicking one opens a
  menu; hovering a short name shows the full entry in a preview strip (a
  skill's description and "when to use" guidance; a todo shows its full text).
  Choosing a prompt or note inserts it into the current draft at the caret
  through the published `InputActions`; a skill lands as the literal
  `/skill-name ` token the host recognises. A todo row opens its editor
  instead, and its checkbox completes the task in place.

## The completion sound

- The trigger is `ctx.uiSession.sessionStatus`: a main Session that goes from
  running to idle raises one completion edge. Host list baselines and
  `api-session/status` events are already reconciled by that service, so the
  plugin never polls and never touches Remote internals.
- Subagent Sessions are separate tasks and are filtered out; only the parent
  Session's final completion plays, so one task produces one sound.
- The four built-in tones (`drop`, `chime`, `glass`, `signal`) are synthesised
  with Web Audio envelopes; there are no audio assets, fetches or licences.
- `提示音` owns the switch, a 0–100 volume slider, the tone picker and one
  custom upload (up to 8 MB and 120 seconds). The custom file is decoded and stored in IndexedDB
  (`dsh-appearance-boot:sounds`) and never leaves the machine; a browser
  without IndexedDB keeps it in memory for the current page only.
- A user gesture primes the `AudioContext` and runs a silent one-sample warm-up.
  `resume()` is awaited before scheduling the first audible note, and that first
  note receives a longer lead. This fixes the “first ring is incomplete” case:
  a cold audio device used to wake while the first 20–100 ms of the envelope had
  already passed, so the attack and the start of the tone were lost. Later notes
  keep the tight 20 ms lead.
- A built-in tone releases its output graph from the last oscillator's `ended`
  event, never from a wall-clock timer, so a paused audio clock cannot cut its
  tail off while the window is suspended.
- If the browser still refuses autonomous playback, the completion attempt stays
  silent instead of raising an error; the Settings preview always works from its
  own click.
- Volume uses a perceptual curve over a near-full-scale master; a limiter keeps
  100% loud without clipping, while custom audio takes a unity-style path.

## Files

| File | Role |
|---|---|
| `client.js` | Built Client module: settings page, skin runtime, boot controller, completion sound and toolbox. `client-<version>.js` is the version-pinned copy that `package.json` exports. |
| `index.js` | Host half: serves `boot/550c.html` and injects the first frame. |
| `boot/550c.html` | Self-contained 550C page (logo opening removed). |
| `src/style.js` | Palette, skin rules, Settings page styles and toolbox/composer styles. |
| `src/jelly.js` | Procedural ASCII jellyfish renderer. |
| `src/toolbox.js` | Skill/prompt/note/todo stores, settings libraries, composer pickers and the reminder dock. |
| `src/plugin.js` | Switches, settings UI, completion sound, skin and boot runtimes. |
| `cordis.patch.yml` | Inserts the plugin row. |
| `THIRD-PARTY-NOTICES.md` | Source and licence note for the 550C animation. |

## Build and verify

```text
node dsh-appearance-boot/build.mjs    # rebuild client.js and client-<version>.js from src/
node _verify/probe-tabs.mjs           # drives the live app; uses DSH_GUI_URL or --url
node _verify/probe-toolbox.mjs        # composer pickers and the toolbox settings chapter
node _verify/probe-note-menu.mjs      # stable prompt/note menus and inline note actions
node _verify/probe-todo.mjs           # todo card, composer menu, wheel reminder and sidebar dock
node _verify/probe-reminder-logic.mjs # repeating reminder window and anchor pure-logic checks
node _verify/probe-skill-picker.mjs   # skill picker position, live catalog, rename/pin/drag
node _verify/probe-sound.mjs          # checks the completion player in a mocked VM
node _verify/probe-sound-first.mjs    # cold-context first-note attack and lead
node _verify/probe-sound-tail.mjs     # the built-in output releases on ended, never a wall-clock cut
node _verify/probe-sound-upload.mjs   # uploads a WAV through the live Settings page
node _verify/probe-appearance-tokens.mjs # the 0.3.0 Appearance cubes use the skin tokens
node _verify/tokens-appearance.mjs    # every colour token the shell ships is skinned
node _verify/dead-code-appearance.mjs # dead declarations, CSS rules, locale keys
node _verify/shot-shell.mjs           # captures the active skin on the shell
node _verify/boot-timing.mjs          # measures the standalone boot page
```

## Credits

- 550C animation and original HTML: [Voidpocket](https://github.com/Voidpocket),
  MIT. The plugin adaptation keeps the source's palette, panels and timeline
  after the omitted logo opening.
- The water skin, Appearance & Boot settings page and plugin engineering: this
  workspace.
