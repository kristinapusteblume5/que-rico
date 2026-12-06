// Beispieldaten für den Design-Prototyp (Schritt 2).
// Werden in Schritt 3 durch Supabase ersetzt.

import type {
  Article,
  FeedbackItem,
  GrammarTopic,
  MistakeCategory,
  PartOfSpeech,
  VerbForms,
  Vocab,
} from "./types";

export const user = { name: "Krissi", level: "A2–B1", spanishShare: 0.2 };

/* ------------------------------------------------------------------ */
/* Lesetexte                                                           */
/* ------------------------------------------------------------------ */

export const todayArticle: Article = {
  slug: "una-manana-en-el-cafe",
  title: "Una mañana en el café de la esquina",
  kicker: "Kleine Alltagsszene",
  intro:
    "Lucía beginnt ihren Donnerstag immer am selben Fenstertisch. Heute bringt sie ein Buch mit – und Gedanken an eine Freundin, die weit weg wohnt.",
  topics: ["Cafés", "Freundschaft", "Spaziergänge"],
  level: "A2–B1",
  minutes: 3,
  region: "latam",
  paragraphs: [
    "Los jueves, Lucía empieza el día en el café de la [[esquina|esquina]]. [[Pide|pedir]] un café con leche y se [[sienta|sentarse]] [[junto a|junto a]] la ventana, siempre en la misma mesa. Le [[gusta|gustar]] mirar a la gente que [[pasa|pasar]]: un señor con su perro, dos estudiantes que se [[ríen|reirse]], una mujer que [[lleva|llevar]] flores.",
    "Hoy trae un libro que le [[regaló|regalar]] Carmen. Carmen [[es|ser]] su mejor amiga desde la universidad, pero [[hace meses|hace]] que no se ven, porque se [[mudó|mudarse]] a Valparaíso. Mientras lee, Lucía piensa en ella. Antes hablaban todos los días; ahora solo se escriben [[de vez en cuando|de vez en cuando]]. Lucía [[siente|sentir]] un poco de [[nostalgia|nostalgia]], pero también gratitud.",
    "Después de una hora, cierra el libro, deja una [[propina|propina]] y sale a caminar. El parque [[está|estar]] tranquilo y el aire [[huele a|oler a]] lluvia. Saca el [[celular|celular]] y le escribe a Carmen: «¿Cuándo nos vemos?»",
  ],
  tokens: {
    esquina: {
      lemma: "la esquina",
      de: "die Ecke (Straßenecke)",
      pos: "Substantiv",
      context: "„el café de la esquina“ = das Café an der Ecke – ein typischer Ausdruck für das Stammcafé im Viertel.",
      example: "Nos vemos en la esquina.", exampleDe: "Wir treffen uns an der Ecke.",
    },
    pedir: {
      lemma: "pedir",
      de: "bestellen, bitten um",
      pos: "Verb",
      context: "Hier: im Café bestellen. Stammwechsel e → i: pido, pides, pide …",
      example: "¿Qué vas a pedir?", exampleDe: "Was bestellst du?",
    },
    sentarse: {
      lemma: "sentarse",
      de: "sich setzen",
      pos: "Verb",
      context: "Reflexiv: se sienta = sie setzt sich. Stammwechsel e → ie.",
      example: "Me siento aquí, ¿está bien?", exampleDe: "Ich setze mich hierhin, okay?",
    },
    "junto a": {
      lemma: "junto a",
      de: "neben, direkt an",
      pos: "Präposition",
      context: "„junto a la ventana“ = direkt am Fenster.",
      example: "La librería está junto a la farmacia.", exampleDe: "Die Buchhandlung ist neben der Apotheke.",
    },
    gustar: {
      lemma: "gustar",
      de: "gefallen, mögen",
      pos: "Verb",
      context: "„Le gusta mirar …“ = Ihr gefällt es zu schauen. Die Person steht im Dativ (le).",
      example: "Me gusta caminar por la mañana.", exampleDe: "Ich gehe gern morgens spazieren.",
    },
    pasar: {
      lemma: "pasar",
      de: "vorbeigehen; verbringen; passieren",
      pos: "Verb",
      context: "Hier: die Leute, die vorbeigehen.",
      example: "¿Qué pasó ayer?", exampleDe: "Was ist gestern passiert?",
    },
    reirse: {
      lemma: "reírse",
      de: "lachen",
      pos: "Verb",
      context: "Reflexiv: se ríen = sie lachen. Akzent auf dem í!",
      example: "Siempre nos reímos mucho juntas.", exampleDe: "Wir lachen immer viel zusammen.",
    },
    llevar: {
      lemma: "llevar",
      de: "tragen; mitnehmen; bringen",
      pos: "Verb",
      context: "Hier: Blumen (in der Hand) tragen.",
      example: "¿Llevas paraguas?", exampleDe: "Hast du einen Regenschirm dabei?",
    },
    regalar: {
      lemma: "regalar",
      de: "schenken",
      pos: "Verb",
      context: "„le regaló“ = hat ihr geschenkt (Indefinido, abgeschlossene Handlung).",
      example: "Mi hermano me regaló una planta.", exampleDe: "Mein Bruder hat mir eine Pflanze geschenkt.",
    },
    ser: {
      lemma: "ser",
      de: "sein (dauerhaft, Identität)",
      pos: "Verb",
      context: "„Carmen es su mejor amiga“ – Beziehung/Identität → ser.",
      example: "Somos amigas desde niñas.", exampleDe: "Wir sind seit unserer Kindheit befreundet.",
    },
    hace: {
      lemma: "hace + Zeit + que",
      de: "seit (Zeitraum)",
      pos: "Ausdruck",
      context: "„hace meses que no se ven“ = sie haben sich seit Monaten nicht gesehen.",
      example: "Hace dos años que vivo aquí.", exampleDe: "Ich wohne seit zwei Jahren hier.",
    },
    mudarse: {
      lemma: "mudarse",
      de: "umziehen",
      pos: "Verb",
      context: "„se mudó a Valparaíso“ = sie ist nach Valparaíso gezogen (Indefinido).",
      example: "Nos mudamos en primavera.", exampleDe: "Wir sind im Frühling umgezogen.",
      isNew: true,
    },
    "de vez en cuando": {
      lemma: "de vez en cuando",
      de: "ab und zu, hin und wieder",
      pos: "Ausdruck",
      context: "Beschreibt, wie oft sie sich heute noch schreiben.",
      example: "De vez en cuando cocino para mis amigos.", exampleDe: "Ab und zu koche ich für meine Freunde.",
      isNew: true,
    },
    sentir: {
      lemma: "sentir",
      de: "fühlen, empfinden",
      pos: "Verb",
      context: "„siente nostalgia“ = sie empfindet Wehmut. Stammwechsel e → ie.",
      example: "Siento que algo cambió.", exampleDe: "Ich habe das Gefühl, dass sich etwas verändert hat.",
    },
    nostalgia: {
      lemma: "la nostalgia",
      de: "die Wehmut, Sehnsucht",
      pos: "Substantiv",
      context: "Sehnsucht nach etwas Vergangenem oder jemandem, der fehlt.",
      example: "Esta canción me da nostalgia.", exampleDe: "Dieses Lied macht mich wehmütig.",
    },
    propina: {
      lemma: "la propina",
      de: "das Trinkgeld",
      pos: "Substantiv",
      context: "„deja una propina“ = sie lässt Trinkgeld da.",
      example: "¿Cuánto se deja de propina aquí?", exampleDe: "Wie viel Trinkgeld gibt man hier?",
      isNew: true,
    },
    estar: {
      lemma: "estar",
      de: "sein (Zustand, Ort)",
      pos: "Verb",
      context: "„El parque está tranquilo“ – ein momentaner Zustand → estar.",
      example: "Hoy estoy un poco cansada.", exampleDe: "Heute bin ich ein bisschen müde.",
    },
    "oler a": {
      lemma: "oler a",
      de: "riechen nach",
      pos: "Ausdruck",
      context: "„huele a lluvia“ = es riecht nach Regen. Unregelmäßig: huelo, hueles, huele …",
      example: "La cocina huele a canela.", exampleDe: "Die Küche riecht nach Zimt.",
      isNew: true,
    },
    celular: {
      lemma: "el celular",
      de: "das Handy",
      pos: "Substantiv",
      context: "Lateinamerikanisch. In Spanien sagt man „el móvil“.",
      example: "Te mando un mensaje al celular.", exampleDe: "Ich schicke dir eine Nachricht aufs Handy.",
      isNew: true,
      region: "latam",
      regionNote: "Spanien: el móvil",
    },
  },
  questions: [
    "¿Dónde se sienta Lucía y qué le gusta hacer allí?",
    "¿Por qué no ve a Carmen desde hace meses?",
    "¿Qué siente Lucía cuando piensa en su amiga?",
  ],
};

