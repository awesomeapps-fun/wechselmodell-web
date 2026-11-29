# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (statische Seite), Paketmanager bun. Hosting auf GitHub Pages aus dem öffentlichen Repo `awesomeapps-fun/wechselmodell-web`, erreichbar unter `nightshare.awesomeapps.fun` (Custom Domain, HTTPS).

## Users

Ein Elternteil im Wechselmodell in Deutschland, Mutter oder Vater. Oft steht gerade ein Streit über Unterhalt oder Betreuungszeit an, oder ein Termin bei Jugendamt, Beratung oder Anwalt. Die Person kommt meist über Google, mit Fragen wie „wechselmodell unterhalt“ (3.600 Suchen/Monat), „unterhalt wechselmodell rechner“ (880) oder „asymmetrisches wechselmodell“ (260). Sie will wissen: Wie hoch ist mein Betreuungsanteil, und in welches Modell falle ich?

## Product Purpose

Die Seite ist der Web-Einstieg für die App **Nightshare**, die es noch nicht gibt (Fake-Door-Test). Sie bietet einen kostenlosen Betreuungsanteil-Rechner und eine Warteliste für die App.

Erfolg: Besucher rechnen ihren Anteil aus und tragen sich in die Warteliste ein. Ziel nach 4–6 Wochen: mindestens 30 Eintragungen. Die Seite testet zwei Hypothesen: H4 (Zahlungsbereitschaft ~50 €/Jahr bzw. 4 €/Monat) und H5 (ein Web-Rechner bringt Interessenten).

## Positioning

Nightshare ist das Nachweis-Konto fürs Wechselmodell. Die App hält Nächte, Übergaben und Kosten fest und macht daraus den Betreuungsanteil und ein PDF für Jugendamt, Beratung oder Anwalt. Ein Elternteil kann sie allein nutzen, ohne den anderen Elternteil.

Kein deutscher Anbieter verbindet Betreuungsanteil nach deutschen Schwellen, ein nachvollziehbares Protokoll und die Nutzung allein. Die Konkurrenz: Getrennt-Gemeinsam, CoParently, Copario, Wechselplan, Lina, Casewell.

## Operating Context

- Rhythmen, die Eltern kennen: 7/7, 2-2-5-5, 3-4-4-3, 2-2-3, jedes 2. Wochenende plus x Nächte, eigener 14-Tage-Plan.
- Zählregel: Übernachtungen. Das ist in der Unterhaltsdiskussion üblich und wird auf der Seite kurz erklärt.
- Einordnung als Richtwert: Residenzmodell (unter 30 %), asymmetrisches Wechselmodell (30–49 %), paritätisches Wechselmodell (ca. 50 %).
- Die Besucher sind oft angespannt oder müde und nutzen meist das Handy.

## Capabilities and Constraints

- Rechner Version 1: Rhythmus-Vorlage wählen, eigenen 14-Tage-Plan per Klick setzen oder Nächte pro Jahr direkt eingeben. Ausgabe: Anteil in % und Nächte pro Jahr je Elternteil, dazu die Einordnung. Ferienaufteilung erst in Version 2.
- Alles läuft im Browser. Keine Daten gehen an einen Server, außer der Anmeldung zur Warteliste.
- Keine Unterhaltsbeträge in Euro. Keine Rechtsberatung. Der Satz „Richtwert, keine Rechtsberatung.“ steht beim Ergebnis.
- Warteliste: MailerLite (Favorit) oder Brevo, mit Double-Opt-in. Felder: E-Mail (Pflicht), freiwillig „Modell“ (paritätisch / asymmetrisch / unklar) und „4 €/Monat zahlen?“ (ja / vielleicht / nein). **Offen:** Anbieter und Konto.
- Pflicht: Impressum, Datenschutzerklärung, AVV mit dem Newsletter-Anbieter, klarer Text am Formular, Abmeldelink.
- Messung: Cloudflare Web Analytics (ohne Cookies, kein Banner).
- Weitere Seiten zu Suchbegriffen sind geplant, z. B. „Asymmetrisches Wechselmodell“.

## Brand Commitments

- Name: **Nightshare** (App und Seite). Absender in Impressum und Footer ist Awesome Apps (awesomeapps.fun).
- Sprache: Deutsch. Später sind auch andere Länder möglich.
- Ton: sachlich und neutral gegenüber Müttern und Vätern. Keine „Väter-App“. „Nachvollziehbar dokumentiert“ statt „beweissicher“ oder „gerichtsfest“. Der Betreuungsanteil ist immer ein Richtwert.

## Evidence on Hand

- Recherche im privaten Repo `awesomeapps-fun/wechselmodell-app` (`docs/`): Keywords, Konkurrenz, 19 Forenthreads.
- Es gibt keine Nutzerstimmen, keine Nutzerzahlen und keine Screenshots der App. Nichts davon darf erfunden werden.

## Product Principles

1. Nützlich ohne Anmeldung: Der Rechner gibt sein Ergebnis sofort, ohne E-Mail.
2. Neutral für beide Seiten: Kein Text ergreift Partei für Mutter oder Vater.
3. Ehrlich über Grenzen: Richtwert statt Rechtsauskunft, keine Beträge, keine erfundenen Belege.
4. Ruhe statt Alarm: Die Besucher stecken oft in einem Konflikt. Die Seite beruhigt und ordnet ein.

## Accessibility & Inclusion

Das Handy steht an erster Stelle. Der Rechner muss mit Tastatur und Screenreader bedienbar sein. Das Ergebnis darf nicht nur über Farbe erkennbar sein.
