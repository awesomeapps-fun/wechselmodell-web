---
name: Wechselkonto
description: Warme Papier-Landingpage für die Wechselmodell-App – Nachtblau für „bei dir“, ruhige Karten, App-Vorschauen im App-Look.
colors:
  primary: "#1b2a5e"
  primary-hover: "#2a3d7c"
  primary-tint: "#e4e8f4"
  other: "#857f78"
  error: "#b3261e"
  paper: "#fbf6ef"
  sheet: "#fffdf9"
  ink: "#2b2420"
  ink-soft: "#5f544b"
  line: "#ebe0d3"
  tint: "#f5ede3"
  tint-strong: "#ece0d1"
  field-border: "#dccfbf"
  peach-glow: "#f7c4a0"
  app-other: "#c9c7c0"
  app-other-ink: "#46453f"
  app-ink: "#111111"
  app-tint: "#f3f2ee"
typography:
  display:
    fontFamily: "Fraunces Soft, Georgia, Times New Roman, serif"
    fontSize: "64px"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Fraunces Soft, Georgia, Times New Roman, serif"
    fontSize: "44px"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Fraunces Soft, Georgia, Times New Roman, serif"
    fontSize: "26px"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Figtree, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  label:
    fontFamily: "Figtree, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.3
  app-title:
    fontFamily: "Figtree, Helvetica Neue, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
rounded:
  day: "10px"
  field: "12px"
  inset: "14px"
  card: "24px"
  stage: "28px"
  closing: "40px"
  pill: "999px"
spacing:
  pad-mobile: "20px"
  pad-desktop: "48px"
  section-mobile: "72px"
  section-desktop: "128px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "15px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-ghost:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "15px 24px"
  chip:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "9px 14px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper}"
  input-email:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "15px 20px"
  card:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.card}"
    padding: "20px 22px"
  nav-pill:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 14px"
---

# Design System: Wechselkonto

Quelle der Wahrheit ist `src/styles/theme-warm.css` (Tokens als Custom Properties auf `:root[data-theme="warm"]`), dazu die gescopten Stile in `src/components` und `src/pages`. Alle Seiten laden das Warm-Theme.

## Overview

**Creative North Star: „Der Küchentisch am Abend“**

Warmes Papier, eine einzige ernste Farbe (Nachtblau aus dem App-Icon) und weiche, schwebende Karten. Die Seite wirkt ruhig und freundlich statt amtlich: weiche Serifen-Überschriften (Fraunces Soft), runde Grotesk (Figtree) für alles Lesbare und Bedienbare, Pillen statt Ecken. Tiefe entsteht über warmbraune, weiche Schatten und ein pfirsichfarbenes Glühen hinter den Bühnen.

Innerhalb der Seite gibt es eine zweite, abgegrenzte Welt: die App-Vorschauen (Handy, Vorschau-Karten, Protokoll, PDF) im Block `.app-ui`. Dort gilt der App-Look aus dem Promo-Video: weiß, fast schwarzer Text, Nachtblau für „bei dir“, helles Grau für den anderen Elternteil, nur Figtree.

**Key Characteristics:**
- Warmes Papier (`paper`) als Grund, Karten in `sheet`, Flächen in `tint`.
- Nachtblau als einzige Akzentfarbe: Knöpfe, aktive Auswahl, Fokus, Links, „bei dir“.
- Pillen (999px) für alles Bedienbare, 24–40px Radien für Karten und Bühnen.
- Weiche warmbraune Schatten statt Rahmen.
- App-Vorschauen strikt im `.app-ui`-Look, getrennt von der Seitenwelt.

## Colors

Warmes, gedämpftes Papier mit einem einzigen kühlen, dunklen Akzent.

