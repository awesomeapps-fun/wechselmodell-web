import {
  MONTHS_DE, monthCells, countMonth, countYearFrom, shares, classify, patternFor,
  swapDay, swapInPattern, shiftMonth, parseNights, directNights, yearShare,
  type Plan, type RhythmId, type Weekday, type Nights,
} from "../lib/share";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const now = new Date();
const state = {
  rhythm: "7-7" as RhythmId,
  extra: null as Weekday | null,
  plan: { pattern: patternFor("7-7"), overrides: {} } as Plan,
  year: now.getFullYear(),
  month: now.getMonth(),
  direct: "182",
  focusDay: 1,
};

const el = {
  pctMe: $("pct-me"),
  period: $("period"),
  nMe: $("n-me"),
  nOther: $("n-other"),
  announce: $("announce"),
  chips: Array.from(document.querySelectorAll<HTMLButtonElement>(".chip")),
  extraBox: $("weekend-extra"),
  extraSelect: $<HTMLSelectElement>("weekend-day"),
  directBox: $("direct"),
  directInput: $<HTMLInputElement>("direct-input"),
  directError: $("direct-error"),
  sheet: $("sheet"),
  title: $("month-title"),
  grid: $("grid"),
  hint: $("hint"),
  prev: $<HTMLButtonElement>("prev"),
  next: $<HTMLButtonElement>("next"),
  modelName: $("model-name"),
  yearPct: $("year-pct"),
  // Nur bei der Skala vorhanden.
  pin: document.getElementById("scale-pin"),
  pinVal: document.getElementById("scale-val"),
  bars: Array.from(document.querySelectorAll<HTMLElement>(".scale-zone")),
  zones: Array.from(document.querySelectorAll<HTMLElement>(".scale-legend [data-zone]")),
};
const dative = el.modelName.dataset.case === "dative";

function showScale(pct: number | null, modelId: string | null) {
  if (el.pin) {
    el.pin.hidden = pct === null;
    if (pct !== null) el.pin.style.setProperty("--p", pct + "%");
  }
  if (el.pinVal && pct !== null) el.pinVal.textContent = pct + "\u{a0}%";
  // Die Skala ist symmetrisch; hervorgehoben wird nur der Bereich, in dem die Markierung steht.
  const active = pct === null || modelId === null ? -1
    : modelId === "paritaetisch" ? 2
    : modelId === "asymmetrisch" ? (pct < 50 ? 1 : 3)
    : pct < 50 ? 0 : 4;
  el.bars.forEach((b, i) => {
    if (i === active) b.dataset.active = "true";
    else delete b.dataset.active;
  });
  el.zones.forEach((z) => {
    if (z.dataset.zone === modelId) z.dataset.active = "true";
    else delete z.dataset.active;
  });
}

const HINTS = {
  template: "Tipp auf einen Tag, um die Nacht zu tauschen.",
  custom: "Ein Tipp tauscht diesen Tag in jeder zweiten Woche.",
};

let renderedMonth = "";
let lastAnnounce = "";

function renderGrid() {
  const { lead, cells } = monthCells(state.plan, state.year, state.month);
  const monthId = state.year + "-" + state.month;
  if (state.focusDay > cells.length) state.focusDay = cells.length;
  if (monthId !== renderedMonth) {
    renderedMonth = monthId;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < lead; i++) {
      const pad = document.createElement("span");
      pad.className = "pad";
      frag.append(pad);
    }
    for (const c of cells) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "day";
      b.dataset.day = String(c.day);
      b.textContent = String(c.day);
      const t = new Date();
      if (t.getFullYear() === state.year && t.getMonth() === state.month && t.getDate() === c.day) {
        b.setAttribute("aria-current", "date");
      }
      frag.append(b);
    }
    el.grid.replaceChildren(frag);
    el.title.textContent = MONTHS_DE[state.month] + " " + state.year;
  }
  const buttons = el.grid.querySelectorAll<HTMLButtonElement>(".day");
  cells.forEach((c, i) => {
    const b = buttons[i];
    b.dataset.owner = c.owner;
    b.setAttribute("aria-pressed", c.owner === "me" ? "true" : "false");
    b.setAttribute("aria-label", c.label);
    b.tabIndex = c.day === state.focusDay ? 0 : -1;
  });
}

