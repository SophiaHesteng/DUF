/*----------------------------------------------------------------------------
 * DUF — Indhold til rummet "Hvem er du som behandler?" (uddybende, hjem: Branding)
 * ----------------------------------------------------------------------------
 * Jf. docs/duf-manuskript-hvem-er-du.md (godkendt af Heidi 2026-11-29).
 * Ret teksterne her - motoren (js/engine/hvemErDuEngine.js) og skærmene
 * (js/engine/hvemErDuUi.js) skal ikke røres for at ændre ordlyd.
 *
 * Samme opbygning som Logo (js/data/logo.js): `BOBLER` er et objekt keyet på
 * boble-id, og filen er ren DATA (ingen funktioner). Hvor næste boble afhænger
 * af svar, står `next: null` og en kommentar om, hvor motoren afgør det
 * (customNext() i hvemErDuEngine.js).
 *
 * Fælles felter: id, modul, type, heading, paragraphs, nextButtonText, next.
 * Typer (én skærm-funktion hver i hvemErDuUi.js):
 *   text        - læseskærm
 *   choice      - ét valg (kort), evt. med `response` pr. valg
 *   multiChoice - flere valg; `eksklusiv: true` på et valg = "ingen af de andre"
 *   eftersyn    - tre ja/nej-spørgsmål (`spoergsmaal`); motoren giver svaret
 *   skriv       - tekstfelter (`fields`), evt. med startsætning og status-valg
 *
 * Valgfrie påhæng (virker på alle typer):
 *   guideLine + guideAvatar  - 💬-linje som guide-boble (js/components/guide.js)
 *   seOgsaa                  - { maal: <nøgle i js/data/seOgsaaMaal.js>, tekst }
 *   ideBank                  - idé-bank-hint: { tekst } (gemmes via js/storage/ideBank.js)
 *   boks                     - lille boks nederst: { paragraphs }
 *   eksempler                - liste af { navn, tekst } (fx fiktive behandlere)
 *
 * NYSTARTEDE: en boble kan have feltet `nystartet` med de felter, der skal
 * skiftes ud, når brugeren er nystartet (svaret `erfaring`, se
 * js/storage/brandingUdgangspunkt.js). Det er to udgaver af SAMME boble, ikke
 * to bobler. Et spørgsmål, et valg eller et felt kan også have sin egen
 * `nystartet`-tekst. Motoren lægger dem oven på i resolveContent().
 *
 * Brugerteksten må aldrig nævne modul- eller boblenumre, "vækstrum" eller
 * "vækstområde" (jf. CLAUDE.md og manuskriptet).
 * ----------------------------------------------------------------------------
 */

export const RUM_NAVN = "Hvem er du som behandler?";

/*---- Boble 1.1 vises som rummets velkomstskærm (som i Logo), ikke som en boble i rammen. `fraBranding` bruges, når brugeren kommer fra Brandings åbningsrum (?fra=velkommen-branding), hvor hun ikke svarede et klart ja til spørgsmålet om, hvad der driver hende ----*/
export const velkomst = {
    heading: "Hvem er du som behandler?",
    fraBranding: "Du nævnte, at det kan være svært at sætte ord på, hvad din praksis står for. Det er et godt sted at begynde. Her finder vi ordene frem sammen.",
    standard: "Velkommen. Her skal det handle om, hvorfor din praksis findes, hvad den står for, og hvordan den skal opleves. Du har måske allerede en fornemmelse af det, eller også er det stadig svært at sætte ord på. Begge dele er et fint sted at starte. Vi undersøger det sammen, så du ender med noget, du kan bruge. Der er ingen rigtige eller forkerte svar, og du bestemmer selv, hvor meget af dig selv du vil dele.",
    startKnap: "Lad os begynde",
    /*---- Ikke fra manuskriptet: vises, når hun kommer tilbage til et rum, hun er gået ud af undervejs (svarene gemmes efter hver boble) ----*/
    genoptag: {
        tekst: "Velkommen tilbage. Dine svar fra sidst er gemt, så du kan fortsætte, hvor du slap. Starter du forfra, bliver svarene fra sidst slettet.",
        fortsaetKnap: "Fortsæt, hvor jeg slap",
        forfraKnap: "Start forfra"
    }
};

