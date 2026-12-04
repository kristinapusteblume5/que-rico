// Grammatiklektionen Phase 1 – geprüfte, feste Inhalte (nicht KI-generiert).
// Aufbau je Lektion: kurze Erklärung, 1–2 Wendekarten (vorne: wann? · hinten: Formen),
// Beispiele mit Übersetzung, Sätze aus den Lesetexten, freie Aufgabe, Ausblick.

export interface LessonCard {
  front: string; // Titel vorne
  items: string[]; // Stichpunkte vorne
  back: string; // Titel hinten
  rows: [string, string][]; // Tabelle hinten
  note?: string; // Fußzeile hinten
  tone: "blue" | "lime";
}

export interface GrammarLesson {
  id: string;
  title: string;
  explanation: string[]; // **fett**, *kursiv*
  cards: LessonCard[];
  examples: { es: string; de: string; tag: string }[];
  fromText: { es: string; why: string; slug: string }[];
  task: string;
  later: string;
}

export const lessons: GrammarLesson[] = [
  {
    id: "presente",
    title: "Presente",
    explanation: [
      "Das Presente beschreibt, was du **jetzt** oder **regelmäßig** machst – und oft auch feste Pläne: *Mañana trabajo.*",
      "Die Endung zeigt die Person, deshalb lässt man *yo, tú …* meist weg. Viele häufige Verben ändern ihren Stamm (*empezar → empiezo*, *poder → puedo*, *pedir → pido*), aber nie bei *nosotros* und *vosotros*.",
    ],
    cards: [
      {
        front: "Regelmäßig",
        items: ["-ar: hablar", "-er: comer", "-ir: vivir", "Endung = Person"],
        back: "hablar · comer",
        rows: [
          ["yo", "hablo · como"],
          ["tú", "hablas · comes"],
          ["él/ella", "habla · come"],
          ["nosotros", "hablamos · comemos"],
          ["vosotros", "habláis · coméis"],
          ["ellos", "hablan · comen"],
        ],
        note: "-ir wie -er, außer: vivimos, vivís",
        tone: "blue",
      },
      {
        front: "Unregelmäßig bei yo",
        items: ["ser, ir, tener", "hacer, salir, poner", "conocer, saber", "Rest oft regelmäßig"],
        back: "yo …",
        rows: [
          ["ser / ir", "soy / voy"],
          ["tener", "tengo"],
          ["hacer", "hago"],
          ["salir / poner", "salgo / pongo"],
          ["conocer", "conozco"],
          ["saber", "sé"],
        ],
        note: "Stammwechsel: e→ie (quiero), o→ue (puedo), e→i (pido)",
        tone: "lime",
      },
    ],
    examples: [
      { es: "Trabajo desde casa los lunes.", de: "Montags arbeite ich von zu Hause.", tag: "regelmäßig" },
      { es: "¿Vives cerca del centro?", de: "Wohnst du in der Nähe des Zentrums?", tag: "-ir" },
      { es: "Siempre pido un café con leche.", de: "Ich bestelle immer einen Milchkaffee.", tag: "e → i" },
      { es: "Los domingos salgo a caminar.", de: "Sonntags gehe ich spazieren.", tag: "yo salgo" },
    ],
    fromText: [
      { es: "Los jueves, Lucía empieza el día en el café de la esquina", why: "empezar: e → ie, Gewohnheit", slug: "una-manana-en-el-cafe" },
      { es: "Pide un café con leche y se sienta junto a la ventana", why: "pedir: e → i · sentarse: e → ie", slug: "una-manana-en-el-cafe" },
    ],
    task: "Beschreibe einen ganz normalen Tag in 3–4 Sätzen: Wann stehst du auf, was machst du, was isst du gern?",
    later: "Stufe 2: alle Stammwechsel-Gruppen im Überblick (e → ie, o → ue, e → i, u → ue bei jugar).",
  },
  {
    id: "ser-estar",
    title: "Ser und Estar",
    explanation: [
      "Beide Verben bedeuten „sein“. Die Faustregel: **ser** beschreibt, *was* oder *wie* etwas grundsätzlich ist – Identität, Herkunft, Beruf, Charakter, Beziehung. **Estar** beschreibt, *wie* oder *wo* etwas gerade ist – Zustand, Gefühl, Ort.",
      "Ein Ort wird fast immer mit estar angegeben – auch wenn er sich nie bewegt: *El café está en la esquina.*",
    ],
    cards: [
      {
        front: "ser",
        items: ["Identität", "Herkunft", "Beruf", "Charakter", "Beziehung"],
        back: "ser · Presente",
        rows: [
          ["yo", "soy"],
          ["tú", "eres"],
          ["él/ella", "es"],
          ["nosotros", "somos"],
          ["vosotros", "sois"],
          ["ellos", "son"],
        ],
        note: "Vergangenheit: fui · era",
        tone: "blue",
      },
      {
        front: "estar",
        items: ["Zustand", "Gefühl", "Ort – auch bei Dingen, die sich nie bewegen"],
        back: "estar · Presente",
        rows: [
          ["yo", "estoy"],
          ["tú", "estás"],
          ["él/ella", "está"],
          ["nosotros", "estamos"],
          ["vosotros", "estáis"],
          ["ellos", "están"],
        ],
        note: "Vergangenheit: estuve · estaba",
        tone: "lime",
      },
    ],
    examples: [
      { es: "Carmen es mi mejor amiga.", de: "Carmen ist meine beste Freundin.", tag: "Beziehung" },
      { es: "Lucía es de Santiago.", de: "Lucía kommt aus Santiago.", tag: "Herkunft" },
      { es: "Hoy estoy un poco cansada.", de: "Heute bin ich ein bisschen müde.", tag: "Gefühl" },
      { es: "La librería está junto al café.", de: "Die Buchhandlung ist neben dem Café.", tag: "Ort" },
    ],
    fromText: [
      { es: "Carmen es su mejor amiga desde la universidad", why: "ser – Beziehung", slug: "una-manana-en-el-cafe" },
      { es: "El parque está tranquilo", why: "estar – Zustand in diesem Moment", slug: "una-manana-en-el-cafe" },
    ],
    task: "Beschreibe einen Ort, den du magst: Wo ist er, wie ist er normalerweise – und wie war er an einem bestimmten Tag?",
    later: "Stufe 3: Adjektive, die mit ser und estar ihre Bedeutung ändern – ser listo (klug) / estar listo (fertig), ser aburrido (langweilig sein) / estar aburrido (sich langweilen).",
  },
  {
    id: "tener-hay",
    title: "Tener und Hay",
    explanation: [
      "**Tener** heißt „haben“ – für Besitz, aber auch für Alter und viele Gefühle, wo wir im Deutschen „sein“ sagen: *tengo frío* (mir ist kalt), *tengo hambre*, *tengo 32 años*. **Tener que** + Infinitiv heißt „müssen“.",
      "**Hay** heißt „es gibt“ und bleibt immer gleich – auch im Plural. Hay steht bei Unbestimmtem (*un, una, muchos*, Zahlen). Für etwas Bestimmtes nimmt man estar: *Hay un café en la esquina.* – *El café está en la esquina.*",
    ],
    cards: [
      {
        front: "tener",
        items: ["Besitz", "Alter", "Gefühle: hambre, frío, miedo, ganas", "tener que = müssen"],
        back: "tener · Presente",
        rows: [
          ["yo", "tengo"],
          ["tú", "tienes"],
          ["él/ella", "tiene"],
          ["nosotros", "tenemos"],
          ["vosotros", "tenéis"],
          ["ellos", "tienen"],
        ],
        note: "Vergangenheit: tuve · tenía",
        tone: "blue",
      },
      {
        front: "hay",
        items: ["es gibt", "immer gleich, auch Plural", "bei un/una, Zahlen, mucho", "hay que = man muss"],
        back: "hay in anderen Zeiten",
        rows: [
          ["Presente", "hay"],
          ["Indefinido", "hubo"],
          ["Imperfecto", "había"],
          ["Futuro", "habrá"],
          ["man muss", "hay que + Infinitiv"],
        ],
        note: "Nie: „hay el café“ → el café está",
        tone: "lime",
      },
    ],
    examples: [
      { es: "Tengo treinta y dos años.", de: "Ich bin zweiunddreißig Jahre alt.", tag: "Alter" },
      { es: "Mañana tengo que trabajar temprano.", de: "Morgen muss ich früh arbeiten.", tag: "tener que" },
      { es: "Cerca de mi casa hay un mercado muy bonito.", de: "In der Nähe meiner Wohnung gibt es einen sehr schönen Markt.", tag: "hay" },
      { es: "Hay que reservar mesa los viernes.", de: "Freitags muss man einen Tisch reservieren.", tag: "hay que" },
    ],
    fromText: [
      { es: "Tenía veinticuatro años cuando hice mi primer viaje sola", why: "Alter mit tener (hier im Imperfecto)", slug: "mi-primer-viaje-sola" },
      { es: "Hay días en los que camino rápido", why: "hay = es gibt", slug: "caminar-sin-prisa" },
    ],
    task: "Beschreibe deine Wohnung oder dein Viertel: Was gibt es dort, was hast du – und was musst du diese Woche noch erledigen?",
    later: "Phase 2: haber als Hilfsverb im Pretérito perfecto (he comido, has visto).",
  },
  {
    id: "reflexivos",
    title: "Reflexive Verben",
    explanation: [
      "Reflexive Verben haben ein Pronomen bei sich: **me, te, se, nos, os, se**. Oft entspricht das dem deutschen „sich“ (*sentarse* – sich setzen), aber nicht immer: *levantarse* heißt einfach „aufstehen“.",
      "Das Pronomen steht **vor** dem konjugierten Verb (*me levanto*) oder **hängt** am Infinitiv: *Voy a levantarme.* Manche Verben ändern mit „se“ ihre Bedeutung: *ir* (gehen) – *irse* (weggehen).",
    ],
    cards: [
      {
        front: "levantarse",
        items: ["levantarse – aufstehen", "ducharse – duschen", "sentarse – sich setzen", "acostarse – ins Bett gehen", "quedarse – bleiben"],
        back: "levantarse · Presente",
        rows: [
          ["yo", "me levanto"],
          ["tú", "te levantas"],
          ["él/ella", "se levanta"],
          ["nosotros", "nos levantamos"],
          ["vosotros", "os levantáis"],
          ["ellos", "se levantan"],
        ],
        tone: "blue",
      },
      {
        front: "Neue Bedeutung mit se",
        items: ["ir → irse", "dormir → dormirse", "llamar → llamarse", "quedar → quedarse"],
        back: "mit se",
        rows: [
          ["irse", "weggehen"],
          ["dormirse", "einschlafen"],
          ["llamarse", "heißen"],
          ["quedarse", "bleiben"],
          ["ponerse", "anziehen; werden"],
        ],
        note: "ohne se: gehen · schlafen · anrufen · sich verabreden · stellen",
        tone: "lime",
      },
    ],
    examples: [
      { es: "Me levanto a las siete.", de: "Ich stehe um sieben auf.", tag: "Alltag" },
      { es: "¿A qué hora te acuestas?", de: "Wann gehst du ins Bett?", tag: "o → ue" },
      { es: "Ya me voy, ¡nos vemos!", de: "Ich gehe jetzt, bis bald!", tag: "irse" },
      { es: "Hoy me quedo en casa.", de: "Heute bleibe ich zu Hause.", tag: "quedarse" },
    ],
    fromText: [
      { es: "se sienta junto a la ventana", why: "sentarse – sie setzt sich", slug: "una-manana-en-el-cafe" },
      { es: "ahora solo se escriben de vez en cuando", why: "se = einander (gegenseitig)", slug: "una-manana-en-el-cafe" },
    ],
    task: "Erzähl deinen Morgen: Wann wachst du auf, stehst du auf, duschst du, ziehst du dich an? (despertarse, levantarse, ducharse, vestirse)",
    later: "Stufe 2: gegenseitige Handlungen (nos escribimos) und „se“ für Unpersönliches (aquí se habla español).",
  },
  {
    id: "ir-a",
    title: "Ir a + Infinitiv",
    explanation: [
      "Mit **ir a + Infinitiv** sprichst du über Pläne und das, was gleich passiert – genau wie „ich werde“ oder „ich habe vor“. Im gesprochenen Spanisch, besonders in Lateinamerika, ist das die häufigste Zukunftsform.",
      "Nur *ir* wird konjugiert, das zweite Verb bleibt im Infinitiv: *Voy a cocinar.* Pronomen können davor oder angehängt stehen: *Lo voy a llamar* = *Voy a llamarlo.*",
    ],
    cards: [
      {
        front: "ir a + Infinitiv",
        items: ["Pläne", "Absichten", "Was gleich passiert", "Vorhersagen: va a llover"],
        back: "ir · Presente",
        rows: [
          ["yo", "voy a …"],
          ["tú", "vas a …"],
          ["él/ella", "va a …"],
          ["nosotros", "vamos a …"],
          ["vosotros", "vais a …"],
          ["ellos", "van a …"],
        ],
        note: "Vamos a … kann auch „Lass uns …“ heißen",
        tone: "blue",
      },
      {
        front: "Signalwörter",
        items: ["mañana", "esta noche", "el fin de semana", "pronto"],
        back: "Zeitangaben",
        rows: [
          ["mañana", "morgen"],
          ["esta noche", "heute Abend"],
          ["el fin de semana", "am Wochenende"],
          ["la próxima semana", "nächste Woche"],
          ["el año que viene", "nächstes Jahr"],
          ["pronto", "bald"],
        ],
        tone: "lime",
      },
    ],
    examples: [
      { es: "Mañana voy a visitar a mi amiga.", de: "Morgen werde ich meine Freundin besuchen.", tag: "Plan" },
      { es: "¿Qué vas a hacer el fin de semana?", de: "Was hast du am Wochenende vor?", tag: "Frage" },
      { es: "Va a llover, lleva paraguas.", de: "Es wird regnen, nimm einen Schirm mit.", tag: "Vorhersage" },
      { es: "¡Vamos a cocinar juntas!", de: "Lass uns zusammen kochen!", tag: "Vorschlag" },
    ],
    fromText: [
      { es: "Entonces hacemos las dos cosas", why: "Auch das Presente kann einen nahen Plan ausdrücken", slug: "un-domingo-en-el-mercado" },
    ],
    task: "Was hast du dieses Wochenende vor? Schreib 3 Sätze mit ir a + Infinitiv.",
    later: "Phase 2: Futuro simple (iré, haré) – eher für Vermutungen und formelle Texte.",
  },
  {
    id: "preguntas",
    title: "Fragen und Verneinung",
    explanation: [
      "Spanische Fragen beginnen mit **¿** und enden mit **?**. Fragewörter tragen immer einen Akzent: *qué, quién, dónde, cuándo, cómo, cuánto, por qué*. Ohne Akzent sind es andere Wörter: *porque* = weil.",
      "Verneint wird mit **no** vor dem Verb. Anders als im Deutschen ist die **doppelte Verneinung richtig**: *No veo nada.* (Ich sehe nichts.) Steht *nunca, nadie, nada* vorne, fällt das *no* weg: *Nunca como carne.*",
    ],
    cards: [
      {
        front: "Fragewörter",
        items: ["immer mit Akzent", "¿ am Anfang", "porque = weil", "¿por qué? = warum"],
        back: "Fragewörter",
        rows: [
          ["¿qué?", "was"],
          ["¿quién?", "wer"],
          ["¿dónde? / ¿adónde?", "wo / wohin"],
          ["¿cuándo?", "wann"],
          ["¿cómo?", "wie"],
          ["¿cuánto/a?", "wie viel"],
          ["¿por qué?", "warum"],
        ],
        tone: "blue",
      },
      {
        front: "Verneinung",
        items: ["no + Verb", "doppelte Verneinung ist richtig", "nunca/nadie vorne → ohne no"],
        back: "Verneinungswörter",
        rows: [
          ["nada", "nichts"],
          ["nadie", "niemand"],
          ["nunca", "nie"],
          ["tampoco", "auch nicht"],
          ["ningún / ninguna", "kein(e)"],
        ],
        note: "No conozco a nadie. = Ich kenne niemanden.",
        tone: "lime",
      },
    ],
    examples: [
      { es: "¿Por qué estudias español? – Porque me encanta.", de: "Warum lernst du Spanisch? – Weil ich es liebe.", tag: "por qué / porque" },
      { es: "¿Cuántas personas vienen a la cena?", de: "Wie viele Leute kommen zum Abendessen?", tag: "cuántas" },
      { es: "No conozco a nadie aquí.", de: "Ich kenne hier niemanden.", tag: "doppelt" },
      { es: "—No me gusta el picante. —A mí tampoco.", de: "„Ich mag keine Schärfe.“ – „Ich auch nicht.“", tag: "tampoco" },
    ],
    fromText: [
      { es: "porque al final no compraron nada", why: "doppelte Verneinung: no … nada", slug: "un-domingo-en-el-mercado" },
      { es: "«¿Cuándo nos vemos?»", why: "Fragewort mit Akzent, ¿ … ?", slug: "una-manana-en-el-cafe" },
    ],
    task: "Stell einer neuen Bekannten vier Fragen mit verschiedenen Fragewörtern – und beantworte eine davon verneint.",
    later: "Stufe 2: indirekte Fragen – No sé dónde está. / Me pregunto por qué …",
  },
  {
    id: "gustar",
    title: "Gustar & Co.",
    explanation: [
      "Bei **gustar** ist die Sache das Subjekt, die Person steht davor als Pronomen: *Me gusta el café* heißt wörtlich „Mir gefällt der Kaffee“. Deshalb: **gusta** bei Singular und Verben, **gustan** bei Plural.",
      "Die Pronomen sind **me, te, le, nos, os, les**. Zur Betonung oder Klarheit kommt *a mí, a ti, a Lucía …* davor. Genauso funktionieren *encantar, interesar, doler, molestar* und *faltar*.",
    ],
    cards: [
      {
        front: "Wem gefällt's?",
        items: ["a mí → me", "a ti → te", "a él/ella → le", "a nosotros → nos", "a ellos → les"],
        back: "gusta oder gustan?",
        rows: [
          ["me gusta", "el café / leer"],
          ["me gustan", "las flores"],
          ["te gusta", "¿bailar?"],
          ["le gusta", "a Lucía, el parque"],
          ["nos gustan", "los mercados"],
          ["les gusta", "viajar"],
        ],
        tone: "blue",
      },
      {
        front: "Funktionieren wie gustar",
        items: ["encantar", "interesar", "doler", "molestar", "faltar"],
        back: "Bedeutung",
        rows: [
          ["encantar", "sehr gefallen, lieben"],
          ["interesar", "interessieren"],
          ["doler (o → ue)", "wehtun"],
          ["molestar", "stören"],
          ["faltar", "fehlen"],
        ],
        note: "Lust auf: LatAm se me antoja · Spanien me apetece",
        tone: "lime",
      },
    ],
    examples: [
      { es: "Me gusta caminar por la mañana.", de: "Ich gehe gern morgens spazieren.", tag: "Verb → gusta" },
      { es: "Me gustan mucho los mercados.", de: "Ich mag Märkte sehr.", tag: "Plural" },
      { es: "¿Te interesa el arte?", de: "Interessierst du dich für Kunst?", tag: "interesar" },
      { es: "Me duele un poco la cabeza.", de: "Mir tut der Kopf ein bisschen weh.", tag: "doler" },
    ],
    fromText: [{ es: "Le gusta mirar a la gente que pasa", why: "le = ihr (Lucía); gusta, weil ein Verb folgt", slug: "una-manana-en-el-cafe" }],
    task: "Was magst du an deiner Stadt, was stört dich? Schreib 3–4 Sätze mit gustar, encantar oder molestar.",
    later: "Stufe 2: me cae bien / mal – jemanden sympathisch finden.",
  },
  {
    id: "modales",
    title: "Modalverben",
    explanation: [
      "Nach Modalverben folgt der **Infinitiv**: *Quiero aprender.* **Poder** (können, dürfen) und **querer** (wollen) haben einen Stammwechsel – außer bei *nosotros* und *vosotros*.",
      "„Können“ hat zwei Seiten: **poder** = es ist möglich oder erlaubt, **saber** = ich habe es gelernt (*Sé nadar* – ich kann schwimmen). „Müssen“ heißt meist **tener que**, unpersönlich **hay que**; **deber** ist „sollen“.",
    ],
    cards: [
      {
        front: "poder & querer",
        items: ["poder: o → ue", "querer: e → ie", "+ Infinitiv"],
        back: "poder · querer",
        rows: [
          ["yo", "puedo · quiero"],
          ["tú", "puedes · quieres"],
          ["él/ella", "puede · quiere"],
          ["nosotros", "podemos · queremos"],
          ["vosotros", "podéis · queréis"],
          ["ellos", "pueden · quieren"],
        ],
        tone: "blue",
      },
      {
        front: "Müssen, sollen, können",
        items: ["tener que", "deber", "hay que", "saber + Infinitiv"],
        back: "Was passt?",
        rows: [
          ["tener que", "müssen (ich persönlich)"],
          ["hay que", "man muss"],
          ["deber", "sollen"],
          ["necesitar", "brauchen"],
          ["poder", "können (möglich/erlaubt)"],
          ["saber", "können (gelernt)"],
        ],
        tone: "lime",
      },
    ],
    examples: [
      { es: "¿Puedes ayudarme con la cena?", de: "Kannst du mir beim Abendessen helfen?", tag: "poder" },
      { es: "Quiero aprender a cocinar tamales.", de: "Ich will lernen, Tamales zu kochen.", tag: "querer" },
      { es: "Debes descansar más.", de: "Du solltest dich mehr ausruhen.", tag: "deber" },
      { es: "Todavía no sé nadar muy bien.", de: "Ich kann noch nicht so gut schwimmen.", tag: "saber" },
    ],
    fromText: [{ es: "¿qué puedo notar ahora mismo?", why: "poder + Infinitiv", slug: "caminar-sin-prisa" }],
    task: "Was möchtest du dieses Jahr lernen, was musst du dafür tun, und was kannst du schon? Je ein Satz.",
    later: "Phase 2: höfliche Bitten mit Condicional – ¿Podría …? / Me gustaría …",
  },
  {
    id: "preposiciones",
    title: "Grundlegende Präpositionen",
    explanation: [
      "**a** zeigt eine Richtung (wohin?) und steht vor Uhrzeiten und vor Personen als Objekt: *Veo a Carmen.* **en** zeigt, wo etwas ist, und steht bei Verkehrsmitteln: *en tren.*",
      "**de** = von, aus, Besitz, Material. **con** = mit. **desde** = seit oder von … aus. Aus *a + el* wird **al**, aus *de + el* wird **del**. Typischer Fehler: *voy en el parque* – richtig ist *voy al parque*.",
    ],
    cards: [
      {
        front: "a oder en?",
        items: ["a = wohin, um (Uhrzeit)", "a vor Personen", "en = wo", "en = mit (Verkehrsmittel)"],
        back: "Beispiele",
        rows: [
          ["Voy a casa.", "wohin → a"],
          ["Estoy en casa.", "wo → en"],
          ["a las ocho", "um acht"],
          ["Veo a Carmen.", "a vor Personen"],
          ["en tren", "mit dem Zug"],
          ["en diciembre", "im Dezember"],
        ],
        tone: "blue",
      },
      {
        front: "de, con, desde",
        items: ["de = von, aus, Besitz", "con = mit", "desde = seit", "al / del"],
        back: "Beispiele",
        rows: [
          ["Soy de Alemania.", "Herkunft"],
          ["una taza de café", "Inhalt"],
          ["el libro de Carmen", "Besitz"],
          ["con leche", "mit"],
          ["desde marzo", "seit März"],
          ["al / del", "a + el / de + el"],
        ],
        tone: "lime",
      },
    ],
    examples: [
      { es: "Los domingos voy al mercado.", de: "Sonntags gehe ich auf den Markt.", tag: "al" },
      { es: "Estamos en el parque.", de: "Wir sind im Park.", tag: "en" },
      { es: "Llego a las ocho, más o menos.", de: "Ich komme ungefähr um acht an.", tag: "Uhrzeit" },
      { es: "Vivo aquí desde marzo.", de: "Ich wohne seit März hier.", tag: "desde" },
    ],
    fromText: [
      { es: "Lucía empieza el día en el café de la esquina", why: "en = Ort · de = Zugehörigkeit", slug: "una-manana-en-el-cafe" },
      { es: "perdí el autobús a Monte Albán", why: "a = Ziel", slug: "mi-primer-viaje-sola" },
    ],
    task: "Beschreibe deinen Weg in die Stadt: wohin, womit, mit wem – und seit wann machst du das so?",
    later: "Phase 2: por und para – Grund, Ziel und Weg.",
  },
  {
    id: "indefinido",
    title: "Pretérito indefinido",
    explanation: [
      "Mit dem Indefinido erzählst du **abgeschlossene Ereignisse**: was einmal oder zu einem bestimmten Zeitpunkt passiert ist. Typische Signalwörter: *ayer, anoche, el año pasado, una vez, de repente.*",
      "Achte auf die Akzente: *hablé, habló* – ohne Akzent wäre *hablo* „ich spreche“. Die wichtigsten unregelmäßigen Formen lernst du am besten einzeln: *fui, tuve, estuve, hice, pude, dije, vine.*",
    ],
    cards: [
      {
        front: "Regelmäßig",
        items: ["-ar: hablar", "-er/-ir: comer, vivir", "Akzent auf é und ó!"],
        back: "hablar · comer",
        rows: [
          ["yo", "hablé · comí"],
          ["tú", "hablaste · comiste"],
          ["él/ella", "habló · comió"],
          ["nosotros", "hablamos · comimos"],
          ["vosotros", "hablasteis · comisteis"],
          ["ellos", "hablaron · comieron"],
        ],
        tone: "blue",
      },
      {
        front: "Unregelmäßig",
        items: ["ser / ir → fui", "tener → tuve", "hacer → hice", "Signalwörter: ayer, anoche, de repente"],
        back: "yo · él/ella",
        rows: [
          ["ser / ir", "fui · fue"],
          ["tener", "tuve · tuvo"],
          ["estar", "estuve · estuvo"],
          ["hacer", "hice · hizo"],
          ["poder", "pude · pudo"],
          ["decir / venir", "dije / vine"],
        ],
        note: "ser und ir sind im Indefinido gleich",
        tone: "lime",
      },
    ],
    examples: [
      { es: "Ayer cociné para mis amigas.", de: "Gestern habe ich für meine Freundinnen gekocht.", tag: "-ar" },
      { es: "El verano pasado fuimos a la playa.", de: "Letzten Sommer sind wir ans Meer gefahren.", tag: "ir → fuimos" },
      { es: "¿Qué hiciste el fin de semana?", de: "Was hast du am Wochenende gemacht?", tag: "hacer" },
      { es: "De repente empezó a llover.", de: "Plötzlich fing es an zu regnen.", tag: "de repente" },
    ],
    fromText: [
      { es: "Hoy trae un libro que le regaló Carmen", why: "regaló – das Schenken ist abgeschlossen", slug: "una-manana-en-el-cafe" },
      { es: "El segundo día perdí el autobús", why: "perdí – ein Ereignis an einem bestimmten Tag", slug: "mi-primer-viaje-sola" },
    ],
    task: "Erzähl, was du letztes Wochenende gemacht hast – in 4 Sätzen im Indefinido.",
    later: "Stufe 2: weitere unregelmäßige Stämme – quise, supe, puse, traje.",
  },
  {
    id: "imperfecto",
    title: "Pretérito imperfecto",
    explanation: [
      "Mit dem Imperfecto **beschreibst** du die Vergangenheit: wie etwas war, was man früher gewohnheitsmäßig tat, Alter, Uhrzeit, Wetter, Gefühle. Signalwörter: *antes, siempre, todos los días, de niña.*",
      "Die gute Nachricht: Es gibt nur **drei unregelmäßige** Verben – *ser (era), ir (iba), ver (veía)*. Alles andere ist regelmäßig.",
    ],
    cards: [
      {
        front: "Regelmäßig",
        items: ["-ar → -aba", "-er/-ir → -ía", "yo = él/ella"],
        back: "hablar · comer",
        rows: [
          ["yo", "hablaba · comía"],
          ["tú", "hablabas · comías"],
          ["él/ella", "hablaba · comía"],
          ["nosotros", "hablábamos · comíamos"],
          ["vosotros", "hablabais · comíais"],
          ["ellos", "hablaban · comían"],
        ],
        tone: "blue",
      },
      {
        front: "Wann?",
        items: ["Gewohnheiten früher", "Beschreibung, Wetter", "Alter, Uhrzeit", "Gefühle, Zustände"],
        back: "Nur drei Unregelmäßige",
        rows: [
          ["ser", "era"],
          ["ir", "iba"],
          ["ver", "veía"],
          ["hay →", "había (es gab)"],
        ],
        note: "Signalwörter: antes, siempre, de niña",
        tone: "lime",
      },
    ],
    examples: [
      { es: "De niña pasaba los veranos con mi abuela.", de: "Als Kind verbrachte ich die Sommer bei meiner Oma.", tag: "Gewohnheit" },
      { es: "Antes vivía en Hamburgo.", de: "Früher wohnte ich in Hamburg.", tag: "antes" },
      { es: "Era tarde y hacía frío.", de: "Es war spät und kalt.", tag: "Beschreibung" },
      { es: "Siempre íbamos al mercado los domingos.", de: "Sonntags gingen wir immer auf den Markt.", tag: "ir → íbamos" },
    ],
    fromText: [
      { es: "Antes hablaban todos los días", why: "Gewohnheit in der Vergangenheit", slug: "una-manana-en-el-cafe" },
      { es: "Tenía veinticuatro años", why: "Alter → Imperfecto", slug: "mi-primer-viaje-sola" },
    ],
    task: "Wie war dein Leben mit zehn Jahren? Wo hast du gewohnt, was hast du gern gemacht? (3–4 Sätze)",
    later: "Stufe 2: Imperfecto als höfliche Form – Quería un café, por favor.",
  },
  {
    id: "indef-imperf",
    title: "Indefinido oder Imperfecto?",
    explanation: [
      "Stell dir einen Film vor: Das **Imperfecto** ist das Bühnenbild – wie es war, was gerade lief, das Wetter, die Stimmung. Das **Indefinido** ist die Handlung – was dann passierte.",
      "Oft stehen beide in einem Satz: *Leía en el café* (Hintergrund) *cuando entró Carmen* (Ereignis). Faustregel: Kannst du „und dann?“ fragen, ist es Indefinido.",
    ],
    cards: [
      {
        front: "Imperfecto",
        items: ["Hintergrund", "Beschreibung", "Gewohnheit", "lief gerade"],
        back: "Beispiele",
        rows: [
          ["Hacía sol …", "Wetter"],
          ["Estaba cansada …", "Zustand"],
          ["Siempre íbamos …", "Gewohnheit"],
          ["Leía un libro …", "lief gerade"],
        ],
        tone: "blue",
      },
      {
        front: "Indefinido",
        items: ["Ereignis", "„und dann?“", "abgeschlossen", "klarer Zeitraum"],
        back: "Beispiele",
        rows: [
          ["… cuando sonó el teléfono.", "unterbricht"],
          ["Ayer fui al cine.", "abgeschlossen"],
          ["Viví tres años en México.", "klarer Zeitraum"],
          ["Luego cerró el libro.", "Handlungskette"],
        ],
        tone: "lime",
      },
    ],
    examples: [
      { es: "Leía en el café cuando entró Carmen.", de: "Ich las im Café, als Carmen hereinkam.", tag: "Hintergrund + Ereignis" },
      { es: "Hacía frío, así que nos quedamos en casa.", de: "Es war kalt, also blieben wir zu Hause.", tag: "Grund + Folge" },
      { es: "Estaba muy cansada, pero fui a la fiesta.", de: "Ich war sehr müde, ging aber zur Party.", tag: "Zustand + Handlung" },
      { es: "Viví dos años en Barcelona.", de: "Ich habe zwei Jahre in Barcelona gelebt.", tag: "klarer Zeitraum" },
    ],
    fromText: [
      {
        es: "Me senté en la parada, un poco triste, y una señora que vendía tlayudas me preguntó qué me pasaba",
        why: "senté, preguntó = Handlung · vendía, pasaba = Hintergrund",
        slug: "mi-primer-viaje-sola",
      },
      { es: "Estaba emocionada, pero también un poco nerviosa", why: "Gefühle beschreiben → Imperfecto", slug: "mi-primer-viaje-sola" },
    ],
    task: "Erzähl eine kleine Begebenheit: Wie war die Situation (Imperfecto) – und was ist dann passiert (Indefinido)?",
    later: "Stufe 3: Verben, die ihre Bedeutung ändern – conocí (lernte kennen) / conocía (kannte), supe (erfuhr) / sabía (wusste).",
  },
];

export const lessonById = (id: string) => lessons.find((l) => l.id === id);
