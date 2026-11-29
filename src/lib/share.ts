export type Owner = "me" | "other";
export type TemplateId = "7-7" | "2-2-5-5" | "3-4-4-3" | "2-2-3";
export type RhythmId = TemplateId | "weekend" | "custom" | "direct";
/** 0 = Montag … 6 = Sonntag */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

const M: Owner = "me";
const O: Owner = "other";

export const MONTHS_DE = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];
export const WEEKDAYS_DE = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
export const WEEKDAYS_LONG_DE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];

/** 14-Tage-Muster ab Montag: Eintrag i = Nacht nach Tag i. */
export const TEMPLATES: Record<TemplateId, Owner[]> = {
  "7-7": [M, M, M, M, M, M, M, O, O, O, O, O, O, O],
  "2-2-5-5": [M, M, O, O, M, M, M, M, M, O, O, O, O, O],
  "3-4-4-3": [M, M, M, O, O, O, O, M, M, M, M, O, O, O],
  "2-2-3": [M, M, O, O, M, M, M, O, O, M, M, O, O, O],
};

/** Jedes 2. Wochenende Fr–So: Nächte Freitag und Samstag; optional eine Nacht pro Woche. */
export function weekendPattern(extra: Weekday | null): Owner[] {
  const p: Owner[] = Array(14).fill(O);
  p[4] = M;
  p[5] = M;
  if (extra !== null) {
    p[extra] = M;
    p[7 + extra] = M;
  }
  return p;
}

/** Fortlaufende Tagesnummer (UTC, ohne Zeitzonen-Effekte). */
export function dayNumber(year: number, month: number, day: number): number {
  return Math.round(Date.UTC(year, month, day) / 86_400_000);
}

/** Montag, 30. November 2026: Beginn von Woche 1 jedes Musters. */
export const CYCLE_START = dayNumber(2026, 10, 30);

export function cyclePos(day: number): number {
  return (((day - CYCLE_START) % 14) + 14) % 14;
}

export function weekdayOf(year: number, month: number, day: number): Weekday {
  return ((new Date(Date.UTC(year, month, day)).getUTCDay() + 6) % 7) as Weekday;
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
}

