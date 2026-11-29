import { describe, expect, test } from "bun:test";
import {
  TEMPLATES, weekendPattern, weekdayOf, daysInMonth, cyclePos, dayNumber, CYCLE_START,
  countMonth, shares, classify, parseNights, directNights, swapDay,
  swapInPattern, ownerOn, shiftMonth, monthCells, patternFor, type Plan,
} from "./share";

const plan = (pattern = TEMPLATES["7-7"]): Plan => ({ pattern, overrides: {} });
const count = (p: string[], v: string) => p.filter((x) => x === v).length;

describe("Muster", () => {
  test("jede Vorlage hat 14 Tage und 7 Nächte je Elternteil", () => {
    for (const p of Object.values(TEMPLATES)) {
      expect(p.length).toBe(14);
      expect(count(p, "me")).toBe(7);
    }
  });
  test("2-2-5-5: Mo/Di immer du, Mi/Do immer der andere", () => {
    const p = TEMPLATES["2-2-5-5"];
    for (const w of [0, 7]) {
      expect([p[w], p[w + 1], p[w + 2], p[w + 3]]).toEqual(["me", "me", "other", "other"]);
    }
  });
  test("jedes 2. Wochenende: Fr und Sa, plus Wochentag", () => {
    expect(count(weekendPattern(null), "me")).toBe(2);
    const p = weekendPattern(2);
    expect(count(p, "me")).toBe(4);
    expect(p[2]).toBe("me");
    expect(p[9]).toBe("me");
    expect(p[6]).toBe("other");
  });
});

describe("Kalender", () => {
  test("Zyklus beginnt Montag, 30.11.2026", () => {
    expect(weekdayOf(2026, 10, 30)).toBe(0);
    expect(cyclePos(CYCLE_START)).toBe(0);
    expect(cyclePos(CYCLE_START - 1)).toBe(13);
    expect(cyclePos(CYCLE_START + 14)).toBe(0);
  });
  test("1. Dezember 2026 ist ein Dienstag", () => {
    expect(weekdayOf(2026, 11, 1)).toBe(1);
  });
  test("Schaltjahr", () => {
    expect(daysInMonth(2028, 1)).toBe(29);
    expect(daysInMonth(2027, 1)).toBe(28);
  });
  test("Monat blättern über den Jahreswechsel", () => {
    expect(shiftMonth(2026, 11, 1)).toEqual({ year: 2027, month: 0 });
    expect(shiftMonth(2027, 0, -1)).toEqual({ year: 2026, month: 11 });
  });
  test("Zeitumstellung verschiebt keinen Tag", () => {
    expect(dayNumber(2027, 2, 29) - dayNumber(2027, 2, 27)).toBe(2);
  });
});

describe("Zählen", () => {
  test("7/7 im Dezember 2026: 17 bei dir, 14 beim anderen", () => {
    expect(countMonth(plan(), 2026, 11)).toEqual({ me: 17, other: 14 });
  });
  test("7/7 ist in jedem Monat paritätisch", () => {
    for (let m = 0; m < 12; m++) expect(classify(countMonth(plan(), 2027, m)).id).toBe("paritaetisch");
  });
  test("jedes 2. Wochenende ohne Zusatz ist Residenzmodell", () => {
    expect(classify(countMonth(plan(weekendPattern(null)), 2026, 11)).id).toBe("residenz");
  });
  test("Wochenende plus eine Nacht pro Woche und eine alle zwei Wochen ist asymmetrisch", () => {
    const p = weekendPattern(1);
    p[2] = "me";
    expect(classify(countMonth(plan(p), 2026, 11)).id).toBe("asymmetrisch");
  });
  test("Prozent ergeben zusammen 100", () => {
    expect(shares({ me: 17, other: 14 })).toEqual({ me: 55, other: 45 });
    expect(shares({ me: 1, other: 2 })).toEqual({ me: 33, other: 67 });
    expect(shares({ me: 0, other: 0 })).toEqual({ me: 0, other: 0 });
  });
  test("Einordnung gilt aus beiden Sichten gleich", () => {
    expect(classify({ me: 100, other: 265 }).id).toBe(classify({ me: 265, other: 100 }).id);
  });
  test("Grenzen der Einordnung", () => {
    expect(classify({ me: 29, other: 71 }).id).toBe("residenz");
    expect(classify({ me: 30, other: 70 }).id).toBe("asymmetrisch");
    expect(classify({ me: 44, other: 56 }).id).toBe("asymmetrisch");
    expect(classify({ me: 45, other: 55 }).id).toBe("paritaetisch");
    expect(classify({ me: 55, other: 45 }).id).toBe("paritaetisch");
  });
  test("Einordnung folgt der gezeigten ganzen Prozentzahl", () => {
    // 108 von 365 = 29,6 %, angezeigt als 30 % → asymmetrisch, nicht Residenzmodell
    expect(shares({ me: 108, other: 257 }).me).toBe(30);
    expect(classify({ me: 108, other: 257 }).id).toBe("asymmetrisch");
    expect(classify({ me: 107, other: 258 }).id).toBe("residenz");
  });
});