function show(n: Nights, period: string, yearN: Nights) {
  const p = shares(n);
  el.pctMe.textContent = String(p.me);
  el.period.textContent = period;
  el.nMe.textContent = String(n.me);
  el.nOther.textContent = String(n.other);
  const model = classify(yearN);
  const ys = yearShare(yearN);
  el.yearPct.textContent = String(ys.pct);
  el.modelName.textContent = dative ? model.nameDative : model.name;
  showScale(ys.pct, model.id);
  const msg = period + ": " + p.me + " Prozent bei dir, " + n.me + " Nächte bei dir, " + n.other +
    " beim anderen Elternteil. Aufs Jahr gerechnet " + ys.pct + " Prozent bei dir, etwa ein " + model.name + ".";
  if (msg !== lastAnnounce) {
    lastAnnounce = msg;
    el.announce.textContent = msg;
  }
}

function render() {
  el.chips.forEach((c) => c.setAttribute("aria-pressed", c.dataset.rhythm === state.rhythm ? "true" : "false"));
  el.extraBox.hidden = state.rhythm !== "weekend";
  const direct = state.rhythm === "direct";
  el.directBox.hidden = !direct;
  el.sheet.hidden = direct;

  if (direct) {
    const r = parseNights(state.direct);
    el.directInput.setAttribute("aria-invalid", r.ok ? "false" : "true");
    el.directError.textContent = r.ok ? "" : r.error;
    if (!r.ok) {
      for (const x of [el.pctMe, el.nMe, el.nOther, el.yearPct]) x.textContent = "–";
      showScale(null, null);
      return;
    }
    const n = directNights(r.value);
    show(n, "Im Jahr", n);
    return;
  }

  el.hint.textContent = state.rhythm === "custom" ? HINTS.custom : HINTS.template;
  renderGrid();
  const n = countMonth(state.plan, state.year, state.month);
  const y = countYearFrom(state.plan, state.year, state.month);
  show(n, "Im " + MONTHS_DE[state.month], y);
}

el.chips.forEach((chip) =>
  chip.addEventListener("click", () => {
    const id = chip.dataset.rhythm as RhythmId;
    if (id === "custom") {
      // Der eigene Plan startet mit dem zuletzt gewählten Muster.
      state.plan = { pattern: [...state.plan.pattern], overrides: {} };
    } else if (id !== "direct") {
      state.plan = { pattern: patternFor(id, state.extra), overrides: {} };
    }
    state.rhythm = id;
    render();
  }),
);

el.extraSelect.addEventListener("change", () => {
  const v = el.extraSelect.value;
  state.extra = v === "" ? null : (Number(v) as Weekday);
  state.plan = { pattern: patternFor("weekend", state.extra), overrides: {} };
  render();
});

el.directInput.addEventListener("input", () => {
  state.direct = el.directInput.value;
  render();
});

function go(delta: number) {
  const m = shiftMonth(state.year, state.month, delta);
  state.year = m.year;
  state.month = m.month;
  render();
}
el.prev.addEventListener("click", () => go(-1));
el.next.addEventListener("click", () => go(1));

el.grid.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>(".day");
  if (!b) return;
  const day = Number(b.dataset.day);
  state.focusDay = day;
  state.plan = state.rhythm === "custom"
    ? { pattern: swapInPattern(state.plan.pattern, state.year, state.month, day), overrides: {} }
    : swapDay(state.plan, state.year, state.month, day);
  render();
});

el.grid.addEventListener("keydown", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>(".day");
  if (!b) return;
  const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
  const buttons = el.grid.querySelectorAll<HTMLButtonElement>(".day");
  let target: number | null = null;
  if (e.key in steps) target = Number(b.dataset.day) + steps[e.key];
  else if (e.key === "Home") target = 1;
  else if (e.key === "End") target = buttons.length;
  if (target === null) return;
  e.preventDefault();
  target = Math.min(Math.max(target, 1), buttons.length);
  state.focusDay = target;
  buttons.forEach((x) => (x.tabIndex = Number(x.dataset.day) === target ? 0 : -1));
  buttons[target - 1].focus();
});

render();