const laSobremesa: Article = {
  slug: "la-sobremesa",
  title: "La sobremesa",
  kicker: "Kultureller Einblick",
  intro: "Warum man in vielen spanischsprachigen Ländern nach dem Essen einfach sitzen bleibt – und was das über Zeit und Nähe erzählt.",
  topics: ["Essen", "Kultur", "Beziehungen"],
  level: "B1",
  minutes: 3,
  region: "latam",
  paragraphs: [
    "En muchos países de habla hispana, la comida no termina cuando se acaba el plato. Después de comer, la gente se queda sentada a la mesa: toma un café, comparte un postre y, sobre todo, [[platica|platicar]]. A ese momento se le llama [[sobremesa|sobremesa]].",
    "La sobremesa no tiene [[prisa|prisa]]. Puede durar diez minutos o toda la tarde. Se habla de la familia, de los planes para el verano o de [[cualquier cosa|cualquier cosa]]. Nadie mira el reloj y nadie se levanta de golpe.",
    "Para muchas personas, la sobremesa es una forma de [[cuidar|cuidar]] las relaciones. No [[hace falta|hacer falta]] un motivo especial: basta con [[quedarse|quedarse]] un rato más y escuchar al otro. Quizás por eso, cuando alguien dice «¿Nos tomamos otro [[cafecito|cafecito]]?», en realidad está diciendo: «Me gusta estar contigo».",
  ],
  tokens: {
    platicar: { lemma: "platicar", de: "plaudern, sich unterhalten", pos: "Verb", context: "„sobre todo, platica“ = vor allem unterhält man sich.", example: "Platicamos toda la tarde.", exampleDe: "Wir haben den ganzen Nachmittag geplaudert.", isNew: true, region: "latam", regionNote: "Spanien: charlar" },
    sobremesa: { lemma: "la sobremesa", de: "das Zusammensitzen nach dem Essen", pos: "Substantiv", context: "Das Wort gibt es so im Deutschen nicht – wörtlich „über dem Tisch“.", example: "La sobremesa duró tres horas.", exampleDe: "Das Zusammensitzen nach dem Essen dauerte drei Stunden." },
    prisa: { lemma: "la prisa", de: "die Eile", pos: "Substantiv", context: "„no tiene prisa“ = hat es nicht eilig.", example: "Tengo prisa, ¡nos vemos!", exampleDe: "Ich hab's eilig, bis dann!", isNew: true },
    "cualquier cosa": { lemma: "cualquier cosa", de: "irgendetwas, alles Mögliche", pos: "Ausdruck", context: "Man redet über alles Mögliche.", example: "Pregúntame cualquier cosa.", exampleDe: "Frag mich, was du willst." },
    cuidar: { lemma: "cuidar", de: "pflegen, sich kümmern um", pos: "Verb", context: "„cuidar las relaciones“ = Beziehungen pflegen.", example: "Cuido mis plantas todos los días.", exampleDe: "Ich kümmere mich jeden Tag um meine Pflanzen.", isNew: true },
    "hacer falta": { lemma: "hacer falta", de: "nötig sein", pos: "Ausdruck", context: "„No hace falta un motivo“ = Es braucht keinen Grund.", example: "No hace falta traer nada.", exampleDe: "Du musst nichts mitbringen.", isNew: true },
    quedarse: { lemma: "quedarse", de: "bleiben", pos: "Verb", context: "„quedarse un rato más“ = noch ein bisschen bleiben.", example: "Me quedo en casa hoy.", exampleDe: "Ich bleibe heute zu Hause." },
    cafecito: { lemma: "el cafecito", de: "ein Käffchen", pos: "Substantiv", context: "Verkleinerungsform: klingt freundlich und vertraut – sehr typisch in Lateinamerika.", example: "¿Un cafecito?", exampleDe: "Ein Käffchen?", region: "latam", regionNote: "Verkleinerungsformen sind in Lateinamerika besonders häufig" },
  },
  questions: ["¿Qué hace la gente durante la sobremesa?", "¿Cuánto tiempo puede durar?", "¿Hay algo parecido en tu familia o con tus amigos?"],
};

const elMercado: Article = {
  slug: "un-domingo-en-el-mercado",
  title: "Un domingo en el mercado",
  kicker: "Dialog",
  intro: "Zwei Freundinnen kaufen für ein Abendessen ein und können sich nicht zwischen Tamales und Empanadas entscheiden.",
  topics: ["Essen und Kochen", "Freundschaft"],
  level: "A2",
  minutes: 2,
  region: "latam",
  paragraphs: [
    "—¿Qué hacemos para la cena del sábado? —pregunta Sofía mientras caminan entre los [[puestos|puesto]] del mercado.",
    "—Yo [[voto por|votar por]] tamales —dice Mariana—. Los de doña Lupe son los mejores.",
    "—Mmm, pero las empanadas son más fáciles de [[llevar|llevar]]. Y a Diego no le gusta el [[picante|picante]].",
    "—Entonces hacemos las dos cosas: tamales para nosotras y empanadas para Diego.",
    "—¡[[Trato hecho|trato hecho]]! Pero primero, un [[agua fresca|agua fresca]]. Hace un calor tremendo.",
    "Se sientan en un banco, cada una con su vaso de agua de jamaica, y se [[ríen|reirse]] porque al final no compraron [[nada|nada]].",
  ],
  tokens: {
    puesto: { lemma: "el puesto", de: "der Marktstand", pos: "Substantiv", context: "„entre los puestos del mercado“ = zwischen den Marktständen.", example: "Mi puesto favorito vende fruta.", exampleDe: "Mein Lieblingsstand verkauft Obst.", isNew: true },
    "votar por": { lemma: "votar por", de: "stimmen für, sein für", pos: "Ausdruck", context: "Locker gesagt: „Ich bin für Tamales.“", example: "Yo voto por ir al cine.", exampleDe: "Ich bin dafür, ins Kino zu gehen." },
    llevar: { lemma: "llevar", de: "mitnehmen, tragen", pos: "Verb", context: "„fáciles de llevar“ = leicht mitzunehmen.", example: "¿Llevo algo de tomar?", exampleDe: "Soll ich etwas zu trinken mitbringen?" },
    picante: { lemma: "el picante", de: "die Schärfe; scharf", pos: "Substantiv", context: "Diego mag kein scharfes Essen.", example: "¿Esta salsa pica mucho?", exampleDe: "Ist diese Soße sehr scharf?", isNew: true },
    "trato hecho": { lemma: "¡Trato hecho!", de: "Abgemacht!", pos: "Ausdruck", context: "So bestätigt man eine Abmachung.", example: "—¿Cocinas tú y yo lavo? —¡Trato hecho!", exampleDe: "„Kochst du und ich spüle?“ – „Abgemacht!“", isNew: true },
    "agua fresca": { lemma: "el agua fresca", de: "Fruchtwasser (Getränk)", pos: "Substantiv", context: "Typisch mexikanisch: Wasser mit Frucht oder Hibiskus (jamaica). Achtung: „el agua“, aber „fresca“.", example: "Un agua fresca de sandía, por favor.", exampleDe: "Ein Wassermelonen-Fruchtwasser, bitte.", isNew: true, region: "latam", regionNote: "vor allem Mexiko" },
    reirse: { lemma: "reírse", de: "lachen", pos: "Verb", context: "„se ríen“ = sie lachen.", example: "Nos reímos mucho.", exampleDe: "Wir haben viel gelacht." },
    nada: { lemma: "nada", de: "nichts", pos: "Pronomen", context: "Doppelte Verneinung ist im Spanischen richtig: „no compraron nada“.", example: "No quiero nada, gracias.", exampleDe: "Ich möchte nichts, danke." },
  },
  questions: ["¿Qué quiere cocinar Mariana?", "¿Por qué Sofía prefiere las empanadas?", "¿Qué compran al final?"],
};

const caminar: Article = {
  slug: "caminar-sin-prisa",
  title: "Caminar sin prisa",
  kicker: "Reflexion",
  intro: "Ein kurzer Text über langsame Spaziergänge, Aufmerksamkeit und das, was man unterwegs bemerkt.",
  topics: ["Natur", "Achtsamkeit"],
  level: "B1",
  minutes: 2,
  region: "latam",
  paragraphs: [
    "Hay días en los que camino rápido, con la cabeza llena de [[pendientes|pendientes]]. Llego a todas partes, pero no veo nada. Por eso, desde hace un tiempo, los domingos salgo a caminar [[sin rumbo|sin rumbo]].",
    "Camino despacio y me [[fijo en|fijarse en]] cosas pequeñas: el olor del pan en la panadería, una ventana con plantas, el ruido de las [[hojas|hoja]] bajo mis zapatos. A veces me [[detengo|detenerse]] solo para mirar el cielo.",
    "No es un ejercicio difícil, pero tampoco es fácil. La mente siempre quiere ir al siguiente lugar. Cuando lo noto, [[respiro hondo|respirar hondo]] y vuelvo al momento presente. Y me pregunto: ¿qué puedo [[notar|notar]] ahora mismo?",
  ],
  tokens: {
    pendientes: { lemma: "los pendientes", de: "Erledigungen, To-dos", pos: "Substantiv", context: "„la cabeza llena de pendientes“ = den Kopf voller Dinge, die noch zu tun sind.", example: "Hoy tengo muchos pendientes.", exampleDe: "Heute habe ich viel zu erledigen.", isNew: true, region: "latam", regionNote: "Spanien eher: tareas pendientes, cosas que hacer" },
    "sin rumbo": { lemma: "sin rumbo", de: "ziellos, ohne Ziel", pos: "Ausdruck", context: "Spazieren gehen, ohne ein Ziel zu haben.", example: "Paseamos sin rumbo por la ciudad.", exampleDe: "Wir spazierten ziellos durch die Stadt.", isNew: true },
    "fijarse en": { lemma: "fijarse en", de: "achten auf, bemerken", pos: "Verb", context: "„me fijo en cosas pequeñas“ = ich achte auf kleine Dinge.", example: "¿Te fijaste en su sonrisa?", exampleDe: "Hast du auf sein Lächeln geachtet?", isNew: true },
    hoja: { lemma: "la hoja", de: "das Blatt", pos: "Substantiv", context: "Hier: Blätter auf dem Boden. „Hoja“ ist auch ein Blatt Papier.", example: "En otoño caen las hojas.", exampleDe: "Im Herbst fallen die Blätter." },
    detenerse: { lemma: "detenerse", de: "stehen bleiben, anhalten", pos: "Verb", context: "„me detengo“ = ich bleibe stehen. Wie tener: yo me detengo.", example: "Nos detuvimos a mirar el mar.", exampleDe: "Wir blieben stehen, um aufs Meer zu schauen." },
    "respirar hondo": { lemma: "respirar hondo", de: "tief durchatmen", pos: "Ausdruck", context: "Ein kleiner Moment, um anzukommen.", example: "Respira hondo y cuenta hasta tres.", exampleDe: "Atme tief durch und zähl bis drei." },
    notar: { lemma: "notar", de: "bemerken, spüren", pos: "Verb", context: "„¿qué puedo notar?“ = was kann ich wahrnehmen?", example: "Noté que estaba cansada.", exampleDe: "Ich merkte, dass ich müde war." },
  },
  questions: ["¿Cuándo sale a caminar la autora?", "¿En qué cosas se fija?", "¿Qué cosas pequeñas notas tú en tu camino diario?"],
};