/*---- Exit-bekræftelsen ("Gå ud"-døren). Svarene gemmes undervejs, så teksten siger, at de er gemt - medmindre hun har slået browserlagring fra ----*/
export const udgang = {
    heading: "Vil du gå ud af Hvem er du som behandler?",
    gemt: "Dine svar indtil nu er gemt i din browser, så du kan fortsætte, hvor du slap, næste gang.",
    ikkeGemt: "Du har slået gemning i browseren fra, så dine svar bliver ikke gemt, hvis du går ud nu.",
    bliv: "Bliv i rummet",
    gaaUd: "Ja, gå ud"
};

/*---- Modulernes titler til navigationslinjerne (js/components/rumRamme.js). Ingen af modulerne har et fast antal bobler, fordi de forgrener sig ----*/
export const moduler = [
    { titel: "Hvorfor din praksis findes" },
    { titel: "Find dit hvorfor" },
    { titel: "Dine værdier" },
    { titel: "Praksissens brandpersonlighed" },
    { titel: "Selektiv med kritik" },
    { titel: "Prøv det af" },
    { titel: "Ind i din brandguide" }
];

/*---- Status for why, værdier og brandpersonlighed - fælles ordlyd (jf. "Status" i manuskriptets "Det, rummet husker") ----*/
export const MARKERING = {
    afklaret: { id: "afklaret", text: "Det føles rigtigt" },
    hypotese: { id: "hypotese", text: "Det er et første bud" }
};

