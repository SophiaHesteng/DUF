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
 *   ordKort     - ord, der vælges til og fra, plus "Mit eget ord" (3.2, 4.2)
 *   udvalg      - vælg mellem `min` og `max` af de ord, hun har valgt (3.3, 4.3)
 *   samling     - hendes værdier eller træk som kort, plus status-valg (3.6, 4.6)
 *   rolleTjek   - "Kan du være det?" med fjern / beskriv igen (4.5)
 *
 * GENTAGNE BOBLER: en boble med `gentages: "vaerdier"` (3.4) eller
 * `gentages: "personlighed"` (4.4) vises én gang pr. værdi/træk. Motoren
 * giver dem id'erne "3.4-0", "3.4-1" ... og sætter navnet ind, hvor der står
 * {navn}.
 *
 * MANUSKRIPTETS NUMRE: boble-id'et er som regel det samme som i manuskriptet
 * ("3.5", "2E.2"). Hvor de er forskellige, står `manuskriptId` (fx
 * "1.3-etRigtigt" er "1.3b"). Gentagne bobler får et bogstav pr. nummer
 * ("3.4-1" er "3.4b"). Bruges af testtilstanden (?test=1, se
 * js/components/testTilstand.js).
 *
 * Flere valgfrie felter på "skriv":
 *   eksempel  - { tekst, kunFoerste } et eksempel, der kan foldes ud
 *   springOver - { tekst, somKnap } et lille link (eller en knap), der går videre uden at udfylde
 *   kraeverTekst - "Videre" er grå, til der står noget i mindst ét felt
 *   tidTilAtTaenke - { foerste, naeste } en linje før teksten: `foerste` i den
 *               første gentagne boble, `naeste` i resten (3.4)
 *   eksempelPrVaerdi - { egetOrd, egetOrdLinje } eksemplet findes i
 *               VAERDI_EKSEMPLER ud fra værdiens navn (3.4)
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
        manuskriptId: "1.3a",
        heading: "\"Min grund til at være behandler skal være en stor, gribende historie\"",
        paragraphs: [
            "Dit hvorfor behøver ikke være en dramatisk historie. For mange er det noget stille: en nysgerrighed, kærlighed til håndværket eller ønsket om at arbejde på sin egen måde. Det er lige så ægte – og lettere at leve op til i hverdagen."
        ],
        nextButtonText: "Videre",
        next: null /* styret af myte-køen */
    },
    "1.3-etRigtigt": {
        id: "1.3-etRigtigt", modul: 1, type: "text",
        manuskriptId: "1.3b",
        heading: "\"Der findes ét rigtigt svar\"",
        paragraphs: [
            "Der er ikke ét rigtigt hvorfor, der ligger og venter på at blive fundet. Du kan have flere ting, der driver dig, og de tæller alle sammen. Det, du skriver her, gælder nu. Det må gerne vokse med dig."
        ],
        nextButtonText: "Videre",
        next: null
    },
    "1.3-bareHjaelpe": {
        id: "1.3-bareHjaelpe", modul: 1, type: "text",
        manuskriptId: "1.3c",
        heading: "\"Jeg vil jo bare gerne hjælpe\"",
        paragraphs: [
            "At ville hjælpe er et fint udgangspunkt. Det vil bare næsten alle behandlere. Det interessante er, hvad der ligger under – og det graver vi lidt i om lidt."
        ],
        nextButtonText: "Videre",
        next: null
    },
    "1.3-paeneOrd": {
        id: "1.3-paeneOrd", modul: 1, type: "text",
        manuskriptId: "1.3d",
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
        manuskriptId: "2.3a",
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
        manuskriptId: "2.3b",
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
        manuskriptId: "2.3c",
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
        manuskriptId: "2.3d",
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
    },

    /*---- Modul 3 — Dine værdier. Vej: Eftersyn (værdier valgt i 1.5) ----*/

    "3E.1": {
        id: "3E.1", modul: 3, type: "skriv",
        heading: "Skriv dine værdier her",
        paragraphs: ["Skriv de værdier, du allerede arbejder ud fra. Et ord eller en kort sætning for hver er nok."],
        /*---- Op til syv felter. Flere end fem er tilladt her; 3E.2 tager fat på det ----*/
        fields: [
            { id: "vaerdi1", label: "Værdi", kort: true },
            { id: "vaerdi2", label: "Værdi", kort: true },
            { id: "vaerdi3", label: "Værdi", kort: true },
            { id: "vaerdi4", label: "Værdi", kort: true },
            { id: "vaerdi5", label: "Værdi", kort: true },
            { id: "vaerdi6", label: "Værdi", kort: true },
            { id: "vaerdi7", label: "Værdi", kort: true }
        ],
        kraeverTekst: true,
        liste: true,
        answerKey: "vaerdiNavne",
        nextButtonText: "Lad os kigge på dem",
        next: "3E.2"
    },
    "3E.2": {
        id: "3E.2", modul: 3, type: "eftersyn",
        heading: "Kan de bruges?",
        paragraphs: ["Tre små spørgsmål om dine værdier som helhed."],
        /*---- Id'erne er felterne i `vaerdiEftersyn` ----*/
        spoergsmaal: [
            { id: "betydning", tekst: "Ved jeg, hvad hver af dem betyder for min praksis – ikke bare som ord?" },
            { id: "klientOplever", tekst: "Kan jeg pege på, hvordan en klient oplever dem, når hun er hos mig?", nystartet: "Kan jeg beskrive, hvad en klient skal kunne mærke af dem?" },
            { id: "hjulpetValg", tekst: "Har de hjulpet mig med at sige ja eller nej til noget?", nystartet: "Har de hjulpet mig med at vælge noget til eller fra, fx mens jeg har bygget min praksis op?" }
        ],
        /*---- Tre udfald (motoren vælger i eftersynRespons()). Knappernes id'er bruges i customNext() og applySideEffects() ----*/
        responser: {
            alleJa: {
                tekst: "Så har du værdier, der er i brug. Du kender dem godt – vil du også skrive, hvad de betyder for dig, så det står i din brandguide?",
                knapper: [
                    { id: "skrivInd", text: "Ja, lad mig skrive det ind" },
                    { id: "gemNavne", text: "Gem bare navnene" }
                ]
            },
            /*---- Tre gange ja, men flere end fem værdier ----*/
            alleJaMange: {
                tekst: "Dine værdier virker. Der er bare mange af dem, og det kan gøre dem sværere at prioritere efter. Vil du vælge de 3–5 vigtigste?",
                knapper: [
                    { id: "prioriter", text: "Ja, lad os prioritere" },
                    { id: "beholdAlle", text: "Nej, de bliver alle sammen" }
                ]
            },
            nogleNej: {
                tekst: "Det er helt almindeligt. Mange har gode værdier, de aldrig har haft tid til at fylde ud. Vil du arbejde lidt med dem?",
                knapper: [
                    { id: "fyldUd", text: "Ja, lad os fylde dem ud" },
                    { id: "godtNok", text: "Det er godt nok for nu" }
                ]
            }
        },
        answerKey: "vaerdiEftersyn",
        next: null /* motoren: skrivInd → 3.4; gemNavne/beholdAlle/godtNok → 3.5; prioriter → 3.3; fyldUd → 3.3 (flere end fem) eller 3.4 */
    },

    /*---- Modul 3 — Vej: Hele vejen ----*/

    "3.1": {
        id: "3.1", modul: 3, type: "text",
        heading: "Værdier, der kan bruges",
        paragraphs: [
            "En værdi er noget, din praksis står på. Ikke et ord, der lyder godt, men noget, du kan mærke, når du skal vælge. Derfor tager vi det i tre trin: først finder du de ord, der siger dig noget, så vælger du de vigtigste, og til sidst fylder du dem ud, så de kan bruges i hverdagen."
        ],
        nextButtonText: "Vis mig ordene",
        next: "3.2"
    },
    "3.2": {
        id: "3.2", modul: 3, type: "ordKort",
        heading: "Hvilke ord siger dig noget?",
        paragraphs: [
            "Her er en række ord, som mange behandlere bruger om deres praksis. Tryk på dem, der siger dig noget. Vælg så mange, du vil – vi sorterer bagefter. Mangler du et ord, så skriv det selv."
        ],
        /*---- Værdi-ordene. Ret, tilføj eller fjern ord her (Heidi 2026-11-27: listen skal ligge i datafilen) ----*/
        ord: ["nærvær", "tryghed", "ro", "ærlighed", "faglighed", "grundighed", "enkelhed", "respekt", "ligeværd", "omsorg", "nysgerrighed", "mod", "frihed", "fordybelse", "humor", "glæde", "åbenhed", "tillid", "ansvar", "kvalitet", "tilgængelighed", "fællesskab", "balance", "naturlighed"],
        egetOrd: "Mit eget ord",
        /*---- Den lille, grå linje, når hun har valgt et af de ord, mange bruger ----*/
        almindeligeOrd: ["nærvær", "tryghed", "omsorg"],
        almindeligLinje: "Det er helt fint at vælge et ord, mange andre også bruger. Det, der gør det til dit, er det, du fylder i det om lidt.",
        /*---- Færre end `anbefaletMin` ord: svaret og de to knapper, når hun trykker "Videre". {antal} erstattes med antallet ----*/
        anbefaletMin: 3,
        faerre: {
            tekst: "Du har valgt {antal}. Vi anbefaler tre til fem, så du har lidt at vælge imellem, når det bliver svært. Vil du kigge efter et par ord mere, eller fortsætte med dem, du har?",
            kigMere: "Jeg kigger lidt mere",
            fortsaet: "Jeg fortsætter med dem, jeg har"
        },
        answerKey: "vaerdiKort",
        nextButtonText: "Videre",
        next: null /* motoren: flere end fem → 3.3; ellers 3.4 (én boble pr. værdi) */
    },
    "3.3": {
        id: "3.3", modul: 3, type: "udvalg",
        heading: "De vigtigste",
        paragraphs: [
            "Nu skal vi ned på 3–5. Forestil dig, at du står over for en svær beslutning i din praksis. Måske et samarbejde, der lyder spændende, men ikke helt føles rigtigt. Hvilke værdier vil du helst kunne se tilbage på og vide, at du ikke gik på kompromis med? Vælg dem."
        ],
        /*---- Eftersyns-udgaven: når hun kommer fra tjekket af sine egne værdier (motoren vælger i resolveContent()) ----*/
        paragraphsEftersyn: [
            "Samme øvelse: forestil dig en svær beslutning i din praksis. Hvilke af dine værdier vil du helst kunne se tilbage på og vide, at du holdt fast i? Vælg 3–5."
        ],
        min: 3,
        max: 5,
        /*---- Vises, hvis hun prøver at vælge et sjette ----*/
        maxBesked: "Det er svært at vælge fra. De andre ord forsvinder ikke – de er stadig en del af dig. Vi vælger bare dem, du vil lade dine beslutninger hvile på.",
        answerKey: "vaerdiUdvalg",
        nextButtonText: "Det er dem",
        next: null /* motoren: 3.4 (én boble pr. valgt værdi) */
    },
    /*---- ÉN boble pr. værdi: motoren laver "3.4-0", "3.4-1" ... ud fra hendes værdier (`gentages`). {navn} erstattes med værdiens navn. Eksemplet til netop den værdi står i VAERDI_EKSEMPLER nedenfor; idé-bank-hintet vises kun i den sidste ----*/
    "3.4": {
        id: "3.4", modul: 3, type: "skriv", gentages: "vaerdier",
        heading: "{navn}",
        /*---- Tid til at tænke (Heidi 2026-11-30): den lange tekst i den første værdi-boble, én linje i de næste. Står før "Tre spørgsmål til ..." ----*/
        tidTilAtTaenke: {
            foerste: "Tag dig god tid her. Det er ikke en prøve, og ingen venter på svaret. Læs spørgsmålene, kig på eksemplet, og mærk efter, hvad værdien faktisk betyder for dig – ikke hvad der lyder rigtigt. Det er helt i orden at gå en tur, sove på det og komme tilbage. Dine svar bliver gemt undervejs.",
            naeste: "Tag den tid, du har brug for."
        },
        paragraphs: ["Tre spørgsmål til <strong>{navn}</strong>. Korte svar er nok."],
        /*---- Eksemplet findes af motoren ud fra værdiens navn (VAERDI_EKSEMPLER). Har hun skrevet sit eget ord, vises `egetOrd` (Lises "ro") med linjen `egetOrdLinje` over ----*/
        eksempelPrVaerdi: {
            egetOrd: "ro",
            egetOrdLinje: "Sådan kunne en anden behandler fylde sin værdi ud."
        },
        /*---- "Videre" er grå, til hun har skrevet i mindst ét felt (Heidi 2026-11-30). Uden tekst er "Jeg springer denne over for nu" vejen videre ----*/
        kraeverTekst: true,
        fields: [
            { id: "betydning", rows: 3, label: "Hvad betyder det for dig og din praksis?", startsaetning: "For mig betyder {navn} …" },
            {
                id: "handling", rows: 3, label: "Hvordan kan det ses i det, du gør – hvad oplever klienten?", startsaetning: "Klienten mærker det ved, at …",
                nystartet: { label: "Hvordan skal det kunne ses – hvad skal klienten kunne mærke?", startsaetning: "Klienten skal kunne mærke det ved, at …" }
            },
            {
                id: "valg", rows: 3, label: "Hvad betyder det for dine valg – hvad vælger du til og fra?", startsaetning: "Derfor vælger jeg … og siger nej til …",
                nystartet: { startsaetning: "Derfor vil jeg vælge … og sige nej til …" }
            }
        ],
        /*---- Det lille link: værdien gemmes som hypotese uden udfyldning ----*/
        springOver: { tekst: "Jeg springer denne over for nu" },
        ideBank: { kunSidste: true, tekst: "Var der et ord, der dukkede op undervejs? Læg det i idé-banken – det kan blive til en overskrift eller en del af et navn." },
        nextButtonText: "Videre",
        next: null /* styret af værdi-køen: næste værdi, eller 3.5 efter den sidste (eller tilbage til 3.6, hvis hun kom derfra for at rette) */
    },
    "3.5": {
        id: "3.5", modul: 3, type: "skriv",
        heading: "Og det, din praksis ikke skal forbindes med",
        paragraphs: [
            "Nogle gange er det lettere at sige, hvad man <em>ikke</em> vil være. Er der noget, du ikke vil have, at din praksis bliver forbundet med? Det kan være en bestemt tone, et løfte, en måde at sælge på eller noget helt fjerde. Det er helt frivilligt, men det kan blive nyttigt senere."
        ],
        fields: [
            { id: "ikkeForbindes1", kort: true, startsaetning: "Min praksis skal ikke forbindes med …" },
            { id: "ikkeForbindes2", kort: true, startsaetning: "Min praksis skal ikke forbindes med …" },
            { id: "ikkeForbindes3", kort: true, startsaetning: "Min praksis skal ikke forbindes med …" }
        ],
        liste: true,
        springOver: { tekst: "Spring over", somKnap: true },
        answerKey: "ikkeForbindes",
        nextButtonText: "Videre",
        next: "3.6"
    },
    "3.6": {
        id: "3.6", modul: 3, type: "samling", samler: "vaerdier",
        heading: "Dine værdier",
        paragraphs: ["Her er de værdier, din praksis står på lige nu. Hvordan føles de?"],
        /*---- Hun kan trykke "Ret" på et kort og rette netop den værdi; bagefter kommer hun tilbage hertil (hop med retur) ----*/
        kanRettes: true,
        retKnap: "Ret",
        /*---- Står på et kort, hvor uddybningen mangler (eftersyn med "Gem bare navnene", eller en værdi, hun sprang over). Roligt, ikke som en fejl ----*/
        manglerTekst: "Uddybningen kan skrives ind senere.",
        markering: {
            answerKey: "vaerdiMarkering",
            responser: {
                afklaret: "Godt. Næste gang du står med en beslutning, har du noget at holde den op imod.",
                hypotese: "Fint. Du finder ud af, om de holder, når du bruger dem. Det kommer vi til om lidt."
            },
            nystartetTillaeg: "Dine værdier bliver for alvor prøvet af, når du får dine første klienter. Kig på dem igen til den tid."
        },
        guideLine: "En værdi bliver virkelig stærk, når den også kan ses i de ting, du gør.",
        guideAvatar: "Sophia",
        seOgsaa: { maal: "hvem-kan-du-hjaelpe", tekst: "Dine værdier kan pege på, hvem du helst vil arbejde med." },
        nextButtonText: "Videre",
        next: null /* motoren: 4E.1 ("Hvordan min praksis skal opleves" valgt i 1.5) eller 4.1 */
    },

    /*---- Modul 4 — Praksissens brandpersonlighed. Vej: Eftersyn (personlighed valgt i 1.5) ----*/

    "4E.1": {
        id: "4E.1", modul: 4, type: "skriv",
        heading: "Skriv det her",
        paragraphs: ["Hvordan skal din praksis opleves? Skriv de ord, du allerede bruger – fx \"rolig\", \"ligetil\" eller \"faglig\"."],
        fields: [
            { id: "traek1", label: "Træk", kort: true },
            { id: "traek2", label: "Træk", kort: true },
            { id: "traek3", label: "Træk", kort: true },
            { id: "traek4", label: "Træk", kort: true },
            { id: "traek5", label: "Træk", kort: true }
        ],
        kraeverTekst: true,
        liste: true,
        answerKey: "traekNavne",
        nextButtonText: "Lad os kigge på dem",
        next: "4E.2"
    },
    "4E.2": {
        id: "4E.2", modul: 4, type: "eftersyn",
        heading: "Holder de?",
        paragraphs: ["Tre små spørgsmål."],
        /*---- Id'erne er felterne i `personlighedEftersyn`. Svaret på det første afgør, om hun får de fem måder at se på (4.2) ----*/
        spoergsmaal: [
            { id: "passer", tekst: "Passer de til min praksis – og ikke bare til det, der lyder godt?" },
            { id: "ikkeSaadan", tekst: "Ved jeg, hvad hvert træk ikke må blive til (fx at rolig ikke bliver kedelig)?" },
            { id: "udenRolle", tekst: "Kan jeg være sådan i min praksis uden at spille en rolle?" }
        ],
        responser: {
            alleJa: {
                tekst: "Så ved du, hvordan din praksis skal opleves. Vil du også skrive \"sådan / ikke sådan\" ind for hvert træk, så det står i din brandguide?",
                knapper: [
                    { id: "skrivInd", text: "Ja, lad mig skrive det ind" },
                    { id: "gemTraek", text: "Gem bare trækkene" }
                ]
            },
            /*---- Nej til det første. "Videre"-knappens tekst er ikke fra manuskriptet ----*/
            passerIkke: {
                tekst: "Så kan det være en hjælp at se, hvilke andre måder en praksis kan opleves på.",
                knapper: [
                    { id: "andre", text: "Videre" },
                    { id: "godtNok", text: "Det er godt nok for nu" }
                ]
            },
            /*---- Ja til det første, nej til det andet og/eller tredje. "Videre"-knappens tekst er ikke fra manuskriptet ----*/
            fyldUd: {
                tekst: "Trækkene passer, de skal bare fyldes lidt ud.",
                knapper: [
                    { id: "fyldUd", text: "Videre" },
                    { id: "godtNok", text: "Det er godt nok for nu" }
                ]
            }
        },
        answerKey: "personlighedEftersyn",
        next: null /* motoren: skrivInd/fyldUd → 4.4; gemTraek/godtNok → 4.6; andre → 4.2 med hendes træk valgt */
    },

    /*---- Modul 4 — Vej: Hele vejen ----*/

    "4.1": {
        id: "4.1", modul: 4, type: "text",
        heading: "Din praksis er ikke dit privatliv",
        paragraphs: [
            "Nu skal det handle om, hvordan din praksis skal opleves. Hvordan klienten har det, når hun læser din hjemmeside, skriver til dig eller sidder i dit rum. Det kalder man praksissens <em>brandpersonlighed</em>.",
            "Det lyder måske, som om du skal finde på en personlighed eller spille en rolle. Det skal du ikke. Din praksis behøver heller ikke være en kopi af dig. En stille behandler kan sagtens have en praksis, der opleves varm, rolig og jordnær. En meget udadvendt behandler kan have en praksis, der opleves grundig og tryg. Det handler om at blive bevidst om, hvordan du vil have, at din praksis opleves – og så vise det på en måde, der føles naturlig for dig."
        ],
        nextButtonText: "Vis mig eksempler",
        next: "4.2"
    },
    "4.2": {
        id: "4.2", modul: 4, type: "ordKort",
        heading: "Fem måder en praksis kan opleves på",
        paragraphs: [
            "Der er mere end én rigtig måde at være behandler på. Her er fem måder, en praksis kan opleves på. Du skal ikke vælge én af dem. Kig dem igennem, og tryk på de træk, der passer til <em>din</em> praksis – også selvom de kommer fra forskellige steder."
        ],
        /*---- De fem kort og deres træk. Ret dem her (Heidi 2026-11-27). Bygger på Jennifer Aakers fem dimensioner, som ikke nævnes for brugeren. "Smuk og forfinet" testes; alternativet er "Sanselig og omhyggelig" ----*/
        grupper: [
            { titel: "Varm og ægte", tekst: "Den praksis, hvor man føler sig velkommen fra første besked. Ærlig, imødekommende og uden facade.", ord: ["varm", "ærlig", "jordnær", "imødekommende", "hjemlig"] },
            { titel: "Faglig og tryg", tekst: "Den praksis, hvor man har tillid til, at behandleren ved, hvad hun gør. Grundig og rolig.", ord: ["faglig", "grundig", "pålidelig", "rolig", "klar"] },
            { titel: "Levende og modig", tekst: "Den praksis, der tør gå nye veje og smitter med sin energi.", ord: ["nysgerrig", "inspirerende", "modig", "frisk", "legende"] },
            { titel: "Smuk og forfinet", tekst: "Den praksis, hvor alt er tænkt igennem, og hvor man føler sig forkælet.", ord: ["æstetisk", "blid", "elegant", "omhyggelig", "stilfuld"] },
            { titel: "Ligetil og robust", tekst: "Den praksis uden dikkedarer, hvor man ved, hvad man får.", ord: ["ligetil", "praktisk", "direkte", "naturnær", "stærk"] }
        ],
        egetOrd: "Mit eget ord",
        hjaelpelinje: "Vælg det, der passer til din praksis – ikke det, der lyder mest attraktivt.",
        anbefaletMin: 3,
        faerre: {
            tekst: "Du har valgt {antal}. Vi anbefaler tre, men to ærlige træk er bedre end tre, hvor det sidste er valgt for at nå antallet. Vil du kigge lidt mere, eller fortsætte med dem, du har?",
            kigMere: "Jeg kigger lidt mere",
            fortsaet: "Jeg fortsætter med dem, jeg har"
        },
        answerKey: "personlighedTraek",
        nextButtonText: "Videre",
        next: null /* motoren: flere end fire → 4.3; ellers 4.4 (én boble pr. træk) */
    },
    "4.3": {
        id: "4.3", modul: 4, type: "udvalg",
        heading: "Tre eller fire træk",
        paragraphs: [
            "Lad os gøre det skarpere. Vælg de tre eller fire træk, som du allerhelst vil have, at en klient ville bruge om din praksis, hvis en veninde spurgte, hvordan det var."
        ],
        min: 3,
        max: 4,
        answerKey: "traekUdvalg",
        nextButtonText: "Det er dem",
        next: null /* motoren: 4.4 (én boble pr. træk) */
    },
    /*---- ÉN boble pr. træk, som 3.4 ("4.4-0", "4.4-1" ...). Eksemplet vises kun i den første ----*/
    "4.4": {
        id: "4.4", modul: 4, type: "skriv", gentages: "personlighed",
        heading: "{navn}",
        paragraphs: [
            "Ethvert træk kan skride lidt, hvis man ikke passer på. Rolig kan blive kedelig. Ligetil kan blive kort for hovedet. Derfor beskriver du både, hvordan det skal være – og hvordan det ikke skal være."
        ],
        eksempel: {
            kunFoerste: true,
            tekst: "Ahmed, massør, har valgt <strong>ligetil</strong>. <em>Sådan:</em> \"Klare priser, korte beskeder og ingen fremmedord.\" <em>Ikke sådan:</em> \"Kort for hovedet eller ligeglad.\""
        },
        fields: [
            { id: "saadan", rows: 2, label: "Sådan" },
            { id: "ikkeSaadan", rows: 2, label: "Ikke sådan" }
        ],
        /*---- Samme regel som 3.4 (Heidi 2026-11-30): "Videre" kræver mindst ét felt. Springer hun over, gemmes trækket uden "sådan / ikke sådan", og 4.6 viser `manglerTekst` ----*/
        kraeverTekst: true,
        springOver: { tekst: "Jeg springer dette over for nu" },
        nextButtonText: "Videre",
        next: null /* styret af træk-køen: næste træk, eller 4.5 efter det sidste (eller tilbage til 4.5, hvis hun kom derfra) */
    },
    "4.5": {
        id: "4.5", modul: 4, type: "rolleTjek",
        heading: "Kan du være det?",
        paragraphs: ["Et sidste tjek. Læs dine træk igennem. Kan du være sådan i din praksis uden at skulle spille en rolle?"],
        options: [
            { id: "ja", text: "Ja, det kan jeg" },
            { id: "rolle", text: "Et af trækkene føles som en rolle" }
        ],
        /*---- Når hun vælger "Et af trækkene føles som en rolle". Bliver der færre end tre træk tilbage, får hun samme valg som i 4.2 (motoren sender 4.2's `faerre` med) ----*/
        rolle: {
            spoergsmaal: "Det er godt, du mærker det. Hvilket af dem?",
            tekst: "Du kan fjerne det, eller du kan beskrive det på en måde, der passer bedre til dig.",
            fjern: "Fjern det",
            beskriv: "Beskriv det igen"
        },
        nextButtonText: "Videre",
        next: null /* motoren: ja → 4.6; "Beskriv det igen" → trækkets 4.4 og tilbage hertil; "Fjern det" → 4.5 igen (eller 4.2) */
    },
    "4.6": {
        id: "4.6", modul: 4, type: "samling", samler: "personlighed",
        heading: "Sådan skal din praksis opleves",
        paragraphs: [
            "Det her er din praksis' brandpersonlighed. Den er ikke noget, du skal spille. Den er en bevidsthed om, hvordan din praksis skal opleves, som du kan holde dine tekster, billeder og valg op imod. Også dine farver og billeder kan bygge videre på den."
        ],
        manglerTekst: "\"Sådan / ikke sådan\" kan skrives ind senere.",
        markering: {
            answerKey: "personlighedMarkering",
            nystartetTillaeg: "Det her er den praksis, du er ved at bygge. Når klienterne kommer, kan du mærke efter, om den opleves sådan – og justere, hvis den ikke gør."
        },
        guideLine: "Du skal ikke være en anden. Din praksis skal bare kunne mærkes.",
        guideAvatar: "Heidi",
        seOgsaa: { maal: "tone-of-voice", tekst: "Hvordan din brandpersonlighed bliver til ord, der lyder som din praksis." },
        ideBank: { tekst: "Er der et af dine træk, du gerne vil kunne se i et navn eller et slogan? Læg det i idé-banken." },
        nextButtonText: "Videre",
        next: "5.1" /* Modul 5 (Selektiv med kritik) - ikke bygget endnu, så motoren viser den midlertidige slutskærm */
    }
};