const primerViaje: Article = {
  slug: "mi-primer-viaje-sola",
  title: "Mi primer viaje sola",
  kicker: "Persönliche Erzählung",
  intro: "Valentina erzählt von ihrer ersten Reise allein – von Oaxaca, einem verpassten Bus und einer unerwarteten Einladung.",
  topics: ["Reisen", "Persönliche Geschichten"],
  level: "B1",
  minutes: 3,
  region: "latam",
  paragraphs: [
    "Tenía veinticuatro años cuando hice mi primer viaje sola. Elegí Oaxaca, en el sur de México, porque una amiga siempre me hablaba de sus mercados y de su comida. Estaba [[emocionada|emocionado]], pero también un poco [[nerviosa|nervioso]].",
    "El segundo día [[perdí|perder]] el autobús a Monte Albán. Me senté en la [[parada|parada]], un poco triste, y una señora que vendía tlayudas me preguntó qué me pasaba. Le [[conté|contar]] mi problema y se rio: «[[No te preocupes|preocuparse]], mi hijo va para allá en una hora».",
    "Al final, no solo me llevaron a las ruinas: me [[invitaron|invitar]] a comer con toda la familia. Esa tarde aprendí algo importante: a veces, cuando un plan [[sale mal|salir mal]], empieza la mejor parte del viaje.",
  ],
  tokens: {
    emocionado: { lemma: "emocionado / emocionada", de: "aufgeregt, voller Vorfreude", pos: "Adjektiv", context: "Positive Aufregung vor etwas Neuem. Mit estar: „estaba emocionada“.", example: "Estoy muy emocionada por el viaje.", exampleDe: "Ich freue mich sehr auf die Reise.", isNew: true },
    nervioso: { lemma: "nervioso / nerviosa", de: "nervös", pos: "Adjektiv", context: "Auch hier estar, weil es ein Zustand ist.", example: "Antes de un examen siempre estoy nerviosa.", exampleDe: "Vor einer Prüfung bin ich immer nervös." },
    perder: { lemma: "perder", de: "verlieren; verpassen", pos: "Verb", context: "„perdí el autobús“ = ich habe den Bus verpasst (Indefinido).", example: "No quiero perder el tren.", exampleDe: "Ich will den Zug nicht verpassen." },
    parada: { lemma: "la parada", de: "die Haltestelle", pos: "Substantiv", context: "„la parada del autobús“ = die Bushaltestelle.", example: "Te espero en la parada.", exampleDe: "Ich warte an der Haltestelle auf dich.", isNew: true },
    contar: { lemma: "contar", de: "erzählen; zählen", pos: "Verb", context: "„le conté mi problema“ = ich habe ihr mein Problem erzählt. Stammwechsel o → ue: cuento.", example: "Cuéntame, ¿cómo estás?", exampleDe: "Erzähl mal, wie geht es dir?" },
    preocuparse: { lemma: "preocuparse", de: "sich Sorgen machen", pos: "Verb", context: "„No te preocupes“ = Mach dir keine Sorgen (verneinter Imperativ).", example: "No te preocupes, todo va a salir bien.", exampleDe: "Mach dir keine Sorgen, alles wird gut.", isNew: true },
    invitar: { lemma: "invitar", de: "einladen", pos: "Verb", context: "„me invitaron a comer“ = sie haben mich zum Essen eingeladen.", example: "Te invito a un café.", exampleDe: "Ich lade dich auf einen Kaffee ein." },
    "salir mal": { lemma: "salir mal / bien", de: "schiefgehen / gut ausgehen", pos: "Ausdruck", context: "„cuando un plan sale mal“ = wenn ein Plan schiefgeht.", example: "La cena salió muy bien.", exampleDe: "Das Abendessen ist sehr gut gelungen." },
  },
  questions: ["¿Por qué eligió Oaxaca?", "¿Qué pasó el segundo día?", "¿Recuerdas un viaje en el que algo salió mal… y luego bien?"],
};

const mariposas: Article = {
  slug: "mariposas-en-el-estomago",
  title: "Mariposas en el estómago",
  kicker: "Persönliche Erzählung",
  intro: "Camila hat Mateo auf einer Geburtstagsfeier kennengelernt – und seitdem geht er ihr nicht mehr aus dem Kopf.",
  topics: ["Liebe & Flirten", "Persönliche Geschichten"],
  level: "A2–B1",
  minutes: 2,
  region: "latam",
  paragraphs: [
    "Desde el sábado, Mateo [[no se me va de la cabeza|no irse de la cabeza]]. Nos conocimos en el cumpleaños de Sofía: él me [[sonrió|sonreír]] desde el otro lado de la sala y yo, claro, [[me puse roja|ponerse rojo]]. Después nos quedamos hablando en el balcón hasta las dos de la mañana.",
    "Ayer me escribió: «Oye, ¿te [[late|latir]] ir por unos tacos el viernes?». Le dije que sí, pero ahora tengo [[mariposas en el estómago|mariposas en el estómago]]. ¿Me está [[coqueteando|coquetear]] o solo es amable?",
    "Mi amiga Daniela dice que es obvio: «¡Le [[gustas|gustarle a alguien]]! Nadie escribe a medianoche por amabilidad». Esta mañana llegó otro mensaje: «Te [[extraño|extrañar]] un poquito, ¿es raro?». No es raro. Yo también lo extraño… y ya pienso en nuestro primer [[beso|el beso]].",
  ],
  tokens: {
    "no irse de la cabeza": { lemma: "no irse de la cabeza", de: "nicht mehr aus dem Kopf gehen", pos: "Ausdruck", context: "„Mateo no se me va de la cabeza“ = Mateo geht mir nicht aus dem Kopf. Wörtlich: er geht mir nicht aus dem Kopf weg.", example: "Esa canción no se me va de la cabeza.", exampleDe: "Dieses Lied geht mir nicht aus dem Kopf.", isNew: true },
    "sonreír": { lemma: "sonreír", de: "lächeln", pos: "Verb", context: "„me sonrió“ = er hat mich angelächelt. Mit „me“: jemanden anlächeln.", example: "Siempre me sonríe cuando me ve.", exampleDe: "Er lächelt mich immer an, wenn er mich sieht.", isNew: true },
    "ponerse rojo": { lemma: "ponerse rojo / roja", de: "rot werden", pos: "Ausdruck", context: "„me puse roja“ = ich bin rot geworden. „Ponerse“ = plötzlich etwas werden.", example: "Cuando me miras así, me pongo roja.", exampleDe: "Wenn du mich so ansiehst, werde ich rot.", isNew: true },
    latir: { lemma: "¿te late …?", de: "Hast du Lust auf …?", pos: "Ausdruck", context: "Locker und typisch mexikanisch. Eigentlich heißt latir „schlagen“ (wie ein Herz).", example: "¿Te late ir al cine?", exampleDe: "Hast du Lust, ins Kino zu gehen?", region: "latam", regionNote: "Mexiko, umgangssprachlich; sonst: ¿Te gustaría …? / ¿Se te antoja …?" },
    "mariposas en el estómago": { lemma: "tener mariposas en el estómago", de: "Schmetterlinge im Bauch haben", pos: "Ausdruck", context: "Genau wie auf Deutsch.", example: "Antes de la cita tenía mariposas en el estómago.", exampleDe: "Vor dem Date hatte ich Schmetterlinge im Bauch.", isNew: true },
    coquetear: { lemma: "coquetear (con)", de: "flirten (mit)", pos: "Verb", context: "„¿Me está coqueteando?“ = Flirtet er mit mir? (estar + Gerundium: gerade jetzt).", example: "Creo que está coqueteando contigo.", exampleDe: "Ich glaube, er flirtet mit dir.", isNew: true, region: "latam", regionNote: "Spanien eher: ligar" },
    "gustarle a alguien": { lemma: "gustarle a alguien", de: "jemandem gefallen, auf jemanden stehen", pos: "Verb", context: "„¡Le gustas!“ = Du gefällst ihm! / Er steht auf dich. Wie gustar: die Person, die gefällt, ist das Subjekt.", example: "Creo que le gustas a Mateo.", exampleDe: "Ich glaube, Mateo steht auf dich." },
    extrañar: { lemma: "extrañar", de: "vermissen", pos: "Verb", context: "„Te extraño“ = Ich vermisse dich.", example: "Te extraño mucho.", exampleDe: "Ich vermisse dich sehr.", region: "latam", regionNote: "Spanien: echar de menos" },
    "el beso": { lemma: "el beso", de: "der Kuss", pos: "Substantiv", context: "„nuestro primer beso“ = unser erster Kuss. Verb: besar = küssen.", example: "Me dio un beso antes de irse.", exampleDe: "Er gab mir einen Kuss, bevor er ging.", isNew: true },
  },
  questions: ["¿Dónde se conocieron Camila y Mateo?", "¿Qué le propone Mateo?", "¿Cómo te sientes tú cuando alguien te gusta?"],
};

