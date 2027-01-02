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
