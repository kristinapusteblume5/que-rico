# ¡Qué rico!

Krissis persönliche Spanisch-Lernapp – ein Magazin mit Sprachcoach und Journal, keine Duolingo-Kopie.

**Stand: Schritt 2 – Design-Prototyp mit Beispieldaten.** Noch ohne Datenbank, Login und KI.

## Was schon funktioniert

- **Heute:** Tageslektion (kurz oder komplett), Fokus aus dem Fehlerprofil, Wochenüberblick
- **Lesen:** Magazin, Artikel mit antippbaren Wörtern (Wortfenster), Vorlesen mit Mitlese-Markierung und drei Tempi (vorläufig mit der Stimme des Geräts), Fragen zum Text
- **Vokabeln:** Sammlung mit Suche und Filtern, Verbkarten mit aufklappbaren Zeitformen, Wiederholung mit fünf Übungsarten und echter Spaced-Repetition-Logik (`src/lib/srs.ts`)
- **Grammatik:** Lernpfad in drei Phasen, Beispiellektion „Ser und Estar“
- **Sprechen & Schreiben:** echte Sprachaufnahme im Browser, Schreibfeld, Beispiel-Feedback im späteren Format
- **Fortschritt:** Fehlerprofil, einstellbare Wiederholungsabstände

## Entwickeln

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # Tests für Wiederholungslogik und Lesetext
npm run build
```

## Aufbau

```
src/app/          Seiten (Heute, Lesen, Vokabeln, Grammatik, Sprechen, Fortschritt)
src/components/   Designsystem: Buttons, Bottom Sheet, Navigation, Hügel-Grafik
src/features/     Ansichten je Bereich
src/lib/          Lernlogik (srs, article), Sprachausgabe, Typen, Beispieldaten
```

## Nächste Schritte

3. Supabase (Datenbank, Login nur für Krissi), Lernstand speichern
4. KI: Texte erzeugen, Korrektur, Fehlerprofil
5. Natürliche Stimme (TTS) und Transkription (STT)