/*---- Eksempler til værdierne i 3.4 (manuskriptet: "Eksempler til værdierne"). Ét pr. ord i 3.2's `ord`, med samme stavning (små bogstaver), så motoren kan finde eksemplet ud fra værdiens navn. `hvem` er den fiktive behandler. Ingen af dem lover en virkning på helbred eller sygdom - gennemgås igen, når DUF's juridiske guideline er klar ----*/
export const VAERDI_EKSEMPLER = {
    "nærvær": { hvem: "Mette, massør", tekst: "Nærvær betyder, at jeg er helt til stede med den, der ligger på briksen. Klienten mærker det ved, at jeg ikke kigger på uret eller telefonen. Derfor har jeg altid lidt luft mellem to aftaler og siger nej til at have telefonen med ind i rummet." },
    "tryghed": { hvem: "Hanne, zoneterapeut", tekst: "Tryghed betyder, at ingen skal være i tvivl om, hvad der skal ske. Klienten mærker det ved, at jeg fortæller, hvad jeg gør, før jeg gør det. Derfor sender jeg en kort beskrivelse før første besøg og siger nej til overraskelser undervejs." },
    "ro": { hvem: "Lise, zoneterapeut", tekst: "Ro betyder, at ingen skal skynde sig hos mig. Klienten mærker det ved, at der altid er tid til at lande, før vi går i gang. Derfor booker jeg aldrig behandlinger tæt efter hinanden, og jeg siger nej til at have travle drop-in-dage." },
    "ærlighed": { hvem: "Jonas, kropsterapeut", tekst: "Ærlighed betyder, at jeg siger tingene, som de er. Klienten mærker det ved, at jeg også siger det, hvis jeg tror, en anden kan hjælpe bedre. Derfor henviser jeg gerne videre og siger nej til at love mere, end jeg kan holde." },
    "faglighed": { hvem: "Birthe, kranio-sakral terapeut", tekst: "Faglighed betyder, at jeg hele tiden lærer mere om mit fag. Klienten mærker det ved, at jeg kan forklare, hvad jeg gør og hvorfor. Derfor bruger jeg tid på kurser hvert år og siger nej til at tilbyde metoder, jeg ikke kender godt nok." },
    "grundighed": { hvem: "Kasper, massør", tekst: "Grundighed betyder, at jeg tager mig tid til at forstå, hvad klienten kommer med. Klienten mærker det ved en grundig snak før første behandling. Derfor varer første besøg længere og siger jeg nej til at springe snakken over." },
    "enkelhed": { hvem: "Ahmed, massør", tekst: "Enkelhed betyder, at det skal være let at komme hos mig. Klienten mærker det ved klare priser og en booking, der tager to minutter. Derfor har jeg få ydelser og siger nej til komplicerede pakker." },
    "respekt": { hvem: "Susanne, refleksolog", tekst: "Respekt betyder, at det altid er klienten, der bestemmer over sin egen krop. Klienten mærker det ved, at jeg spørger, før jeg ændrer noget. Derfor taler vi om grænser fra start, og jeg siger nej til at presse på." },
    "ligeværd": { hvem: "Anna, healer", tekst: "Ligeværd betyder, at jeg ikke er eksperten på klientens liv – det er hun. Klienten mærker det ved, at vi taler i øjenhøjde. Derfor spørger jeg mere, end jeg forklarer, og siger nej til at give gode råd, ingen har bedt om." },
    "omsorg": { hvem: "Gitte, zoneterapeut", tekst: "Omsorg betyder, at klienten skal føle sig taget godt imod. Klienten mærker det ved et varmt tæppe, en kop te og tid til at sige farvel. Derfor slutter jeg aldrig en behandling i hast og siger nej til at have ventetid i døren." },
    "nysgerrighed": { hvem: "Peter, akupunktør", tekst: "Nysgerrighed betyder, at jeg aldrig tror, jeg har set det hele. Klienten mærker det ved, at jeg spørger ind og lytter. Derfor skriver jeg noter efter hver gang og siger nej til at behandle alle efter samme skabelon." },
    "mod": { hvem: "Rikke, kropsterapeut", tekst: "Mod betyder, at jeg tør gøre tingene på min egen måde. Klienten mærker det ved, at jeg står ved min tilgang, også når den er anderledes. Derfor fortæller jeg åbent om min metode og siger nej til at gøre som alle andre bare for at passe ind." },
    "frihed": { hvem: "Camilla, akupunktør", tekst: "Frihed betyder, at jeg selv tilrettelægger min arbejdsdag. Klienten mærker det ved, at jeg har overskud, når hun kommer. Derfor har jeg faste dage uden klienter og siger nej til aftaler, der presser min kalender." },
    "fordybelse": { hvem: "Marianne, kranio-sakral terapeut", tekst: "Fordybelse betyder, at jeg går helt ind i mit håndværk. Klienten mærker det ved, at jeg er fuldt koncentreret om hende. Derfor tager jeg få klienter om dagen og siger nej til at fylde kalenderen helt op." },
    "humor": { hvem: "Lars, massør", tekst: "Humor betyder, at det må være let at komme hos mig. Klienten mærker det ved, at vi tit griner lidt, inden vi går i gang. Derfor er tonen afslappet, også på min hjemmeside, og jeg siger nej til at gøre det mere højtideligt, end det er." },
    "glæde": { hvem: "Sofie, zoneterapeut", tekst: "Glæde betyder, at jeg holder af mit arbejde, og at det må kunne mærkes. Klienten mærker det ved, at jeg glæder mig til at se hende. Derfor passer jeg på min energi og siger nej til flere behandlinger, end jeg kan give med glæde." },
    "åbenhed": { hvem: "Mads, healer", tekst: "Åbenhed betyder, at klienten altid ved, hvad hun får. Klienten mærker det ved, at jeg fortæller, hvad jeg gør, og hvad jeg ikke gør. Derfor står mine priser og min tilgang tydeligt på hjemmesiden, og jeg siger nej til skjulte tillæg." },
    "tillid": { hvem: "Helle, refleksolog", tekst: "Tillid betyder, at klienten kan regne med mig. Klienten mærker det ved, at jeg holder, hvad jeg siger, og at det, hun fortæller, bliver mellem os. Derfor møder jeg altid til tiden og siger nej til at aflyse i sidste øjeblik." },
    "ansvar": { hvem: "Thomas, kropsterapeut", tekst: "Ansvar betyder, at jeg kender mine grænser. Klienten mærker det ved, at jeg spørger ind til hendes situation og henviser til en læge, når det er det rigtige. Derfor er jeg tydelig om, hvad jeg kan og ikke kan, og siger nej til at love mere." },
    "kvalitet": { hvem: "Pia, massør", tekst: "Kvalitet betyder, at alt skal være i orden – fra rene håndklæder til den måde, jeg arbejder på. Klienten mærker det ved, at hun ikke skal tænke over noget. Derfor bruger jeg gode materialer og siger nej til at skære hjørner for at spare tid." },
    "tilgængelighed": { hvem: "Nadia, zoneterapeut", tekst: "Tilgængelighed betyder, at flere skal kunne komme hos mig. Klienten mærker det ved, at der er tider om aftenen og en klinik uden trapper. Derfor har jeg aftentider to dage om ugen og siger nej til et lokale, man skal kæmpe for at komme ind i." },
    "fællesskab": { hvem: "Ida, healer", tekst: "Fællesskab betyder, at ingen skal stå alene med det, de går med. Klienten mærker det ved, at jeg også holder små gruppeforløb. Derfor samler jeg mine klienter et par gange om året og siger nej til kun at tænke i enkelttimer." },
    "balance": { hvem: "Kirsten, akupunktør", tekst: "Balance betyder, at jeg også passer på mig selv. Klienten mærker det ved, at jeg er udhvilet og til stede. Derfor holder jeg fri i weekenderne og siger nej til at svare på beskeder sent om aftenen." },
    "naturlighed": { hvem: "Maja, zoneterapeut", tekst: "Naturlighed betyder, at alt skal være så enkelt og ægte som muligt. Klienten mærker det ved rolige farver, naturlige materialer og en uformel tone. Derfor bruger jeg duftfri olie og siger nej til at pynte mere på rummet, end det har brug for." }
};

/*---- Etiketter til opsamlinger (recap), som motoren bygger ----*/
export const RECAP = {
    why: "Dit hvorfor",
    drivkraefter: "Dine drivkræfter",
    vaerdier: "Dine værdier",
    traek: "Dine træk",
    ja: "Ja",
    nej: "Nej"
};

/*---- Små knaptekster, der ikke står i manuskriptet ----*/
export const SMAA_TEKSTER = {
    tilfoejOrd: "Tilføj",
    seEksempel: "Se et eksempel",
    /*---- Læses kun op af skærmlæsere, når "Videre" er grå på en skærm med felter (fx 3.4 og 4.4) ----*/
    videreKraeverTekst: "Skriv i mindst ét af felterne for at gå videre."
};