const despuesDelBaile: Article = {
  slug: "despues-del-baile",
  title: "Después del baile",
  kicker: "Kurzgeschichte",
  intro: "Camila und Mateo gehen zum Salsa-Abend. Viel Chemie, eine Taxifahrt – und eine Frage vor der Haustür.",
  topics: ["Liebe & Flirten", "Ausgehen"],
  level: "A2–B1",
  minutes: 2,
  region: "latam",
  paragraphs: [
    "El viernes, Camila y Mateo van a una noche de salsa. Él no baila muy bien, pero tiene algo… Cada vez que la [[mira a los ojos|mirar a los ojos]], ella siente pura [[química|la química]]. Daniela, desde la barra, le grita: «¡Ese chico [[está buenísimo|estar bueno]]!».",
    "En la última canción, él [[se acerca|acercarse]] despacio. «[[Me tienes loco|tener loco a alguien]]», le dice al oído. Ella no contesta: lo besa. En el taxi se [[comen a besos|comerse a besos]], y el taxista, muy discreto, sube la música.",
    "Frente a su casa, Mateo pregunta, un poco nervioso: «¿Me puedo [[quedar a dormir|quedarse a dormir]]?». Camila sonríe: «Solo si mañana me haces el desayuno». Lo que pasa después se queda entre ellos. Solo una cosa: el lunes, Daniela ve un [[chupetón|el chupetón]] en el cuello de su amiga y no para de reírse.",
  ],
  tokens: {
    "mirar a los ojos": { lemma: "mirar a los ojos", de: "in die Augen schauen", pos: "Ausdruck", context: "„la mira a los ojos“ = er schaut ihr in die Augen. „la“ = sie (Camila).", example: "Mírame a los ojos y dímelo.", exampleDe: "Schau mir in die Augen und sag es mir.", isNew: true },
    "la química": { lemma: "la química", de: "die Chemie (zwischen zwei Menschen)", pos: "Substantiv", context: "Wie auf Deutsch: wenn es zwischen zwei Menschen funkt.", example: "Entre nosotros hay mucha química.", exampleDe: "Zwischen uns stimmt die Chemie total.", isNew: true },
    "estar bueno": { lemma: "estar bueno / buena", de: "heiß sein, gut aussehen (umgangssprachlich)", pos: "Ausdruck", context: "Mit estar geht es ums Aussehen: „está buenísimo“ = er ist richtig heiß. Ziemlich direkt – eher unter Freundinnen.", example: "¿Viste al nuevo vecino? Está bueno, ¿eh?", exampleDe: "Hast du den neuen Nachbarn gesehen? Der ist heiß, oder?", isNew: true, regionNote: "Achtung: „es bueno“ heißt einfach „er ist ein guter Mensch“." },
    acercarse: { lemma: "acercarse (a)", de: "näherkommen, sich nähern", pos: "Verb", context: "„se acerca despacio“ = er kommt langsam näher.", example: "Se acercó y me susurró algo al oído.", exampleDe: "Er kam näher und flüsterte mir etwas ins Ohr.", isNew: true },
    "tener loco a alguien": { lemma: "tener loco / loca a alguien", de: "jemanden verrückt machen", pos: "Ausdruck", context: "„Me tienes loco“ = Du machst mich verrückt (vor Verlangen oder Verliebtheit). Eine Frau sagt: „Me tienes loca“.", example: "Me tienes loca, ¿lo sabías?", exampleDe: "Du machst mich verrückt, wusstest du das?", isNew: true },
    "comerse a besos": { lemma: "comerse a besos", de: "sich wild küssen, knutschen", pos: "Ausdruck", context: "Wörtlich: sich mit Küssen auffressen.", example: "Se comieron a besos en la puerta.", exampleDe: "Sie haben sich an der Tür wild geküsst.", isNew: true },
    "quedarse a dormir": { lemma: "quedarse a dormir", de: "über Nacht bleiben", pos: "Ausdruck", context: "„¿Me puedo quedar a dormir?“ = Darf ich über Nacht bleiben?", example: "Si quieres, te puedes quedar a dormir.", exampleDe: "Wenn du willst, kannst du über Nacht bleiben.", isNew: true },
    "el chupetón": { lemma: "el chupetón", de: "der Knutschfleck", pos: "Substantiv", context: "Kommt von chupar = saugen.", example: "¡Tienes un chupetón en el cuello!", exampleDe: "Du hast einen Knutschfleck am Hals!", isNew: true, regionNote: "Argentinien/Uruguay: el chupón" },
  },
  questions: ["¿Adónde van Camila y Mateo el viernes?", "¿Qué pasa en el taxi?", "¿Qué frase del texto te parece la más coqueta? ¿Por qué?"],
};

export const articles: Article[] = [todayArticle, laSobremesa, elMercado, caminar, primerViaje, mariposas, despuesDelBaile];

/* ------------------------------------------------------------------ */
/* Vokabeln                                                            */
/* ------------------------------------------------------------------ */

export const newVocab: Vocab[] = [
  {
    id: "v-mudarse",
    es: "mudarse",
    de: "umziehen",
    pos: "Verb",
    exampleEs: "Carmen se mudó a Valparaíso el año pasado.",
    exampleDe: "Carmen ist letztes Jahr nach Valparaíso gezogen.",
    stage: 0,
    sourceText: todayArticle.title,
  },
  {
    id: "v-de-vez",
    es: "de vez en cuando",
    de: "ab und zu",
    pos: "Ausdruck",
    exampleEs: "De vez en cuando nos escribimos.",
    exampleDe: "Ab und zu schreiben wir uns.",
    more: ["a veces (manchmal)", "cada tanto (LatAm)"],
    stage: 0,
    sourceText: todayArticle.title,
  },
  {
    id: "v-propina",
    es: "la propina",
    de: "das Trinkgeld",
    pos: "Substantiv",
    gender: "f",
    exampleEs: "Dejó una propina en la mesa.",
    exampleDe: "Sie hat Trinkgeld auf dem Tisch gelassen.",
    stage: 0,
    sourceText: todayArticle.title,
  },
  {
    id: "v-oler",
    es: "oler a",
    de: "riechen nach",
    pos: "Ausdruck",
    exampleEs: "El aire huele a lluvia.",
    exampleDe: "Die Luft riecht nach Regen.",
    verb: "oler",
    stage: 0,
    sourceText: todayArticle.title,
  },
  {
    id: "v-celular",
    es: "el celular",
    de: "das Handy",
    pos: "Substantiv",
    gender: "m",
    exampleEs: "Saca el celular y le escribe.",
    exampleDe: "Sie holt das Handy heraus und schreibt ihr.",
    region: "latam",
    regionNote: "Spanien: el móvil",
    stage: 0,
    sourceText: todayArticle.title,
  },
];

export const collection: Vocab[] = [
  ...newVocab,
  {
    id: "v-barrio",
    es: "el barrio",
    de: "das Viertel, die Nachbarschaft",
    pos: "Substantiv",
    gender: "m",
    exampleEs: "Vivo en un barrio tranquilo, cerca del río.",
    exampleDe: "Ich wohne in einem ruhigen Viertel, nahe am Fluss.",
    stage: 3,
  },
  {
    id: "v-acordarse",
    es: "acordarse de",
    de: "sich erinnern an",
    pos: "Verb",
    exampleEs: "¿Te acuerdas de aquel verano en la playa?",
    exampleDe: "Erinnerst du dich an jenen Sommer am Strand?",
    verb: "acordarse",
    stage: 2,
  },
  {
    id: "v-sobremesa",
    es: "la sobremesa",
    de: "das gemütliche Zusammensitzen nach dem Essen",
    pos: "Substantiv",
    gender: "f",
    exampleEs: "La sobremesa duró casi tres horas.",
    exampleDe: "Das Zusammensitzen nach dem Essen dauerte fast drei Stunden.",
    stage: 4,
  },
  {
    id: "v-ganas",
    es: "tener ganas de",
    de: "Lust haben auf / zu",
    pos: "Ausdruck",
    exampleEs: "Tengo ganas de ver el mar.",
    exampleDe: "Ich habe Lust, das Meer zu sehen.",
    verb: "tener",
    stage: 5,
  },
  {
    id: "v-aguacate",
    es: "el aguacate",
    de: "die Avocado",
    pos: "Substantiv",
    gender: "m",
    exampleEs: "Compramos aguacates para el desayuno.",
    exampleDe: "Wir haben Avocados fürs Frühstück gekauft.",
    region: "both",
    regionNote: "Chile, Argentinien, Peru: la palta",
    stage: 4,
  },
  {
    id: "v-disfrutar",
    es: "disfrutar de",
    de: "genießen",
    pos: "Verb",
    exampleEs: "Disfruto mucho de las mañanas tranquilas.",
    exampleDe: "Ich genieße ruhige Morgen sehr.",
    stage: 6,
  },
  {
    id: "v-quedar",
    es: "quedar con alguien",
    de: "sich mit jemandem verabreden",
    pos: "Ausdruck",
    exampleEs: "Quedé con Ana para tomar un café.",
    exampleDe: "Ich habe mich mit Ana auf einen Kaffee verabredet.",
    region: "es",
    regionNote: "Vor allem Spanien; in Lateinamerika oft „quedar de verse“",
    stage: 1,
  },
  {
    id: "v-sentir",
    es: "sentir",
    de: "fühlen, empfinden",
    pos: "Verb",
    exampleEs: "Siento mucha gratitud por mis amigas.",
    exampleDe: "Ich empfinde viel Dankbarkeit für meine Freundinnen.",
    verb: "sentir",
    stage: 2,
  },
];