describe("Tauschen", () => {
  test("getauschte Nächte ändern die Einordnung des Monats", () => {
    // Januar 2027 mit 7/7: 17 bei dir, 14 beim anderen → paritätisch
    let p = plan();
    expect(classify(countMonth(p, 2027, 0)).id).toBe("paritaetisch");
    const mine = [];
    for (let d = 1; d <= 31; d++) if (ownerOn(p, 2027, 0, d) === "me") mine.push(d);
    for (const d of mine.slice(0, 4)) p = swapDay(p, 2027, 0, d);
    expect(countMonth(p, 2027, 0)).toEqual({ me: 13, other: 18 });
    expect(classify(countMonth(p, 2027, 0)).id).toBe("asymmetrisch");
  });
  test("ein Tag tauscht nur diese Nacht", () => {
    const p = swapDay(plan(), 2026, 11, 3);
    expect(ownerOn(p, 2026, 11, 3)).toBe("other");
    expect(ownerOn(p, 2026, 11, 17)).toBe("me");
    expect(countMonth(p, 2026, 11)).toEqual({ me: 16, other: 15 });
  });
  test("zweimal tauschen stellt den Plan wieder her", () => {
    const p = swapDay(swapDay(plan(), 2026, 11, 3), 2026, 11, 3);
    expect(p.overrides).toEqual({});
  });
  test("eigener Plan tauscht alle 14 Tage", () => {
    const pat = swapInPattern(TEMPLATES["7-7"], 2026, 11, 3);
    const p = plan(pat);
    expect(ownerOn(p, 2026, 11, 3)).toBe("other");
    expect(ownerOn(p, 2026, 11, 17)).toBe("other");
    expect(ownerOn(p, 2026, 11, 10)).toBe("other");
  });
  test("Zellen mit Label", () => {
    const { lead, cells } = monthCells(plan(), 2026, 11);
    expect(lead).toBe(1);
    expect(cells.length).toBe(31);
    expect(cells[2].label).toBe("3. Dezember: Nacht bei dir");
    expect(cells[6].label).toBe("7. Dezember: Nacht beim anderen Elternteil");
  });
  test("patternFor gibt eine Kopie", () => {
    const p = patternFor("7-7");
    p[0] = "other";
    expect(TEMPLATES["7-7"][0]).toBe("me");
  });
});

describe("Nächte direkt", () => {
  test("gültige Zahlen", () => {
    expect(parseNights("0")).toEqual({ ok: true, value: 0 });
    expect(parseNights(" 365 ")).toEqual({ ok: true, value: 365 });
    expect(directNights(100)).toEqual({ me: 100, other: 265 });
  });
  test("falsche Eingaben", () => {
    for (const s of ["", "366", "-1", "12,5", "abc", "1e2"]) {
      expect(parseNights(s).ok).toBe(false);
    }
  });
});