export const BOBLER = {

    /*---- Modul 1 — Hvorfor din praksis findes (alle) ----*/

    "1.2": {
        id: "1.2", modul: 1, type: "multiChoice",
        heading: "Hvad har du hørt?",
        paragraphs: [
            "Når man skal sætte ord på, hvorfor man gør det, man gør, og hvad man står for, følger der tit nogle forestillinger med. Nogle af dem kan gøre opgaven større og tungere, end den behøver at være. Genkender du nogen af dem? Vælg dem, der ringer en klokke."
        ],
        options: [
            { id: "storHistorie", text: "Min grund til at være behandler skal være en stor, gribende historie" },
            { id: "etRigtigt", text: "Der findes ét rigtigt svar, og jeg skal finde det" },
            { id: "bareHjaelpe", text: "Jeg vil jo bare gerne hjælpe – det burde være nok" },
            { id: "paeneOrd", text: "Værdier er pæne ord, man skriver på hjemmesiden" },
            { id: "ingen", text: "Ingen af dem, jeg vil bare i gang", eksklusiv: true }
        ],
        answerKey: "myter",
        nextButtonText: "Vis mig",
        next: null /* motoren viser kun de myte-bobler (1.3-*), hun har valgt, og går så til 1.4 */
    },
    "1.3-storHistorie": {
        id: "1.3-storHistorie", modul: 1, type: "text",
        heading: "\"Min grund til at være behandler skal være en stor, gribende historie\"",
        paragraphs: [
            "Dit hvorfor behøver ikke være en dramatisk historie. For mange er det noget stille: en nysgerrighed, kærlighed til håndværket eller ønsket om at arbejde på sin egen måde. Det er lige så ægte – og lettere at leve op til i hverdagen."
        ],
        nextButtonText: "Videre",
        next: null /* styret af myte-køen */
    },
    "1.3-etRigtigt": {
        id: "1.3-etRigtigt", modul: 1, type: "text",
        heading: "\"Der findes ét rigtigt svar\"",
        paragraphs: [
            "Der er ikke ét rigtigt hvorfor, der ligger og venter på at blive fundet. Du kan have flere ting, der driver dig, og de tæller alle sammen. Det, du skriver her, gælder nu. Det må gerne vokse med dig."
        ],
        nextButtonText: "Videre",
        next: null
    },
    "1.3-bareHjaelpe": {
        id: "1.3-bareHjaelpe", modul: 1, type: "text",
        heading: "\"Jeg vil jo bare gerne hjælpe\"",
        paragraphs: [
            "At ville hjælpe er et fint udgangspunkt. Det vil bare næsten alle behandlere. Det interessante er, hvad der ligger under – og det graver vi lidt i om lidt."
        ],
        nextButtonText: "Videre",
        next: null
    },
    "1.3-paeneOrd": {
        id: "1.3-paeneOrd", modul: 1, type: "text",
        heading: "\"Værdier er pæne ord\"",
        paragraphs: [
            "Gode værdier er mere end pynt. De hjælper dig med at vælge: hvad du siger ja til, og hvad du siger nej til. Det er den slags, vi arbejder med her."
        ],
        nextButtonText: "Videre",
        next: null
    },
    "1.4": {
        id: "1.4", modul: 1, type: "text",
        heading: "Hvad, hvordan og hvorfor",
        paragraphs: [
            "Hvorfor gør du egentlig det, du gør? Det lyder som et enkelt spørgsmål, men det kan være overraskende svært at svare på. Mange siger \"fordi jeg gerne vil hjælpe\" – og det er et fint sted at begynde. Her er et enkelt billede, der kan hjælpe dig lidt dybere ned. Din praksis kan beskrives i tre lag:"
        ],
        list: [
            "<strong>Hvad</strong> du gør: fx zoneterapi, kranio-sakral terapi eller massage. Det er det, de fleste skriver om først.",
            "<strong>Hvordan</strong> du gør det: din måde, din metode, det særlige ved at komme hos dig.",
            "<strong>Hvorfor</strong> du gør det: det, der driver dig, og som er med til at præge den måde, du driver din praksis på. Det er ofte det sværeste at sætte ord på."
        ],
        /*---- Lille linje lige under de tre lag. Den eneste brugertekst, hvor ordet "why" må stå (Heidi 2026-11-29) ----*/
        listeNote: "Billedet kommer fra forfatteren Simon Sinek, som kalder det \"why\". Vi kalder det bare dit hvorfor.",
        afterList: "Når du bliver mere bevidst om dit hvorfor, kan det blive lettere at sætte ord på resten. Derfor begynder vi der. Bagefter kigger vi på dine værdier, og på hvordan din praksis skal opleves.",
        boks: {
            paragraphs: ["Vi arbejder med din <em>praksis</em>, med dig som afsender – ikke med dit private liv. Du behøver ikke dele mere, end du har lyst til."]
        },
        guideLine: "Du skal ikke finde på noget. Vi tager udgangspunkt i det, du allerede ved, og undervejs må det gerne tage form.",
        guideAvatar: "Heidi",
        nextButtonText: "Hvor står jeg?",
        next: "1.5"
    },
    "1.5": {
        id: "1.5", modul: 1, type: "multiChoice",
        heading: "Hvad har du allerede?",
        paragraphs: [
            "Nogle har allerede skrevet noget af det her ned, andre har det kun i maven. Begge dele er et fint sted at starte. Hvad har du allerede sat ord på – så du kan skrive det ned her og bruge det som udgangspunkt?"
        ],
        /*---- Valgenes id'er styrer eftersyn eller hele vejen i Modul 2-4 (vejFor() i hvemErDuEngine.js) - ret ikke id'erne, kun teksterne ----*/
        options: [
            { id: "why", text: "Hvorfor min praksis findes" },
            { id: "vaerdier", text: "Mine værdier" },
            { id: "personlighed", text: "Hvordan min praksis skal opleves" },
            { id: "ingen", text: "Ingen af dem endnu – eller kun inderst inde", eksklusiv: true }
        ],
        /*---- Svaret skifter med antallet af valg (motoren vælger i multiRespons()). Vises først, når hun har trykket på noget ----*/
        responser: {
            ingen: "Så tager vi det hele fra begyndelsen, i små bidder. Du kan holde pause, når du vil, og komme tilbage.",
            nogle: "Godt. Det, du allerede har, tjekker vi kort, så du ikke laver arbejdet to gange. Resten tager vi i ro og mag.",
            alle: "Så er du godt på vej. Vi tager et kort eftersyn af det hele og ser, om det holder, når du skal bruge det i praksis."
        },
        answerKey: "harAllerede",
        nextButtonText: "Videre",
        next: null /* motoren: 1.6, hvis erfaring ikke er kendt; ellers 2E.1 (why valgt) eller 2.1 */
    },
    "1.6": {
        id: "1.6", modul: 1, type: "choice",
        heading: "Har du allerede klienter?",
        paragraphs: ["Et sidste spørgsmål, inden vi går i gang. Har du allerede klienter?"],
        /*---- Id'erne er værdierne i `erfaring` (js/storage/brandingUdgangspunkt.js) - ret ikke id'erne ----*/
        options: [
            {
                id: "klienter", text: "Ja",
                response: "Godt. Så kan du hente mange af dine svar fra det, du har oplevet sammen med dine klienter."
            },
            {
                id: "nystartet", text: "Jeg er lige startet, eller er stadig ved at lære faget",
                response: "Så henter du dine svar fra andre steder: det, du har lært – på en uddannelse, et kursus eller på egen hånd –, dine øvebehandlinger, de gange du selv har været klient, og det arbejdsliv, du kommer fra. Det er lige så gyldigt. Det, du skriver, bliver et første bud, som tager form, når klienterne kommer – og du kan altid komme tilbage og justere."
            }
        ],
        seOgsaa: { maal: "velkommen-branding", tekst: "Hvor du står med din praksis, og hvad det betyder for resten af dit arbejde med branding." },
        /*---- Intet er valgt på forhånd. Har hun et gemt svar (js/storage/brandingUdgangspunkt.js), står det valgt med denne linje ----*/
        tidligereSvar: "Du har svaret tidligere. Du kan ændre det her.",
        answerKey: "erfaring",
        nextButtonText: "Lad os gå i gang",
        next: null /* motoren: 2E.1 (why valgt i 1.5) eller 2.1 */
    },

    /*---- Modul 2 — Find dit hvorfor. Vej: Eftersyn (why valgt i 1.5) ----*/

    "2E.1": {
        id: "2E.1", modul: 2, type: "skriv",
        heading: "Skriv dit hvorfor her",
        paragraphs: ["Skriv dit hvorfor, som du har det nu. Det må gerne være i stikord, og det behøver ikke være pænt."],
        fields: [{ id: "why", rows: 4 }],
        kraeverTekst: true,
        answerKey: "why",
        nextButtonText: "Lad os kigge på det",
        next: "2E.2"
    },
    "2E.2": {
        id: "2E.2", modul: 2, type: "eftersyn",
        heading: "Holder det?",
        paragraphs: ["Tre små spørgsmål. Svar ærligt – det er kun dig, der ser det."],
        /*---- Id'erne er felterne i `whyEftersyn` ----*/
        spoergsmaal: [
            { id: "merEndHjaelpe", tekst: "Siger det noget mere konkret end, at jeg gerne vil hjælpe?" },
            { id: "kanGenkendes", tekst: "Kan jeg genkende det i den måde, jeg driver min praksis på?", nystartet: "Kan jeg se det for mig i den praksis, jeg er ved at bygge op?" },
            { id: "kanSigesHoejt", tekst: "Føles det ærligt og naturligt, når jeg læser det?" }
        ],
        /*---- Svaret, når alle spørgsmål er besvaret. Knappernes id'er bruges i customNext() og applySideEffects() i motoren ----*/
        responser: {
            alleJa: {
                tekst: "Så har du et hvorfor, der kan bruges. Vi gemmer det, som det er.",
                knapper: [{ id: "videre", text: "Videre" }]
            },
            nogleNej: {
                tekst: "Det er helt normalt. Et hvorfor, der er skrevet for et stykke tid siden, kan godt have brug for et kig. Vil du arbejde lidt med det, eller er det godt nok for nu?",
                knapper: [
                    { id: "arbejd", text: "Ja, lad os arbejde med det" },
                    { id: "godtNok", text: "Det er godt nok for nu" }
                ]
            }
        },
        answerKey: "whyEftersyn",
        next: null /* motoren: alle ja → 2.6 (afklaret); "arbejd" → 2.2 i eftersyns-udgave; "godtNok" → 2.6 (hypotese) */
    },

    /*---- Modul 2 — Vej: Hele vejen ----*/

    "2.1": {
        id: "2.1", modul: 2, type: "text",
        heading: "Hvad driver dig?",
        paragraphs: [
            "Vi starter ikke med at skrive et hvorfor. Vi starter med at kigge på din praksis, på det, du har gjort, og det, du mærker. Svarene kommer ofte frem, når man kigger tilbage på konkrete øjeblikke frem for at tænke stort. Lad os prøve."
        ],
        nystartet: {
            paragraphs: [
                "Vi starter ikke med at skrive et hvorfor. Vi starter med at kigge på det, du har oplevet og mærket på vejen hertil – mens du har lært faget, i dine øvebehandlinger, som klient selv eller i dit tidligere arbejdsliv. Svarene kommer ofte frem, når man kigger på konkrete øjeblikke frem for at tænke stort. Lad os prøve."
            ]
        },
        nextButtonText: "Vis mig spørgsmålene",
        next: "2.2"
    },
    "2.2": {
        id: "2.2", modul: 2, type: "multiChoice",
        heading: "Vælg dine spørgsmål",
        paragraphs: [
            "Her er fire spørgsmål, der kan hjælpe dig med at finde frem til, hvad der driver din praksis. Vælg gerne to eller tre, der vækker noget i dig. Du må også vælge dem alle – eller nøjes med ét, hvis det er dér, du finder noget vigtigt."
        ],
        /*---- Eftersyns-udgaven: når hun kommer fra "Ja, lad os arbejde med det" efter tjekket af sit why (motoren vælger i resolveContent()) ----*/
        paragraphsEftersyn: [
            "Vi tager udgangspunkt i det, du allerede har skrevet. Du behøver ikke begynde forfra. Vælg et eller flere af spørgsmålene her, og brug dem til at undersøge, om der er noget, du vil tilføje, ændre eller sige anderledes."
        ],
        /*---- Id'erne er felterne i `whySvar` og navnene på spørgsmålsboblerne (2.3-<id>) ----*/
        options: [
            { id: "startede", text: "Hvad fik dig i gang?", nystartet: "Hvad fik dig til at vælge det her fag?" },
            { id: "oejeblikke", text: "Hvornår i en behandling giver det allermest mening for dig?", nystartet: "Hvornår har du mærket, at det her er det rigtige for dig?" },
            { id: "utaalmodig", text: "Hvad i din branche gør dig utålmodig?" },
            { id: "skabe", text: "Hvad vil du gerne være med til at skabe?" }
        ],
        minValg: 1,
        answerKey: "whySpoergsmaal",
        nextButtonText: "Lad os begynde",
        next: null /* motoren viser kun de spørgsmålsbobler (2.3-*), hun har valgt, og går så til 2.4 */
    },
    "2.3-startede": {
        id: "2.3-startede", modul: 2, type: "skriv",
        heading: "Hvad fik dig i gang?",
        paragraphs: [
            "Tænk tilbage på dengang, du begyndte. Var det en oplevelse, en person, en nysgerrighed – eller noget helt fjerde? Du bestemmer selv, hvor meget af din historie du tager med. Et par ord er nok."
        ],
        fields: [{ id: "startede", rows: 4, startsaetning: "Jeg begyndte, fordi …", nystartet: { startsaetning: "Jeg valgte det, fordi …" } }],
        nystartet: {
            heading: "Hvad fik dig til at vælge det her fag?",
            paragraphs: [
                "Tænk tilbage på dengang, du valgte at blive behandler. Var det en oplevelse, en person, en nysgerrighed – eller noget helt fjerde? Du bestemmer selv, hvor meget af din historie du tager med. Et par ord er nok."
            ]
        },
        answerKey: "whySvar", flet: true,
        nextButtonText: "Videre",
        next: null /* styret af spørgsmåls-køen */
    },
    "2.3-oejeblikke": {
        id: "2.3-oejeblikke", modul: 2, type: "skriv",
        heading: "Hvornår giver det mest mening?",
        paragraphs: [
            "Tænk på en behandling, hvor du gik derfra og tænkte: <em>det er derfor, jeg gør det her.</em> Hvad skete der? Hvad var det, der gjorde det så meningsfuldt?"
        ],
        fields: [{ id: "oejeblikke", rows: 4, startsaetning: "Det giver mest mening, når …", nystartet: { startsaetning: "Jeg mærkede det, da …" } }],
        nystartet: {
            heading: "Hvornår har du mærket, at det her er det rigtige for dig?",
            paragraphs: [
                "Tænk på en øvebehandling, en dag hvor du lærte noget nyt om faget, eller en gang, du selv var klient, hvor du tænkte: <em>sådan vil jeg gøre det.</em> Hvad skete der? Hvad var det, der gjorde det så rigtigt?"
            ]
        },
        answerKey: "whySvar", flet: true,
        nextButtonText: "Videre",
        next: null
    },
    "2.3-utaalmodig": {
        id: "2.3-utaalmodig", modul: 2, type: "skriv",
        heading: "Hvad gør dig utålmodig?",
        paragraphs: [
            "Det, der gør dig utålmodig, kan nogle gange pege på noget, der betyder meget for dig. Er der noget i din branche – en tone, en måde at gøre tingene på, noget der mangler – som får dig til at tænke: <em>det kan gøres bedre?</em>"
        ],
        fields: [{ id: "utaalmodig", rows: 4, startsaetning: "Jeg bliver utålmodig, når …" }],
        nystartet: {
            paragraphs: [
                "Det, der gør dig utålmodig, kan nogle gange pege på noget, der betyder meget for dig. Er der noget i din branche – noget, du har mødt, mens du lærte faget, som klient selv eller bare set udefra – som får dig til at tænke: <em>det kan gøres bedre?</em>"
            ]
        },
        answerKey: "whySvar", flet: true,
        nextButtonText: "Videre",
        next: null
    },
    "2.3-skabe": {
        id: "2.3-skabe", modul: 2, type: "skriv",
        heading: "Hvad vil du skabe?",
        paragraphs: [
            "Forestil dig, at din praksis har fungeret i fem år. Hvad har den været med til at skabe – for dine klienter, for dig, eller for den måde, folk tænker om dit fag?"
        ],
        fields: [{ id: "skabe", rows: 4, startsaetning: "Jeg vil gerne være med til at …" }],
        answerKey: "whySvar", flet: true,
        nextButtonText: "Videre",
        next: null
    },
    "2.4": {
        id: "2.4", modul: 2, type: "skriv",
        heading: "Det har du skrevet",
        paragraphs: [
            "Læs det igennem i ro. Er der noget, der går igen? Et ord, en følelse, en retning? Skriv de ting ned, der driver dig – ét til tre. Det kan være ét ord eller en kort sætning. Dine drivkræfter må gerne være forskellige og behøver ikke passe sammen til én fortælling. De tæller alle sammen."
        ],
        /*---- Tre korte felter; de udfyldte gemmes som listen `drivkraefter` (`liste: true`) ----*/
        fields: [
            { id: "drivkraft1", label: "Drivkraft", kort: true },
            { id: "drivkraft2", label: "Drivkraft", kort: true },
            { id: "drivkraft3", label: "Drivkraft", kort: true }
        ],
        hjaelpelinje: "Fx \"jeg elsker mit fag\", \"jeg vil gerne bestemme over min egen arbejdsdag\" eller \"jeg savner en roligere tilgang i branchen\".",
        kraeverTekst: true,
        liste: true,
        ideBank: { tekst: "Var der et ord her, du gerne vil huske til et navn eller en overskrift? Læg det i idé-banken." },
        answerKey: "drivkraefter",
        nextButtonText: "Lad os samle det",
        next: "2.5"
    },
    "2.5": {
        id: "2.5", modul: 2, type: "skriv",
        heading: "Dit foreløbige hvorfor",
        paragraphs: [
            "Nu samler vi det i et par sætninger. Det er ikke en livsmission, du skal kunne forsvare resten af livet. Det er en formulering af det, der driver din praksis nu, og den må gerne være lidt ru i kanten. Du behøver heller ikke presse det hele ind i én sætning: dine drivkræfter bliver gemt, så nuancerne ikke forsvinder.",
            "Her er nogle eksempler fra behandlere, vi har fundet på, så du kan se, hvor forskellige de kan være:"
        ],
        eksempler: [
            { navn: "Lise, zoneterapeut", tekst: "\"Min praksis findes, fordi jeg tror på, at alle har brug for et sted at lande. Jeg vil gerne skabe et sted, hvor mine klienter kan få den oplevelse.\"" },
            { navn: "Ahmed, massør", tekst: "\"Jeg arbejder med det, jeg gør, fordi jeg elsker håndværket, og fordi jeg synes, kropsbehandling skal være ligetil og uden mystik.\"" },
            { navn: "Birthe, kranio-sakral terapeut", tekst: "\"Jeg arbejder med kranio-sakral terapi, fordi jeg holder af det stille og nærværende arbejde med mennesker. Jeg vil gerne være med til at give plads til en anden måde at møde kroppen på.\"" },
            { navn: "Camilla, akupunktør", tekst: "\"Jeg har min praksis, fordi jeg holder af at fordybe mig i mit fag og gerne vil have friheden til at tilrettelægge mit arbejde på min egen måde.\"" }
        ],
        afterEksempler: "Lån gerne en startsætning, men ikke indholdet. Dit hvorfor skal lyde som dig.",
        fields: [{ id: "why", rows: 4 }],
        /*---- Knapper, der sætter en startsætning ind i feltet. Frivillige ----*/
        startsaetningKnapper: ["Min praksis findes, fordi …", "Jeg arbejder med det, jeg gør, fordi …", "Jeg vil gerne være med til at …"],
        kraeverTekst: true,
        markering: {
            answerKey: "whyMarkering",
            responser: {
                afklaret: "Godt. Så har du noget at holde dine valg op imod.",
                hypotese: "Det er helt fint. Et første bud, du kan arbejde videre med, er mere værd end en formulering, du aldrig får skrevet. Du kan altid komme tilbage og rette det."
            },
            /*---- Tilføjes under begge svar, når hun er nystartet ----*/
            nystartetTillaeg: "Når dine første klienter kommer, så kig på det igen. Det er der, du finder ud af, om det holder – og det er helt i orden, hvis det ændrer sig."
        },
        guideLine: "Det behøver ikke være færdigt. Det skal bare være dit.",
        guideAvatar: "Heidi",
        answerKey: "why",
        nextButtonText: "Gem mit hvorfor",
        next: "2.6"
    },
    "2.6": {
        id: "2.6", modul: 2, type: "text",
        heading: "Hvor dit hvorfor peger hen",
        paragraphs: [
            "Dit hvorfor peger ofte i en retning. Måske mod en bestemt måde at arbejde på, eller mod noget, du gerne vil sige til verden. Det er der, din metode og dit budskab begynder – og dem arbejder vi med et andet sted, når du er klar. Lige nu er det nok at vide, at hvorfor'et er på plads."
        ],
        seOgsaa: { maal: "vaerdi-og-plads", tekst: "Hvordan dit hvorfor bliver til en metode, et budskab og et svar på \"hvorfor dig?\"." },
        ideBank: { tekst: "Fik du en tanke om en metode eller et budskab? Læg den i idé-banken, så venter den på dig." },
        nextButtonText: "Videre til dine værdier",
        next: null /* motoren: 3E.1 (værdier valgt i 1.5) eller 3.1 */
    }
};


/*---- Etiketter til opsamlinger (recap), som motoren bygger ----*/
export const RECAP = {
    why: "Dit hvorfor",
    drivkraefter: "Dine drivkræfter",
    ja: "Ja",
    nej: "Nej"
};