/** Wiederholungen für die Beispielsitzung – abwechselnde Übungsarten. */
export type ReviewCard =
  | { kind: "es-de"; vocab: Vocab; context?: string; contextDe?: string }
  | { kind: "de-es"; vocab: Vocab; answers: string[] }
  | { kind: "gap"; vocab: Vocab; sentence: string; sentenceDe: string; answers: string[]; hint: string; topic?: string }
  | { kind: "verb"; vocab: Vocab; prompt: string; sentence: string; sentenceDe: string; answers: string[]; topic?: string }
  | { kind: "own"; vocab: Vocab };

const byId = (id: string) => collection.find((v) => v.id === id)!;

export const reviewSession: ReviewCard[] = [
  { kind: "es-de", vocab: byId("v-barrio") },
  { kind: "de-es", vocab: byId("v-sobremesa"), answers: ["la sobremesa", "sobremesa"] },
  {
    kind: "gap",
    vocab: byId("v-ganas"),
    sentence: "Después de una semana tan larga, ___ ir a la playa.",
    sentenceDe: "Nach so einer langen Woche habe ich Lust, an den Strand zu gehen.",
    answers: ["tengo ganas de"],
    hint: "Lust haben auf (ich)",
    topic: "tener-hay",
  },
  {
    kind: "verb",
    vocab: byId("v-acordarse"),
    prompt: "acordarse · Indefinido · yo",
    sentence: "Ayer por fin ___ de su cumpleaños.",
    sentenceDe: "Gestern habe ich endlich an ihren Geburtstag gedacht.",
    answers: ["me acordé"],
    topic: "indefinido",
  },
  { kind: "es-de", vocab: byId("v-quedar"), context: "El sábado quedé con Lucía en una librería del centro.", contextDe: "Am Samstag habe ich mich mit Lucía in einer Buchhandlung im Zentrum verabredet." },
  { kind: "de-es", vocab: byId("v-aguacate"), answers: ["el aguacate", "aguacate", "la palta", "palta"] },
  {
    kind: "verb",
    vocab: byId("v-sentir"),
    prompt: "sentir · Presente · yo",
    sentence: "Hoy ___ mucha calma después del paseo.",
    sentenceDe: "Heute fühle ich nach dem Spaziergang viel Ruhe.",
    answers: ["siento"],
    topic: "presente",
  },
  { kind: "own", vocab: byId("v-disfrutar") },
];

export const reviewStats = { due: 20, newToday: 5, learning: 31, solid: 93 };

/* ------------------------------------------------------------------ */
/* Verben                                                              */
/* ------------------------------------------------------------------ */

export const verbs: Record<string, VerbForms> = {
  sentir: {
    infinitive: "sentir",
    de: "fühlen, empfinden",
    irregular: "Stammwechsel e → ie (im Indefinido 3. Person e → i)",
    presente: [
      ["yo", "siento"],
      ["tú", "sientes"],
      ["él / ella / usted", "siente"],
      ["nosotros", "sentimos"],
      ["vosotros", "sentís"],
      ["ellos / ustedes", "sienten"],
    ],
    more: [
      { tense: "Indefinido", form: "sentí · sintió · sintieron", level: "A2" },
      { tense: "Imperfecto", form: "sentía", level: "A2" },
      { tense: "Gerundio", form: "sintiendo", level: "A2" },
      { tense: "Participio", form: "sentido", level: "B1" },
      { tense: "Futuro", form: "sentiré", level: "B1" },
      { tense: "Subjuntivo", form: "sienta", note: "kommt in Phase 2", level: "B2" },
    ],
    example: { es: "Siento que este lugar me hace bien.", de: "Ich habe das Gefühl, dass mir dieser Ort guttut." },
  },
  tener: {
    infinitive: "tener",
    de: "haben",
    irregular: "unregelmäßig: yo tengo; Stammwechsel e → ie",
    presente: [
      ["yo", "tengo"],
      ["tú", "tienes"],
      ["él / ella / usted", "tiene"],
      ["nosotros", "tenemos"],
      ["vosotros", "tenéis"],
      ["ellos / ustedes", "tienen"],
    ],
    more: [
      { tense: "Indefinido", form: "tuve · tuvo · tuvieron", level: "A2" },
      { tense: "Imperfecto", form: "tenía", level: "A2" },
      { tense: "Futuro", form: "tendré", level: "B1" },
      { tense: "Participio", form: "tenido", level: "B1" },
    ],
    example: { es: "Tengo ganas de ver el mar.", de: "Ich habe Lust, das Meer zu sehen." },
  },
  oler: {
    infinitive: "oler",
    de: "riechen",
    irregular: "Stammwechsel o → ue, mit h am Anfang: huelo",
    presente: [
      ["yo", "huelo"],
      ["tú", "hueles"],
      ["él / ella / usted", "huele"],
      ["nosotros", "olemos"],
      ["vosotros", "oléis"],
      ["ellos / ustedes", "huelen"],
    ],
    more: [
      { tense: "Indefinido", form: "olí · olió", level: "A2" },
      { tense: "Imperfecto", form: "olía", level: "A2" },
      { tense: "Participio", form: "olido", level: "B1" },
    ],
    example: { es: "La casa huele a pan recién hecho.", de: "Das Haus riecht nach frisch gebackenem Brot." },
  },
};

/* ------------------------------------------------------------------ */
/* Grammatik                                                           */
/* ------------------------------------------------------------------ */

export const grammarTopics: GrammarTopic[] = [
  { id: "presente", phase: 1, title: "Presente", short: "Regelmäßige und wichtige unregelmäßige Verben", level: 0 },
  { id: "ser-estar", phase: 1, title: "Ser und Estar", short: "Wesen oder Zustand – die zwei Arten von „sein“", level: 0 },
  { id: "tener-hay", phase: 1, title: "Tener und Hay", short: "Haben, es gibt, tener que", level: 0 },
  { id: "reflexivos", phase: 1, title: "Reflexive Verben", short: "levantarse, sentirse, acordarse …", level: 0 },
  { id: "ir-a", phase: 1, title: "Ir a + Infinitiv", short: "Über Pläne sprechen", level: 0 },
  { id: "preguntas", phase: 1, title: "Fragen und Verneinung", short: "¿Qué? ¿Cuándo? nunca, nadie, nada", level: 0 },
  { id: "gustar", phase: 1, title: "Gustar & Co.", short: "me gusta, me encanta, me interesa", level: 0 },
  { id: "modales", phase: 1, title: "Modalverben", short: "poder, querer, deber, tener que", level: 0 },
  { id: "preposiciones", phase: 1, title: "Grundlegende Präpositionen", short: "a, en, de, con, desde", level: 0 },
  { id: "indefinido", phase: 1, title: "Pretérito indefinido", short: "Abgeschlossene Ereignisse erzählen", level: 0 },
  { id: "imperfecto", phase: 1, title: "Pretérito imperfecto", short: "Beschreiben, wie etwas war", level: 0 },
  { id: "indef-imperf", phase: 1, title: "Indefinido oder Imperfecto?", short: "Handlung und Hintergrund", level: 0 },
  { id: "perfecto", phase: 2, title: "Pretérito perfecto", short: "Hoy he…, ya he…", level: 0 },
  { id: "futuro", phase: 2, title: "Futuro simple", short: "Vermutungen und Zukunft", level: 0 },
  { id: "condicional", phase: 2, title: "Condicional", short: "Wünsche und Höflichkeit", level: 0 },
  { id: "imperativo", phase: 2, title: "Imperativo", short: "Bitten, Tipps, Anweisungen", level: 0 },
  { id: "por-para", phase: 2, title: "Por und Para", short: "Grund, Ziel, Weg", level: 0 },
  { id: "pronombres", phase: 2, title: "Pronomen vertiefen", short: "se lo, me la …", level: 0 },
  { id: "subjuntivo-1", phase: 2, title: "Häufige Subjuntivo-Konstruktionen", short: "ojalá, quiero que, cuando + subj.", level: 0 },
  { id: "pluscuam", phase: 3, title: "Pluscuamperfecto", short: "Vorvergangenheit", level: 0 },
  { id: "cond-comp", phase: 3, title: "Condicional compuesto", short: "habría hecho", level: 0 },
  { id: "subj-imp", phase: 3, title: "Subjuntivo imperfecto", short: "si tuviera…", level: 0 },
  { id: "subj-perf", phase: 3, title: "Subjuntivo perfecto", short: "espero que hayas…", level: 0 },
  { id: "idiomatico", phase: 3, title: "Idiomatische Ausdrücke", short: "Natürlich klingen", level: 0 },
];