### Primary
- **Nachtblau** (`primary`): Primärknöpfe, gewählte Chips und Optionen, aktive Skalenzone, Fokusring, Fließtext-Links, Fortschritt der Tour-Leiste. In App-Vorschauen zugleich „bei dir“ (`--me`).
- **Nachtblau hell** (`primary-hover`): nur Hover von Primärknöpfen.
- **Nachtblau-Hauch** (`primary-tint`): Hinweis- und Summenflächen in Vorschau-Karten (in `.app-ui` überschrieben zu #eef1ff).

### Secondary
- **Warmgrau** (`other`): der andere Elternteil auf der Seite (Punkte, Balken). In `.app-ui` heller: `app-other` mit Schrift `app-other-ink`.

### Neutral
- **Papier** (`paper`): Seitengrund.
- **Bogen** (`sheet`): Karten, Nav-Pille, Eingabefelder, Ghost-Knopf.
- **Tinte** (`ink`) / **Tinte weich** (`ink-soft`): Text / Nebentext, Leads, Legenden.
- **Linie** (`line`): Trennlinien (Footer, Protokoll, Listen).
- **Fläche** (`tint`, `tint-strong`): Chips, Kalendertage, Plaketten, Bühnen; `tint-strong` als Hover.
- **Feldrand** (`field-border`): 1px-Rand von Eingabefeldern und Selects.
- **Pfirsich-Glühen** (`peach-glow`, mit Alpha 0.4–0.62): radiale Verläufe hinter Hero-Handy, Funktions-Bühnen und Schlussblock.
- **Fehler** (`error`): ungültige Felder (Rand plus 1px-Ring).

### Named Rules
**Die Eine-Stimme-Regel.** Nachtblau ist die einzige gesättigte Farbe. Pfirsich erscheint nur als weiches Glühen, nie als Fläche mit Text oder als Knopf.

**Die Zwei-Welten-Regel.** App-Farben (`app-*`, weiß, #111) gelten nur innerhalb von `.app-ui`. Seitenelemente nutzen nie den App-Look, App-Vorschauen nie das warme Papier.

## Typography

**Display Font:** Fraunces Soft (Fraunces, SOFT=100, WONK=0 eingebacken; Fallback Georgia)
**Body Font:** Figtree (Fallback Helvetica Neue, Arial)

**Character:** Weiche, runde Serife für die Stimme der Seite, freundliche Grotesk für Inhalt und Bedienung. `font-synthesis: none`, Ziffern tabellarisch.

### Hierarchy
- **Display** (500, 38px mobil → 64px ab 1024px, 1.08): nur Hero-h1, max. 15ch. Schluss-h2 nutzt dieselbe Rolle (36 → 64px, 1.1).
- **Headline** (500, 30–32px mobil → 36–44px, 1.12): Abschnitts-h2.
- **Title** (500, 26px, 1.15): Funktionstitel (h3) der Tour; Kalenderkopf 22 → 26px.
- **Ergebniszahl** (Fraunces 500, 88px → 120px, 0.95): die große Prozentzahl im Rechner.
- **Body** (400, 17px, 1.45–1.55): Fließtext; Leads 17 → 19–20px in `ink-soft`, max. 40–60ch.
- **Label** (600–700, 13–15px): Knöpfe (700, 17px), Chips, Plaketten, Nav-Links.
- **App-Titel** (Figtree 800, 22px, -0.03em): nur in `.app-ui`.

### Named Rules
**Die Serifen-nur-für-Überschriften-Regel.** Fraunces nur für h1, h2, Funktions-h3, die Ergebniszahl und die Marke. Alles andere ist Figtree; in `.app-ui` gibt es keine Serife.

## Layout

Container max. 1280px, Seitenrand `pad` 20px mobil, 48px ab 1024px. Abschnitte mit 72px Abstand mobil, 120–128px ab 1024px. Breakpoints 640px und 1024px (ein Zusatz bei 1400px für die dritte Hero-Karte). Ab 1024px zweispaltig: Hero 6fr/5fr, Rechner 5fr/7fr (Ergebnis links, Eingabe rechts), Funktionen 6fr/5fr; die Tour hat eine 200px breite, sticky Leiste links (top 112px). Mobil alles einspaltig, Text vor Bild. Hover-Zustände werden unter `(hover: none)` zurückgenommen.

## Elevation & Depth

Weiche, geschichtete Schatten in warmem Braun (rgba(74, 48, 28, …)) ersetzen Rahmen. Vier Stufen: `sm` für Pillen und Listenkarten, `md` für Nav, offene FAQ und Formularpille, `lg` für den Rechner-Block, `float` für schwebende Vorschau-Karten. Der Primärknopf hat einen eigenen nachtblauen Schatten. Hinter Bühnen liegt ein unscharfes Pfirsich-Glühen.

### Named Rules
**Die Schatten-statt-Rahmen-Regel.** Karten, Chips und FAQ-Zeilen haben keinen Rand; Tiefe kommt aus Schatten oder Tonwert. Ränder gibt es nur an Eingabefeldern und als 1px-Trennlinie.

## Shapes

Durchgehend rund. Bedienbares (Knöpfe, Chips, Nav, Plaketten, E-Mail-Feld, Fortschrittsbalken) als Pille (999px). Karten 20–24px, Bühnen 28px, Rechner-Block 28 → 32px, Schlussblock 32 → 40px. Kalendertage 10px (14px ab 1024px), in App-Vorschauen kreisrund. Das Handy: 10–11px dunkler Rahmen (#231d1a), 48 → 54px Radius, Pillen-Aussparung oben. App-Icon mit 22.5% Radius.

## Components

### Buttons
- **Primär:** Nachtblau-Pille, Text `paper` 700 17px, eigener Schatten; Hover `primary-hover`, 180ms ease-out.
- **Ghost:** `sheet`-Pille mit `shadow-sm`, Text `ink`; Hover `shadow-md` und 1px Anheben. Kleinere Variante als „Mehr“-Link in der Tour (15px, mit Pfeil).

### Chips
- **Rechner-Chips:** `tint`-Pille, min. 44px hoch, 13.5px 600; Hover `tint-strong`; gewählt (`aria-pressed`) Nachtblau mit hellem Text.
- **Plaketten** (Vorschau-Tag, Hinweis `.fine`): ruhige Pille in `tint` oder halbtransparentem `sheet`, 13px.

### Cards / Containers
- **Karte:** `sheet`, 20–24px Radius, `shadow-sm` (Funktionsliste, FAQ-Zeilen) oder `shadow-float` (Vorschau-Karten, Protokoll), kein Rand.
- **Bühne:** `tint` mit zwei Pfirsich-Verläufen, 28px Radius, trägt eine Vorschau-Karte (max. 440px).
- **Schlussblock:** Pfirsich-Verlauf (#fbe0c8 → #f8efe4), 32–40px Radius, zentriert.

### Inputs / Fields
- **E-Mail:** Pille mit `field-border`; ab 640px teilen sich Feld und Knopf eine `sheet`-Pille mit `shadow-md`.
- **Select/Text im Rechner:** 12px Radius, `field-border`.
- **Fokus:** 3px Nachtblau-Outline, 3px Abstand. **Fehler:** Rand `error` plus 1px-Ring.

### Navigation
Schwebende Pille (`sheet` 82% Deckkraft, Blur 14px, `shadow-md`), max. 1184px. Marke in Fraunces 600, Abschnittslinks mit `tint`-Pille beim Hover, CTA als Nachtblau-Pille rechts.

### Nachtkalender (Signatur)
Monatsraster 7 Spalten. Auf der Seite (Rechner) weiche `tint`-Kacheln mit Farbstrich; in App-Vorschauen gefüllte Kreise, Nachtblau (bei dir) und Hellgrau (beim anderen). Anteilbalken als Pille: Nachtblau über Grau, helle Ticks bei Richtwerten.

## Do's and Don'ts

### Do:
- **Do** Farben nur über die Custom Properties aus `theme-warm.css` setzen.
- **Do** jedes Bedienelement als Pille mit mindestens 44px Höhe bauen.
- **Do** App-Vorschauen in `.app-ui` kapseln, damit sie den App-Look erben.
- **Do** Hover unter `(hover: none)` und Übergänge unter `prefers-reduced-motion` zurücknehmen.

### Don't:
- **Don't** eine zweite Akzentfarbe einführen; Pfirsich bleibt Glühen.
- **Don't** Karten mit Rahmen versehen; Schatten oder Tonwert reichen.
- **Don't** Fraunces für Fließtext, Knöpfe oder in App-Vorschauen verwenden.
- **Don't** Seitenüberschriften Dachzeilen (Großbuchstaben-Kicker) voranstellen.