export function dateKey(year: number, month: number, day: number): string {
  return year + "-" + String(month + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
}

export function swap(owner: Owner): Owner {
  return owner === M ? O : M;
}

export interface Plan {
  pattern: Owner[];
  /** Einzelne getauschte Tage, Schlüssel aus dateKey(). */
  overrides: Record<string, Owner>;
}

export function ownerOn(plan: Plan, year: number, month: number, day: number): Owner {
  const o = plan.overrides[dateKey(year, month, day)];
  return o ?? plan.pattern[cyclePos(dayNumber(year, month, day))];
}

export interface Nights {
  me: number;
  other: number;
}

export function countMonth(plan: Plan, year: number, month: number): Nights {
  const n = daysInMonth(year, month);
  let me = 0;
  for (let d = 1; d <= n; d++) if (ownerOn(plan, year, month, d) === M) me++;
  return { me, other: n - me };
}

/** Zwölf Monate ab dem angegebenen Monat. */
export function countYearFrom(plan: Plan, year: number, month: number): Nights {
  let me = 0;
  let other = 0;
  for (let i = 0; i < 12; i++) {
    const y = year + Math.floor((month + i) / 12);
    const m = (month + i) % 12;
    const c = countMonth(plan, y, m);
    me += c.me;
    other += c.other;
  }
  return { me, other };
}

export interface Shares {
  me: number;
  other: number;
}

/** Ganze Prozent, die zusammen immer 100 ergeben. */
export function shares(n: Nights): Shares {
  const total = n.me + n.other;
  if (total === 0) return { me: 0, other: 0 };
  const me = Math.round((n.me / total) * 100);
  return { me, other: 100 - me };
}

export type ModelId = "residenz" | "asymmetrisch" | "paritaetisch";

export interface Model {
  id: ModelId;
  name: string;
  /** Name im Dativ, für „entspricht etwa einem …“. */
  nameDative: string;
  rule: string;
}

export const MODELS: Record<ModelId, Model> = {
  residenz: {
    id: "residenz",
    name: "Residenzmodell",
    nameDative: "Residenzmodell",
    rule: "Ein Elternteil hat weniger als 30 % der Nächte.",
  },
  asymmetrisch: {
    id: "asymmetrisch",
    name: "asymmetrisches Wechselmodell",
    nameDative: "asymmetrischen Wechselmodell",
    rule: "Der kleinere Anteil liegt zwischen 30 und knapp 50 %.",
  },
  paritaetisch: {
    id: "paritaetisch",
    name: "paritätisches Wechselmodell",
    nameDative: "paritätischen Wechselmodell",
    rule: "Beide Eltern haben etwa die Hälfte der Nächte.",
  },
};

/**
 * Einordnung nach dem kleineren der beiden Anteile, in den ganzen Prozent, die die Seite zeigt.
 * So passt die Schwelle immer zur sichtbaren Zahl.
 */
export function classify(n: Nights): Model {
  const total = n.me + n.other;
  if (total === 0) return MODELS.residenz;
  const p = shares(n);
  const smaller = Math.min(p.me, p.other);
  if (smaller < 30) return MODELS.residenz;
  if (smaller < 47.5) return MODELS.asymmetrisch;
  return MODELS.paritaetisch;
}

export const YEAR_NIGHTS = 365;

/** Jahresanteil für die Einordnung: ganze Prozent bei dir und „104 von 365 Nächten“. */
export function yearShare(n: Nights): { pct: number; count: string } {
  return { pct: shares(n).me, count: n.me + " von " + (n.me + n.other) + " Nächten" };
}

export type ParseResult = { ok: true; value: number } | { ok: false; error: string };

export function parseNights(input: string): ParseResult {
  const s = input.trim();
  if (s === "") return { ok: false, error: "Bitte gib eine Zahl von 0 bis 365 ein." };
  if (!/^\d+$/.test(s)) return { ok: false, error: "Bitte nur ganze Nächte eingeben, ohne Komma: 0 bis 365." };
  const value = Number(s);
  if (value > YEAR_NIGHTS) return { ok: false, error: "Ein Jahr hat 365 Nächte. Bitte gib höchstens 365 ein." };
  return { ok: true, value };
}

export function directNights(value: number): Nights {
  return { me: value, other: YEAR_NIGHTS - value };
}

export function patternFor(id: TemplateId | "weekend", extra: Weekday | null = null): Owner[] {
  return id === "weekend" ? weekendPattern(extra) : [...TEMPLATES[id]];
}

/** Tauscht im 14-Tage-Muster die Nacht, auf die dieser Tag fällt. */
export function swapInPattern(pattern: Owner[], year: number, month: number, day: number): Owner[] {
  const p = [...pattern];
  const i = cyclePos(dayNumber(year, month, day));
  p[i] = swap(p[i]);
  return p;
}

/** Tauscht die Nacht nur an diesem einen Tag. */
export function swapDay(plan: Plan, year: number, month: number, day: number): Plan {
  const key = dateKey(year, month, day);
  const next = swap(ownerOn(plan, year, month, day));
  const overrides = { ...plan.overrides };
  if (next === plan.pattern[cyclePos(dayNumber(year, month, day))]) delete overrides[key];
  else overrides[key] = next;
  return { pattern: plan.pattern, overrides };
}

export function shiftMonth(year: number, month: number, delta: number): { year: number; month: number } {
  const t = year * 12 + month + delta;
  return { year: Math.floor(t / 12), month: ((t % 12) + 12) % 12 };
}

export interface Cell {
  day: number;
  key: string;
  owner: Owner;
  label: string;
}

export function monthCells(plan: Plan, year: number, month: number): { lead: number; cells: Cell[] } {
  const lead = weekdayOf(year, month, 1);
  const cells: Cell[] = [];
  for (let d = 1; d <= daysInMonth(year, month); d++) {
    const owner = ownerOn(plan, year, month, d);
    cells.push({
      day: d,
      key: dateKey(year, month, d),
      owner,
      label: d + ". " + MONTHS_DE[month] + ": Nacht " + (owner === M ? "bei dir" : "beim anderen Elternteil"),
    });
  }
  return { lead, cells };
}