/* ------------------------------------------------------------------ */
/* Sprechen & Schreiben                                                */
/* ------------------------------------------------------------------ */

export interface PracticePrompt {
  id: string;
  kind: string;
  prompt: string;
  hintDe: string;
}

/** Fragen zum Sprechen & Schreiben. Jeden Tag kommt pro Art eine andere dran. */
export const promptPool: Record<"Persönlich" | "Rollenspiel" | "Eigener Gedanke", Omit<PracticePrompt, "id" | "kind">[]> = {
  Persönlich: [
    { prompt: "¿Tienes un lugar favorito para tomar café? Descríbelo: ¿dónde está, cómo es y qué haces allí?", hintDe: "Dein Lieblingscafé: wo, wie, was du dort machst. Gut für ser/estar." },
    { prompt: "¿Cómo es un domingo perfecto para ti?", hintDe: "Beschreibe deinen idealen Sonntag – im Präsens." },
    { prompt: "Describe tu barrio. ¿Qué te gusta y qué no?", hintDe: "Wo du wohnst, was es dort gibt. Mit gustar und hay." },
    { prompt: "¿Qué comida te hace feliz? ¿Por qué?", hintDe: "Dein Lieblingsessen und was du damit verbindest." },
    { prompt: "¿Qué haces normalmente después del trabajo?", hintDe: "Deine Routine – reflexive Verben wie relajarse, ducharse." },
    { prompt: "Habla de una persona importante en tu vida. ¿Cómo es?", hintDe: "Aussehen und Charakter – ser – und wie es ihr gerade geht – estar." },
    { prompt: "¿Qué planes tienes para el fin de semana?", hintDe: "Pläne mit ir a + Infinitiv: Voy a …" },
    { prompt: "¿Qué te pone de buen humor cuando tienes un mal día?", hintDe: "Kleine Dinge, die dir guttun." },
    { prompt: "¿Cómo sería tu cita ideal?", hintDe: "Wohin, mit wem, was ihr macht. Tipp: Me gustaría …" },
    { prompt: "¿Adónde quieres viajar algún día y por qué?", hintDe: "Ein Traumziel und was du dort machen willst – querer, poder." },
    { prompt: "¿Qué cosas haces para cuidarte?", hintDe: "Was du für dich tust – Präsens, gern mit reflexiven Verben." },
    { prompt: "¿Qué música escuchas en este momento?", hintDe: "Was du gerade hörst und warum es dir gefällt." },
  ],
  Rollenspiel: [
    { prompt: "Estás en un café en Ciudad de México. Pide algo de tomar y pregunta si tienen leche de avena.", hintDe: "Bestellen und nachfragen – du sprichst mit der Bedienung." },
    { prompt: "Estás en un mercado. Pregunta por el precio de las frutas y compra lo que necesitas.", hintDe: "¿Cuánto cuesta …? ¿Me da …?" },
    { prompt: "Llamas a un restaurante para reservar una mesa para el viernes.", hintDe: "Tag, Uhrzeit, wie viele Personen. Höflich: Quisiera …" },
    { prompt: "Te perdiste en una ciudad nueva. Pide ayuda para llegar a tu hotel.", hintDe: "Nach dem Weg fragen: ¿Cómo llego a …? ¿Está lejos?" },
    { prompt: "Alguien lindo te sonríe en una fiesta. Empieza una conversación.", hintDe: "Locker anfangen: ¿De dónde conoces a …? ¿Qué tal la fiesta?" },
    { prompt: "Tu amiga está triste. Pregúntale qué le pasa y anímala.", hintDe: "¿Qué te pasa? No te preocupes …" },
    { prompt: "Estás en la farmacia. Explica que te duele la cabeza y pide algo.", hintDe: "Me duele … ¿Tiene algo para …?" },
    { prompt: "Quieres invitar a alguien a salir. Propón un plan.", hintDe: "¿Te gustaría …? ¿Qué tal si …?" },
    { prompt: "En el hotel, tu habitación tiene un problema. Habla con la recepción.", hintDe: "Freundlich beschweren: Disculpe, es que …" },
    { prompt: "Conoces a alguien nuevo en una clase de baile. Preséntate.", hintDe: "Name, woher, was du machst – ser, tener, vivir." },
  ],
  "Eigener Gedanke": [
    { prompt: "Übersetze: „Ich vermisse die Zeit, in der wir uns jeden Tag gesehen haben.“", hintDe: "Tipp: extrañar (LatAm) / echar de menos." },
    { prompt: "Übersetze: „Heute habe ich keine Lust, irgendetwas zu machen.“", hintDe: "Tipp: tener ganas de …" },
    { prompt: "Übersetze: „Du gehst mir nicht mehr aus dem Kopf.“", hintDe: "Tipp: no irse de la cabeza / no poder sacarse de la cabeza." },
    { prompt: "Übersetze: „Ich freue mich so sehr auf das Wochenende.“", hintDe: "Tipp: tener muchas ganas de / estar emocionada por." },
    { prompt: "Übersetze: „Ich muss lernen, öfter Nein zu sagen.“", hintDe: "Tipp: tener que + Infinitiv." },
    { prompt: "Übersetze: „Wenn ich müde bin, trinke ich lieber Tee.“", hintDe: "Tipp: cuando + estar cansada; preferir." },
    { prompt: "Übersetze: „Ich glaube, er steht auf mich.“", hintDe: "Tipp: creo que + gustarle a alguien." },
    { prompt: "Übersetze: „Es ist nicht einfach, aber ich gebe nicht auf.“", hintDe: "Tipp: rendirse – no me rindo." },
    { prompt: "Übersetze: „Heute ist ein guter Tag, um etwas Neues anzufangen.“", hintDe: "Tipp: ser un buen día para …; empezar." },
    { prompt: "Schreib einen Gedanken von heute auf Deutsch auf – und dann auf Spanisch.", hintDe: "Was dich heute beschäftigt. Ein, zwei Sätze reichen." },
  ],
};

/** Startwerte (werden in der App täglich gewechselt). */
export const practicePrompts: PracticePrompt[] = [
  { id: "p1", kind: "Persönlich", ...promptPool["Persönlich"][0] },
  { id: "p2", kind: "Rollenspiel", ...promptPool["Rollenspiel"][0] },
  { id: "p4", kind: "Eigener Gedanke", ...promptPool["Eigener Gedanke"][0] },
];

export const sampleAnswer =
  "Mi café favorito es en el centro. Es muy tranquilo y siempre estoy feliz allí. Ayer fui allí y leía un libro por dos horas.";

export const sampleFeedback: FeedbackItem[] = [
  {
    original: "Mi café favorito es en el centro.",
    corrected: "Mi café favorito está en el centro.",
    category: "Grammatik",
    topic: "Ser und Estar",
    explanation: "Ortsangaben stehen mit estar – auch bei Gebäuden, die sich nie bewegen.",
  },
  {
    original: "Es muy tranquilo y siempre estoy feliz allí.",
    corrected: "Es muy tranquilo y siempre estoy feliz allí.",
    category: "Korrekt",
    explanation: "Richtig! „Es tranquilo“ beschreibt den Charakter des Cafés, „estoy feliz“ dein Gefühl dort.",
  },
  {
    original: "Ayer fui allí y leía un libro por dos horas.",
    corrected: "Ayer fui allí y leí un libro por dos horas.",
    category: "Verb-/Zeitform",
    topic: "Indefinido oder Imperfecto?",
    explanation: "Eine abgeschlossene Handlung mit klarer Dauer („zwei Stunden“) steht im Indefinido: leí.",
  },
  {
    original: "por dos horas",
    corrected: "durante dos horas",
    category: "Alternative",
    explanation: "Kein Fehler – „por dos horas“ ist in Lateinamerika üblich. „Durante“ klingt etwas neutraler.",
  },
];

export const naturalVersion =
  "Mi café favorito está en el centro. Es muy tranquilo y allí siempre me siento bien. Ayer pasé dos horas leyendo un libro.";

/* ------------------------------------------------------------------ */
/* Fortschritt & Fehlerprofil                                          */
/* ------------------------------------------------------------------ */

export const mistakeProfile: { label: string; category: MistakeCategory; count: number; trend: "weniger" | "gleich" | "mehr"; example: string }[] = [
  { label: "Ser und Estar", category: "Grammatik", count: 7, trend: "weniger", example: "es en el centro → está en el centro" },
  { label: "Akzente", category: "Rechtschreibung", count: 6, trend: "gleich", example: "despues → después" },
  { label: "Indefinido oder Imperfecto", category: "Verb-/Zeitform", count: 5, trend: "gleich", example: "leía un libro por dos horas → leí" },
  { label: "Präpositionen a / en", category: "Präposition", count: 4, trend: "weniger", example: "voy en el parque → voy al parque" },
  { label: "Zu viele Subjektpronomen", category: "Unnatürlich", count: 3, trend: "mehr", example: "Yo pienso que yo voy a… → Creo que voy a…" },
];

export const weekDays = [
  { d: "L", done: true },
  { d: "Ma", done: true },
  { d: "Mi", done: false },
  { d: "J", done: true, today: true },
  { d: "V", done: false },
  { d: "S", done: false },
  { d: "D", done: false },
];

