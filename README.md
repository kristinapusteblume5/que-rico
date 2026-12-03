# ¡Qué rico!

Krissis persönliche Spanisch-Lernapp – ein Magazin mit Sprachcoach und Journal, keine Duolingo-Kopie.

**Stand: Schritt 5 – natürliche Stimme und Sprachaufnahmen mit Auswertung.** Lernstand auf dem Gerät, Zugang per Passwort.

## Was schon funktioniert

- **Heute:** Tageslektion (kurz oder komplett), Fokus aus dem Fehlerprofil, Wochenüberblick
- **Lesen:** Magazin, Artikel mit antippbaren Wörtern (Wortfenster), Vorlesen mit Mitlese-Markierung und drei Tempi (vorläufig mit der Stimme des Geräts), Fragen zum Text
- **Vokabeln:** Sammlung mit Suche und Filtern, Verbkarten mit aufklappbaren Zeitformen, Wiederholung mit fünf Übungsarten und echter Spaced-Repetition-Logik (`src/lib/srs.ts`)
- **Grammatik:** Lernpfad in drei Phasen, Beispiellektion „Ser und Estar“
- **Sprechen & Schreiben:** echte Sprachaufnahme im Browser, Schreibfeld, Beispiel-Feedback im späteren Format
- **Fortschritt:** Fehlerprofil, einstellbare Wiederholungsabstände

## KI einrichten

In Vercel unter **Settings → Environment Variables** eintragen (siehe `.env.example`):
`GEMINI_API_KEY` (kostenlos) oder `ANTHROPIC_API_KEY`, `APP_PASSWORD`, `APP_SECRET`, `OPENAI_API_KEY`, optional `AI_MODEL`, `TTS_MODEL`, `STT_MODEL`, `TTS_VOICE`. Danach neu deployen.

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
src/lib/          Lernlogik (srs, progress, learning, article), Speicher (store), Sprachausgabe, Beispieldaten
```

## Nächste Schritte

3. ✓ Lernstand auf dem Gerät (gelesene Texte, Wiederholungen, Pakete, Einstellungen, Sicherung)
   Supabase (Cloud-Sicherung, Login nur für Krissi) folgt zusammen mit der KI
4. ✓ KI: Korrektur (Schreiben, Fragen, Grammatik), neue Texte, echtes Fehlerprofil
5. ✓ Kostenlos: Spracherkennung des Browsers und Gerätestimme. Optional: natürliche Stimme (TTS, zwischengespeichert) und Transkription (STT) mit Feedback