/* ------------------------------------------------------------------ */
/* Vokabelpakete – thematisch, mit kleiner Szene als Zusammenhang      */
/* ------------------------------------------------------------------ */

export interface PackWord {
  es: string;
  de: string;
  pos: PartOfSpeech;
  ex: string;
  exDe: string;
  note?: string; // regionale Variante o. Ä.
}

export interface VocabPack {
  id: string;
  title: string;
  titleDe: string;
  theme: string;
  level: string;
  tone: "lime" | "green" | "blue" | "clay";
  scene: string;
  sceneDe: string;
  words: PackWord[];
  learned?: number; // Beispiel-Fortschritt
}

export const packs: VocabPack[] = [
  {
    id: "en-el-cafe",
    title: "En el café",
    titleDe: "Im Café",
    theme: "Cafés & Alltagsmomente",
    level: "A2",
    tone: "clay",
    scene:
      "—¿Tienen leche de avena? —Sí, claro. —Entonces un café con leche de avena, sin azúcar y para llevar. … Al final, Lucía se queda una hora más. Cuando ya está llena, le pregunta al mesero: «¿Cuánto le debo?»",
    sceneDe:
      "„Habt ihr Hafermilch?“ – „Ja, klar.“ – „Dann einen Milchkaffee mit Hafermilch, ohne Zucker, zum Mitnehmen.“ … Am Ende bleibt Lucía noch eine Stunde. Als sie satt ist, fragt sie den Kellner: „Was schulde ich Ihnen?“",
    words: [
      { es: "la cuenta", de: "die Rechnung", pos: "Substantiv", ex: "¿Nos trae la cuenta, por favor?", exDe: "Bringen Sie uns bitte die Rechnung?" },
      { es: "para llevar", de: "zum Mitnehmen", pos: "Ausdruck", ex: "Un café con leche para llevar, por favor.", exDe: "Einen Milchkaffee zum Mitnehmen, bitte." },
      { es: "el mesero / la mesera", de: "der Kellner / die Kellnerin", pos: "Substantiv", ex: "El mesero nos recomendó el pastel de la casa.", exDe: "Der Kellner hat uns den Kuchen des Hauses empfohlen.", note: "Spanien: el camarero / la camarera" },
      { es: "la leche de avena", de: "die Hafermilch", pos: "Substantiv", ex: "¿Tienen leche de avena?", exDe: "Habt ihr Hafermilch?" },
      { es: "sin azúcar", de: "ohne Zucker", pos: "Ausdruck", ex: "Lo quiero sin azúcar, gracias.", exDe: "Ich möchte ihn ohne Zucker, danke." },
      { es: "¿Cuánto le debo?", de: "Was schulde ich Ihnen?", pos: "Ausdruck", ex: "Disculpe, ¿cuánto le debo?", exDe: "Entschuldigung, was schulde ich Ihnen?" },
      { es: "el pan dulce", de: "süßes Gebäck", pos: "Substantiv", ex: "En México, el café se acompaña con pan dulce.", exDe: "In Mexiko isst man süßes Gebäck zum Kaffee.", note: "vor allem Mexiko und Mittelamerika" },
      { es: "estar lleno / llena", de: "satt sein", pos: "Ausdruck", ex: "Gracias, ya estoy llena.", exDe: "Danke, ich bin schon satt." },
    ],
  },
  {
    id: "sentimientos",
    title: "Sentimientos",
    titleDe: "Gefühle",
    theme: "Gefühle & Emotionen",
    level: "A2–B1",
    tone: "lime",
    scene:
      "Esta semana estoy un poco abrumada. Extraño a mis amigas y tengo miedo de no tener tiempo para nada. Pero hoy me escribió Carmen, y me alegré tanto que me emocioné. Ahora estoy de buen humor y solo quiero un poco de tranquilidad.",
    sceneDe:
      "Diese Woche bin ich etwas überfordert. Ich vermisse meine Freundinnen und habe Angst, für nichts Zeit zu haben. Aber heute hat Carmen mir geschrieben, und ich habe mich so gefreut, dass ich gerührt war. Jetzt habe ich gute Laune und will nur ein bisschen Ruhe.",
    words: [
      { es: "sentirse bien / mal", de: "sich gut / schlecht fühlen", pos: "Verb", ex: "Hoy me siento mucho mejor.", exDe: "Heute fühle ich mich viel besser." },
      { es: "extrañar", de: "vermissen", pos: "Verb", ex: "Extraño a mis amigas.", exDe: "Ich vermisse meine Freundinnen.", note: "Spanien: echar de menos" },
      { es: "estar abrumado / abrumada", de: "überfordert sein", pos: "Ausdruck", ex: "Esta semana estoy un poco abrumada.", exDe: "Diese Woche bin ich etwas überfordert." },
      { es: "alegrarse de", de: "sich freuen über", pos: "Verb", ex: "Me alegro de verte.", exDe: "Ich freue mich, dich zu sehen." },
      { es: "tener miedo de", de: "Angst haben vor", pos: "Ausdruck", ex: "Tengo miedo de equivocarme.", exDe: "Ich habe Angst, mich zu irren." },
      { es: "estar de buen humor", de: "gute Laune haben", pos: "Ausdruck", ex: "Hoy estás de buen humor, ¿no?", exDe: "Du hast heute gute Laune, oder?" },
      { es: "la tranquilidad", de: "die Ruhe", pos: "Substantiv", ex: "Necesito un poco de tranquilidad.", exDe: "Ich brauche ein bisschen Ruhe." },
      { es: "emocionarse", de: "gerührt sein, sich begeistern", pos: "Verb", ex: "Me emocioné al leer su carta.", exDe: "Ich war gerührt, als ich ihren Brief las." },
    ],
  },
  {
    id: "de-viaje",
    title: "De viaje",
    titleDe: "Unterwegs",
    theme: "Reisen & neue Orte",
    level: "A2–B1",
    tone: "blue",
    scene:
      "En Oaxaca, Valentina perdió el autobús y se perdió en el mercado con todo su equipaje. Una señora le recomendó un alojamiento barato cerca del centro. Desde la terraza había una vista increíble. Al día siguiente compró un boleto de ida y vuelta a la costa.",
    sceneDe:
      "In Oaxaca hat Valentina den Bus verpasst und sich mit ihrem ganzen Gepäck auf dem Markt verlaufen. Eine Frau empfahl ihr eine günstige Unterkunft nahe dem Zentrum. Von der Terrasse aus hatte man eine unglaubliche Aussicht. Am nächsten Tag kaufte sie ein Ticket hin und zurück an die Küste.",
    words: [
      { es: "el equipaje", de: "das Gepäck", pos: "Substantiv", ex: "¿Dónde puedo dejar el equipaje?", exDe: "Wo kann ich das Gepäck lassen?" },
      { es: "perder el autobús", de: "den Bus verpassen", pos: "Ausdruck", ex: "Perdí el autobús y tuve que esperar una hora.", exDe: "Ich habe den Bus verpasst und musste eine Stunde warten.", note: "Mexiko oft: el camión" },
      { es: "perderse", de: "sich verlaufen", pos: "Verb", ex: "Nos perdimos en el mercado.", exDe: "Wir haben uns auf dem Markt verlaufen." },
      { es: "el alojamiento", de: "die Unterkunft", pos: "Substantiv", ex: "Buscamos un alojamiento cerca del centro.", exDe: "Wir suchen eine Unterkunft nahe dem Zentrum." },
      { es: "el boleto", de: "die Fahrkarte, das Ticket", pos: "Substantiv", ex: "Un boleto a Puebla, por favor.", exDe: "Ein Ticket nach Puebla, bitte.", note: "Spanien: el billete" },
      { es: "de ida y vuelta", de: "hin und zurück", pos: "Ausdruck", ex: "Quiero un boleto de ida y vuelta.", exDe: "Ich möchte ein Ticket hin und zurück." },
      { es: "recomendar", de: "empfehlen", pos: "Verb", ex: "¿Qué lugar me recomiendas?", exDe: "Welchen Ort empfiehlst du mir?" },
      { es: "la vista", de: "die Aussicht", pos: "Substantiv", ex: "Desde aquí hay una vista increíble.", exDe: "Von hier hat man eine unglaubliche Aussicht." },
    ],
  },
  {
    id: "en-la-cocina",
    title: "En la cocina",
    titleDe: "In der Küche",
    theme: "Essen & Kochen",
    level: "A2",
    tone: "green",
    scene:
      "Esta receta es de mi abuela. Primero picas la cebolla y el tomate. Mientras hierve el agua, calientas la sartén. Después dejas la salsa a fuego lento veinte minutos. Al final, la pruebas… ¡y qué rica está!",
    sceneDe:
      "Dieses Rezept ist von meiner Großmutter. Zuerst hackst du Zwiebel und Tomate. Während das Wasser kocht, machst du die Pfanne heiß. Dann lässt du die Soße zwanzig Minuten bei schwacher Hitze köcheln. Zum Schluss probierst du sie … und wie lecker sie ist!",
    words: [
      { es: "la receta", de: "das Rezept", pos: "Substantiv", ex: "Esta receta es de mi abuela.", exDe: "Dieses Rezept ist von meiner Großmutter." },
      { es: "picar", de: "klein schneiden, hacken", pos: "Verb", ex: "Pica la cebolla muy fina.", exDe: "Hack die Zwiebel sehr fein." },
      { es: "hervir", de: "kochen (Flüssigkeit)", pos: "Verb", ex: "Cuando hierve el agua, añade la sal.", exDe: "Wenn das Wasser kocht, gib das Salz dazu." },
      { es: "la sartén", de: "die Pfanne", pos: "Substantiv", ex: "Calienta un poco de aceite en la sartén.", exDe: "Erhitz etwas Öl in der Pfanne.", note: "in Teilen Lateinamerikas: el sartén" },
      { es: "a fuego lento", de: "bei schwacher Hitze", pos: "Ausdruck", ex: "Deja la salsa a fuego lento.", exDe: "Lass die Soße bei schwacher Hitze köcheln." },
      { es: "el tomate", de: "die Tomate", pos: "Substantiv", ex: "Corta el tomate en cubitos.", exDe: "Schneid die Tomate in Würfel.", note: "Mexiko: el jitomate" },
      { es: "probar", de: "probieren, kosten", pos: "Verb", ex: "¿Quieres probar la sopa?", exDe: "Möchtest du die Suppe probieren?" },
      { es: "estar rico / rica", de: "lecker sein", pos: "Ausdruck", ex: "¡Qué rica está la salsa!", exDe: "Wie lecker die Soße ist!" },
    ],
  },
  {
    id: "coqueteo",
    title: "Coqueteo",
    titleDe: "Flirten & Verliebtsein",
    theme: "Flirten, Dates & Gefühle",
    level: "A2–B1",
    tone: "clay",
    scene:
      "—Oye, ¿te puedo invitar a salir? —¿Me estás coqueteando? —Un poquito… Es que no te me vas de la cabeza. —Bueno, sí. Pero primero un café. … Después de la cita, él la abraza, ella se pone roja y le da un beso. Esa noche le escribe: «Ya te extraño».",
    sceneDe:
      "„Hey, darf ich dich um ein Date bitten?“ – „Flirtest du gerade mit mir?“ – „Ein bisschen … Du gehst mir einfach nicht aus dem Kopf.“ – „Na gut, ja. Aber erst mal ein Kaffee.“ … Nach dem Date umarmt er sie, sie wird rot und gibt ihm einen Kuss. Am Abend schreibt er ihr: „Ich vermisse dich schon.“",
    words: [
      { es: "coquetear (con)", de: "flirten (mit)", pos: "Verb", ex: "¿Me estás coqueteando?", exDe: "Flirtest du gerade mit mir?", note: "Spanien eher: ligar" },
      { es: "te extraño", de: "ich vermisse dich", pos: "Ausdruck", ex: "Llevo dos días sin verte y ya te extraño.", exDe: "Ich habe dich zwei Tage nicht gesehen und vermisse dich schon.", note: "Spanien: te echo de menos" },
      { es: "no poder sacarse a alguien de la cabeza", de: "jemanden nicht aus dem Kopf bekommen", pos: "Ausdruck", ex: "No me lo puedo sacar de la cabeza.", exDe: "Ich bekomme ihn nicht aus dem Kopf." },
      { es: "besar", de: "küssen", pos: "Verb", ex: "Me besó en la mejilla al despedirse.", exDe: "Er hat mich zum Abschied auf die Wange geküsst." },
      { es: "el beso", de: "der Kuss", pos: "Substantiv", ex: "Me dio un beso antes de irse.", exDe: "Er gab mir einen Kuss, bevor er ging." },
      { es: "gustarle a alguien", de: "jemandem gefallen, auf jemanden stehen", pos: "Ausdruck", ex: "Creo que le gustas.", exDe: "Ich glaube, er steht auf dich." },
      { es: "me encantas", de: "ich finde dich toll", pos: "Ausdruck", ex: "No sé cómo decirlo… me encantas.", exDe: "Ich weiß nicht, wie ich es sagen soll … ich finde dich toll." },
      { es: "invitar a salir", de: "um ein Date bitten", pos: "Ausdruck", ex: "Por fin me invitó a salir.", exDe: "Endlich hat er mich um ein Date gebeten." },
      { es: "la cita", de: "das Date, die Verabredung", pos: "Substantiv", ex: "Mañana tengo una cita con Mateo.", exDe: "Morgen habe ich ein Date mit Mateo." },
      { es: "tener mariposas en el estómago", de: "Schmetterlinge im Bauch haben", pos: "Ausdruck", ex: "Cuando me escribe, tengo mariposas en el estómago.", exDe: "Wenn er mir schreibt, habe ich Schmetterlinge im Bauch." },
      { es: "estar enamorado / enamorada de", de: "verliebt sein in", pos: "Ausdruck", ex: "Creo que estoy enamorada de él.", exDe: "Ich glaube, ich bin in ihn verliebt." },
      { es: "abrazar", de: "umarmen", pos: "Verb", ex: "Me abrazó muy fuerte.", exDe: "Er hat mich ganz fest umarmt." },
      { es: "ponerse rojo / roja", de: "rot werden", pos: "Ausdruck", ex: "Cuando me sonríe, me pongo roja.", exDe: "Wenn er mich anlächelt, werde ich rot." },
      { es: "verse guapo / guapa", de: "gut aussehen", pos: "Ausdruck", ex: "¡Qué guapa te ves hoy!", exDe: "Du siehst heute aber gut aus!", note: "Lateinamerika: „te ves“; Spanien eher „estás guapa“" },
    ],
  },
  {
    id: "picante",
    title: "Picante",
    titleDe: "Ein bisschen spicy",
    theme: "Anziehung, Knistern & Küsse",
    level: "B1",
    tone: "clay",
    scene:
      "—Me encanta tu mirada. —¿Ah, sí? —Sí… y entre nosotros hay mucha química, ¿no crees? —Puede ser. Acércate. … Se comen a besos en el sofá. Más tarde, acurrucados, ella le dice: «Me tienes loca». Él sonríe: «¿Me quedo a dormir?».",
    sceneDe:
      "„Ich liebe deinen Blick.“ – „Ach ja?“ – „Ja … und zwischen uns stimmt die Chemie, findest du nicht?“ – „Kann sein. Komm näher.“ … Sie knutschen wild auf dem Sofa. Später, aneinandergekuschelt, sagt sie: „Du machst mich verrückt.“ Er lächelt: „Bleibe ich über Nacht?“",
    words: [
      { es: "estar bueno / buena", de: "heiß sein (umgangssprachlich)", pos: "Ausdruck", ex: "Tu amigo está buenísimo.", exDe: "Dein Freund ist richtig heiß.", note: "direkt – eher unter Freundinnen; „es bueno“ = er ist ein guter Mensch" },
      { es: "me tienes loco / loca", de: "du machst mich verrückt", pos: "Ausdruck", ex: "No sé qué me hiciste, pero me tienes loca.", exDe: "Ich weiß nicht, was du mit mir gemacht hast, aber du machst mich verrückt." },
      { es: "la química", de: "die Chemie (zwischen zwei Menschen)", pos: "Substantiv", ex: "Entre nosotros hay mucha química.", exDe: "Zwischen uns stimmt die Chemie total." },
      { es: "la mirada", de: "der Blick", pos: "Substantiv", ex: "Me encanta tu mirada.", exDe: "Ich liebe deinen Blick." },
      { es: "hacer ojitos", de: "schöne Augen machen", pos: "Ausdruck", ex: "Toda la noche me estuvo haciendo ojitos.", exDe: "Den ganzen Abend hat er mir schöne Augen gemacht.", note: "vor allem Lateinamerika" },
      { es: "acercarse", de: "näherkommen", pos: "Verb", ex: "Acércate un poquito más.", exDe: "Komm ein bisschen näher." },
      { es: "susurrar al oído", de: "ins Ohr flüstern", pos: "Ausdruck", ex: "Me susurró algo al oído y me puse roja.", exDe: "Er flüsterte mir etwas ins Ohr und ich wurde rot." },
      { es: "seducir", de: "verführen", pos: "Verb", ex: "¿Me estás intentando seducir?", exDe: "Versuchst du gerade, mich zu verführen?" },
      { es: "comerse a besos", de: "sich wild küssen, knutschen", pos: "Ausdruck", ex: "Nos comimos a besos en el taxi.", exDe: "Wir haben im Taxi wild rumgeknutscht." },
      { es: "acurrucarse", de: "sich ankuscheln", pos: "Verb", ex: "Nos acurrucamos en el sofá a ver una peli.", exDe: "Wir haben uns auf dem Sofa angekuschelt und einen Film geschaut." },
      { es: "quedarse a dormir", de: "über Nacht bleiben", pos: "Ausdruck", ex: "¿Te quieres quedar a dormir?", exDe: "Willst du über Nacht bleiben?" },
      { es: "tener ganas de ti", de: "Lust auf dich haben", pos: "Ausdruck", ex: "Tengo muchas ganas de verte… y de ti.", exDe: "Ich habe große Lust, dich zu sehen … und auf dich." },
      { es: "me prendes", de: "du machst mich an", pos: "Ausdruck", ex: "No me mires así, que me prendes.", exDe: "Schau mich nicht so an, das macht mich an.", note: "Mexiko, umgangssprachlich und direkt" },
      { es: "el chupetón", de: "der Knutschfleck", pos: "Substantiv", ex: "¡Tienes un chupetón en el cuello!", exDe: "Du hast einen Knutschfleck am Hals!", note: "Argentinien/Uruguay: el chupón" },
    ],
  },
];
