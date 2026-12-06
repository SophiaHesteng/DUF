/*----------------------------------------------------------------------------
 * DUF — Indhold til rummet "Hvem kan du bedst hjælpe?" (uddybende, hjem:
 * Branding, rum-kode BRA-MAALGRUPPE-001, internt også kaldt "målgruppe")
 * ----------------------------------------------------------------------------
 * Jf. docs/duf-manuskript-maalgruppe.md (godkendt af Heidi 2026-12-04).
 * Ret teksterne her - motoren (js/engine/maalgruppeEngine.js) og skærmene
 * (js/engine/maalgruppeUi.js) skal ikke røres for at ændre ordlyd.
 *
 * Samme opbygning som Sådan lyder din praksis (js/data/saadanLyder.js):
 * `BOBLER` er et objekt keyet på boble-id, og filen er ren DATA (ingen
 * funktioner). Hvor næste boble afhænger af svar, står `next: null` og en
 * kommentar om, hvor motoren afgør det (customNext() i maalgruppeEngine.js).
 *
 * Typer (én skærm-funktion hver i maalgruppeUi.js). De fire første er de
 * samme skærme som i Hvem er du (genbrugt fra hvemErDuUi.js):
 *   text          - læseskærm
 *   choice        - ét valg (kort), evt. med `response` pr. valg
 *   eftersyn      - ja/nej-spørgsmål (`spoergsmaal`); motoren giver svaret
 *   skriv         - tekstfelter (`fields`)
 * Nye i dette rum:
 *   bange         - 1.7: ét felt + "Der er ingen", svaret skifter med det, hun gør
 *   kortFelter    - 2.2, 3.3: korte felter som små kort, der kan slettes (højst `max`)
 *   overlap       - 2.4: de tre cirkler, feltet "Det, der går igen" og ét valg
 *   tjek          - 4.2: to spørgsmål med "Ja" / "Ikke helt"; motoren giver svaret og knapperne
 *   skrivTilDem   - 4.4: én sætning; "Sådan vil jeg sige det" folder svaret ud på samme skærm
 *   lytteNotat    - 5.2: vælg 2-3 spørgsmål (+ "Mit eget") og print/kopiér/gem dem
 *   afstemning    - 5.3: et valgfrit spørgsmål med op til fire svarmuligheder
 *   spoergeskema  - 5.4: tjeklisten "Før du sender det ud" + op til fem spørgsmål
 *   del03         - 6.1: forhåndsvisning af del 03 · Målgruppe, markeringen og "Gem i min brandguide"
 *   biografiMaal  - 6.2: to linjer til biografien (valgfri)
 *   videre        - 6.3: den lille målskive, de andre rum og "Tilbage til Branding"
 *   vendTilbage   - V.1 (VEND_TILBAGE nederst): "Det har jeg hørt"
 *
 * MANUSKRIPTETS NUMRE: boble-id'et er det samme som i manuskriptet. Bruges af
 * testtilstanden (?test=1, se js/components/testTilstand.js).
 *
 * NYSTARTEDE: en boble kan have feltet `nystartet` med de felter, der skal
 * skiftes ud, når brugeren er nystartet (svaret `erfaring`, se
 * js/storage/brandingUdgangspunkt.js). Det er to udgaver af SAMME boble, ikke
 * to bobler. Et spørgsmål, et valg, et felt eller et punkt i en liste kan
 * også have sin egen `nystartet`-tekst. Motoren lægger dem oven på i
 * resolveContent().
 *
 * FIKTIVE EKSEMPLER: alle eksempler med et navn (fx Lise) er opdigtede og
 * står med mærkatet "Fiktivt eksempel" (klassen maal-fiktiv).
 *
 * INGEN OPLYSNINGER OM ENKELTPERSONER (DUF's juridiske retningslinjer, afsnit
 * 4): rummet har ingen felter pr. klient eller person - heller ikke skjulte.
 * Hun tænker de enkelte mennesker igennem for sig selv (2.1) og skriver kun
 * det, der går igen hos flere (2.2). Kort-felterne har en maks-længde
 * (KORT_MAKS), så de forbliver korte træk og ikke bliver til små historier om
 * én person. Hjælpelinjerne ved felterne siger det samme til hende.
 *
 * Valgfrie påhæng (virker på alle typer):
 *   guideLine + guideAvatar  - 💬-linje som guide-boble (js/components/guide.js)
 *   seOgsaa                  - { maal: <nøgle i js/data/seOgsaaMaal.js>, tekst }
 *   ideBank                  - idé-bank-hint: { tekst } (gemmes via js/storage/ideBank.js)
 *
 * Brugerteksten må aldrig nævne modul- eller boblenumre, "vækstrum" eller
 * "vækstområde" (jf. CLAUDE.md og manuskriptet).
 * ----------------------------------------------------------------------------
 */

export const RUM_NAVN = "Hvem kan du bedst hjælpe?";

/*---- Højst 80 tegn i et kort-felt (2.2, senere 3.3, 5.2 "Mit eget" og V.1). Hvorfor: se "INGEN OPLYSNINGER OM ENKELTPERSONER" øverst ----*/
export const KORT_MAKS = 80;

/*---- Boble 1.1 vises som rummets velkomstskærm (som i Sådan lyder), ikke som en boble i rammen. `fraBranding` bruges, når brugeren kommer fra Brandings åbningsrum (?fra=velkommen-branding), hvor hun svarede, at hendes praksis er for alle ----*/
export const velkomst = {
    heading: "Hvem kan du bedst hjælpe?",
    fraBranding: "Du svarede, at din praksis er for alle. Det er et af de mest almindelige svar, vi får – og det kommer et godt sted fra. Her finder vi ud af, hvem du helst vil tale til, uden at du skal lukke døren for nogen.",
    standard: "Velkommen. Her skal det handle om de mennesker, din praksis er der for. Ikke for at lukke nogen ude, men for at finde ud af, hvem du bedst kan hjælpe – og hvem du skal tale til, så de kan finde dig.",
    pauseLinje: "Du kan holde pause, når du vil, og komme tilbage. Det, du har lavet, bliver gemt.",
    startKnap: "Lad os begynde",
    /*---- Ikke fra manuskriptet: vises, når hun kommer tilbage til et rum, hun er gået ud af undervejs. Samme ordlyd som i de andre Branding-rum ----*/
    genoptag: {
        tekst: "Velkommen tilbage. Dine svar fra sidst er gemt, så du kan fortsætte, hvor du slap. Starter du forfra, bliver svarene fra sidst slettet.",
        fortsaetKnap: "Fortsæt, hvor jeg slap",
        forfraKnap: "Start forfra"
    }
};

/*---- Exit-bekræftelsen ("Gå ud"-døren) ----*/
export const udgang = {
    heading: "Vil du gå ud af Hvem kan du bedst hjælpe?",
    gemt: "Dine svar indtil nu er gemt i din browser, så du kan fortsætte, hvor du slap, næste gang.",
    ikkeGemt: "Du har slået gemning i browseren fra, så dine svar bliver ikke gemt, hvis du går ud nu.",
    bliv: "Bliv i rummet",
    gaaUd: "Ja, gå ud"
};

/*---- Modulernes titler til navigationslinjerne (js/components/rumRamme.js) ----*/
export const moduler = [
    { titel: "Men jeg kan jo hjælpe alle" },
    { titel: "Hvad har de til fælles?" },
    { titel: "Fra demografi til mennesker" },
    { titel: "Din primære målgruppe" },
    { titel: "Prøv dit bud af" },
    { titel: "Ind i din brandguide" }
];

/*---- Overskrifterne på opsamlinger, der vises øverst på en skærm ----*/
export const RECAP = {
    /*---- Eftersynet, der arbejder videre: hendes beskrivelse i en lille boks øverst i Modul 2-3 ----*/
    ditBud: "Dit bud",
    dinBeskrivelse: "Din beskrivelse",
    moenstre: "Det, du så gå igen",
    oenske: "Dem, du gerne vil hjælpe",
    /*---- 3.1-4.1: det, hun har fundet ----*/
    overlap: "Det, der går igen",
    overlapHverSin: "Det, du valgte at starte med",
    livet: "Hvor de er i livet",
    hverdag: "Det, der fylder i deres hverdag",
    oensker: "Det, de ønsker sig",
    soeger: "Det, de søger hos en behandler",
    ord: "Deres egne ord",
    formulering: "Dit bud på din målgruppe"
};

/*---- 1E.2 "Den er god nok for nu": ét punkt pr. nej-svar i `vendeTilbage[]` (aftalt med Heidi 2026-12-04). Nøglerne er spørgsmålenes id'er i 1E.2 - ret kun teksterne ----*/
export const VENDE_TILBAGE_TEKSTER = {
    mennesker: "Beskrive dem som mennesker i en situation",
    livssituation: "Beskrive deres livssituation og behov frem for en diagnose eller min metode",
    konkret: "Kunne se et konkret menneske for mig",
    bedsteMatch: "Mærke efter, om jeg er det bedste match – også fagligt",
    hoert: "Lytte efter, hvad de selv siger",
    hoertNystartet: "Finde ud af, hvad jeg vil lytte efter"
};

/*---- Små tekster, der ikke står i manuskriptet ----*/
export const SMAA_TEKSTER = {
    /*---- Læses kun op af skærmlæsere, når knappen er grå ----*/
    bangeKraever: "Skriv dem, du er bange for at lukke ude, eller tryk på \"Der er ingen\" for at gå videre.",
    kortFelterKraever: "Skriv mindst én ting, der går igen, eller brug linket under felterne for at gå videre.",
    overlapKraever: "Vælg et af de to svar for at gå videre.",
    ordKraever: "Skriv mindst ét ord eller én vending, eller tryk på \"Spring over\".",
    tjekKraever: "Svar på begge spørgsmål for at gå videre.",
    skrivTilDemKraever: "Skriv en sætning for at gå videre.",
    tilfoej: "Tilføj",
    /*---- Skærmlæser-tekst på et kort, der kan slettes ("Slet: mange står midt i et skifte") ----*/
    slet: "Slet",
    /*---- Når der står `max` kort, skjules feltet, og denne linje vises ----*/
    maxNaaet: "Du har skrevet fem. Slet et, hvis du vil skrive et andet.",
    /*---- Skærmlæser-tekst: hvor mange tegn der er tilbage i et kort-felt ----*/
    tegnTilbage: "tegn tilbage",
    /*---- 2.4: de tre cirklers titler. Står som tekst i grafikken, så budskabet ikke kun bæres af farver ----*/
    cirkelLyst: "Lyst",
    cirkelForstaar: "Forstår",
    cirkelStyrker: "Styrker",
    cirklerBeskrivelse: "Dine tre svar som tre cirkler, der overlapper. Det, der går igen, står i midten.",
    /*---- Målskiven (pladsholder, indtil Marcus' grafik er klar) ----*/
    maalskiveBeskrivelse: "En målskive. Hele skiven er alle, der kan komme hos dig. Ringene i midten er dem, du taler direkte til. Nogle pile rammer midten, andre rammer længere ude på skiven.",
    lytteNotatKraever: "Vælg mindst ét spørgsmål, eller skriv dit eget, for at gå videre.",
    markeringKraever: "Vælg, hvordan du vil markere din målgruppe, for at gemme.",
    ideBankLinje: "Du har {antal} ting i din idé-bank.",
    /*---- Den sidste knap i 3.1, 3.3 og 4.4, når hun er kommet dertil fra "Skriv det ind nu" i 6.1 ----*/
    tilbageTilBrandguide: "Tilbage til din brandguide"
};

export const BOBLER = {

    /*---- Modul 1 — Men jeg kan jo hjælpe alle (alle) ----*/

    "1.2": {
        id: "1.2", modul: 1, type: "choice",
        heading: "Hvor står du?",
        paragraphs: [
            "Nogle ved allerede, hvem de helst vil hjælpe, og har måske endda talt med dem. Andre har et bud, men er ikke helt sikre. Nogle har så mange bud, at de ikke kan vælge. Nogle tænker: jeg kan jo hjælpe alle. Og nogle tænker ærligt talt, at det her med målgrupper er noget, man kunne bruge sin tid bedre på. Hvor er du?"
        ],
        /*---- Id'erne er værdierne i `harMaalgruppe` og styrer eftersyn (lyttet, bud) eller hele vejen (flereBud, alle, spildAfTid) - ret kun teksterne ----*/
        options: [
            { id: "lyttet", text: "Jeg har en målgruppe, og jeg har lyttet til den", response: "Godt. Så tager vi et kort eftersyn af det, du har, så du ikke laver arbejdet to gange." },
            { id: "bud", text: "Jeg har et bud, men jeg er ikke helt sikker", response: "Godt. Et bud er et rigtig godt sted at starte. Vi kigger på det, du har, og finder ud af, om der mangler noget." },
            { id: "flereBud", text: "Jeg har flere bud og kan ikke vælge", response: "Det er faktisk et godt problem at have. Det betyder, at der er mange, du har lyst til at hjælpe. Vi skal bare finde ud af, hvor du er det bedste match." },
            { id: "alle", text: "Jeg kan jo hjælpe alle", response: "Så er du i godt selskab. Det er nok den sætning, vi hører oftest fra behandlere. Lad os kigge på den sammen." },
            { id: "spildAfTid", text: "Jeg kan ikke helt se, hvad jeg skal bruge en målgruppe til", response: "Tak for ærligheden. Det er der mange, der tænker – og din tid er dyrebar. Så lad os starte med det vigtigste: hvad du får ud af det." }
        ],
        answerKey: "harMaalgruppe",
        nextButtonText: "Videre",
        next: null /* motoren: spildAfTid → 1.2a; ellers 1.3, hvis erfaring ikke er kendt; ellers 1E.1 (lyttet, bud) eller 1.4 */
    },
    "1.2a": {
        id: "1.2a", modul: 1, type: "choice",
        heading: "Hvad får du ud af det?",
        paragraphs: [
            "Her er det ærlige svar: arbejdet med en målgruppe er ikke ekstra arbejde. Det er noget, der sparer dig arbejde senere.",
            "Når du har et bud på, hvem du taler til:"
        ],
        list: [
            "<strong>sparer du tid.</strong> Du bruger mindre tid på at finde ud af, hvad du skal skrive og fortælle – for du skriver til nogen, du kan se for dig, i stedet for at lede efter ord, der skal passe til alle.",
            "<strong>bliver du tydeligere.</strong> Det bliver lettere for de rigtige mennesker at forstå, at du er relevant for dem.",
            "<strong>får du en retning.</strong> Det bliver lettere at prioritere, hvad du vil bruge din tid og energi på i din praksis.",
            "<strong>får du et bedre grundlag for dine ydelser</strong> – fordi du ved mere om, hvad dem, du gerne vil hjælpe, søger."
        ],
        afterList: "Du skal ikke lukke nogen ude. Du skal bare bruge din tid og dine ord der, hvor de gør mest gavn.",
        /*---- Note fra manuskriptet: ingen løfter om flere klienter eller større omsætning ----*/
        options: [
            { id: "proev", text: "Okay, lad os prøve" },
            { id: "smaaBidder", text: "Jeg tager det i små bidder", response: "Det er helt fint. Du kan holde pause når som helst, og det, du har lavet, bliver gemt." }
        ],
        answerKey: "pointeValg",
        guideLine: "Den tid, du bruger her, får du igen, hver gang du skal skrive noget om din praksis.",
        guideAvatar: "Marcus",
        nextButtonText: "Videre",
        next: null /* motoren: 1.3, hvis erfaring ikke er kendt; ellers 1.4 */
    },
    "1.3": {
        id: "1.3", modul: 1, type: "choice",
        heading: "Har du allerede klienter?",
        paragraphs: ["Et lille spørgsmål, inden vi går i gang. Har du allerede klienter?"],
        /*---- Id'erne er værdierne i `erfaring` (js/storage/brandingUdgangspunkt.js) - ret ikke id'erne ----*/
        options: [
            { id: "klienter", text: "Ja", response: "Godt. Så har du allerede mennesker at kigge på, når vi leder efter mønstre." },
            { id: "nystartet", text: "Jeg er lige startet, eller er stadig ved at lære faget", response: "Så kigger vi et andet sted hen: på dem, du har øvet dig på, dem, der plejer at spørge dig til råds, og dem, du drømmer om at hjælpe. Det er lige så godt et udgangspunkt – og dit bud bliver skarpere, når dine klienter kommer." }
        ],
        /*---- Vises, når et svar er valgt på forhånd (hun har svaret og er gået tilbage hertil) ----*/
        tidligereSvar: "Du har svaret tidligere. Du kan ændre det her.",
        seOgsaa: { maal: "velkommen-branding", tekst: "Hvor du står med din praksis, og hvad det betyder for resten af dit arbejde med branding." },
        answerKey: "erfaring",
        nextButtonText: "Lad os gå i gang",
        next: null /* motoren: 1E.1 (lyttet, bud) eller 1.4 */
    },

    /*---- Vej: Eftersyn (hun har en målgruppe - lyttet til eller et bud) ----*/

    "1E.1": {
        id: "1E.1", modul: 1, type: "skriv",
        heading: "Skriv den her",
        paragraphs: ["Skriv din målgruppe, sådan som du ville beskrive den for en kollega. Det må gerne være stikord."],
        /*---- Bruges i stedet, når hun valgte "et bud" i 1.2 (motoren skifter i resolveContent()) ----*/
        paragraphsBud: ["Skriv dit bud, sådan som det er nu – også selvom du ikke er helt sikker. Stikord og halve sætninger er helt fint."],
        fields: [
            { id: "beskrivelse", label: "Min målgruppe", rows: 4 }
        ],
        hjaelpelinje: "Beskriv dem som en gruppe – ikke en bestemt klient.",
        kraeverTekst: true,
        answerKey: "maalgruppeEftersyn",
        nextButtonText: "Lad os kigge på den",
        next: "1E.2"
    },
    "1E.2": {
        id: "1E.2", modul: 1, type: "eftersyn",
        heading: "Holder den?",
        paragraphs: ["Fem små spørgsmål. Svar ærligt – det er kun dig, der ser det."],
        /*---- Id'erne er nøglerne i `maalgruppeEftersyn.svar` og i VENDE_TILBAGE_TEKSTER. Det sidste spørgsmål (hoert) har sin egen rolle i motoren: "kun det sidste nej" - ret kun teksterne ----*/
        spoergsmaal: [
            { id: "mennesker", tekst: "Er den beskrevet som mennesker i en bestemt situation – ikke kun en alder, et køn eller et postnummer?" },
            { id: "livssituation", tekst: "Handler den om deres livssituation og behov – ikke om en diagnose eller min metode?" },
            { id: "konkret", tekst: "Kan jeg se et konkret menneske for mig, når jeg læser den?" },
            { id: "bedsteMatch", tekst: "Er jeg det bedste match for dem – også fagligt?" },
            { id: "hoert", tekst: "Bygger den på noget, jeg har hørt dem sige – ikke kun på noget, jeg tror?", nystartet: "Ved jeg, hvad jeg vil lytte efter, når jeg møder dem?" }
        ],
        /*---- Svaret afgøres af motoren (eftersynRespons()), jf. manuskriptets tabel "Eftersynets udfald". Knappernes id'er bruges i customNext() - ret kun teksterne ----*/
        responser: {
            alleJa: {
                tekst: "Så har du allerede en målgruppe, der holder. Lad os prøve at skrive direkte til den.",
                knapper: [{ id: "videre", text: "Videre" }]
            },
            /*---- Erstatter "Så har du allerede en målgruppe, der holder." når hun valgte "et bud" i 1.2 ----*/
            alleJaBud: "Dit bud er mere færdigt, end du troede. Lad os prøve at skrive direkte til den.",
            kunHoertNej: {
                tekst: "Så har du en idé om, hvem de er, og hvad der fylder for dem. Det er et rigtig godt sted at være – og det betyder, at det er tid til at prøve idéen af. Tænk på den som en prototype: et første bud, du tester tidligt, før du bygger mere oven på den. Det behøver ikke være stort. En samtale, en lille afstemning eller et par spørgsmål kan fortælle dig meget. Vi viser dig hvordan om lidt.",
                knapper: [{ id: "videre", text: "Videre" }]
            },
            nogleNej: {
                tekst: "Det er helt almindeligt. De fleste beskrivelser mangler en lille del – og et bud er netop et bud. Vil du arbejde lidt med den, eller er den god nok for nu?",
                knapper: [
                    { id: "arbejd", text: "Ja, lad os arbejde med den" },
                    { id: "godtNok", text: "Den er god nok for nu" }
                ]
            }
        },
        answerKey: "eftersynSvar",
        next: null /* motoren: "arbejd" → 2.1; ellers → 4.4 */
    },

    /*---- Vej: Hele vejen ----*/

    "1.4": {
        id: "1.4", modul: 1, type: "text",
        heading: "Men jeg kan jo hjælpe alle",
        paragraphs: [
            "Den sætning hører vi tit. Og den er sand: du kan sikkert hjælpe mange forskellige mennesker. Det er derfor, det føles forkert at skulle vælge. For hvem skal du så sige nej til?",
            "Her er den gode nyhed: det skal du ikke. Din målgruppe handler ikke om, hvem du tager imod. Den handler om, hvem du taler til.",
            "Når du skriver på din hjemmeside, laver et opslag eller fortæller om din praksis, taler du til nogen. Spørgsmålet er bare, om du taler til alle på én gang – eller til nogen bestemte. Og når man taler til alle, er der sjældent nogen, der hører, at det er dem."
        ],
        /*---- Lille linje øverst, når hun kom via "Jeg kan ikke helt se, hvad jeg skal bruge en målgruppe til" ----*/
        spildAfTidLinje: "Det her er grunden til, at det lønner sig.",
        nextButtonText: "Vis mig, hvad du mener",
        next: "1.5"
    },
    "1.5": {
        id: "1.5", modul: 1, type: "text",
        heading: "Målskiven",
        /*---- Målskiven står over teksten (js/components/maalskive.js, pladsholder indtil Marcus' grafik er klar) ----*/
        maalskive: { pile: true },
        paragraphs: [
            "Forestil dig en målskive. Hele skiven er alle, der kan komme hos dig. De er velkomne, allesammen. Ringene i midten er dem, du taler direkte til: de mennesker, du er det bedste match for.",
            "Læg mærke til pilene. Også dem, der ikke rammer midten, rammer stadig skiven. Det er sådan, det fungerer i din praksis: du taler til nogen bestemte, og alle andre kan stadig finde vej til dig.",
            "For du kan godt hjælpe mange. Men at kunne hjælpe nogen er ikke det samme som at være det bedste match for dem. Der er nogle, hvor din erfaring, din forståelse og din lyst mødes. Det er dem, der står i midten."
        ],
        guideLine: "Du skal ikke vælge nogen fra. Du skal bare beslutte, hvem du taler til.",
        guideAvatar: "Heidi",
        nextButtonText: "Hvordan lyder det i praksis?",
        next: "1.6"
    },
    "1.6": {
        id: "1.6", modul: 1, type: "choice",
        heading: "Hvilken taler til dig?",
        paragraphs: ["Her er to små tekster fra den samme behandler. Læs dem begge. Hvilken af dem fik dig til at tænke \"det er mig\"?"],
        /*---- Lise er den samme fiktive zoneterapeut som i Sådan lyder din praksis. Teksterne beskriver situationen og hvad der sker i sessionen - ingen løfter om virkning (juridisk tjek 2026-12-03). Hold det sådan, hvis de justeres ----*/
        boks: {
            paragraphs: [
                "<span class=\"maal-fiktiv\">Fiktivt eksempel · Lise, zoneterapeut</span>",
                "<strong>Tekst 1:</strong> \"Hos mig kan man få zoneterapi. Behandlingerne er for alle, der ønsker mere ro og balance i hverdagen. Man er velkommen uanset alder og livssituation.\"",
                "<strong>Tekst 2:</strong> \"Kender du det, når børnene endelig sover, og hovedet stadig kører med madpakker, mails og alt det, du ikke nåede i dag? Hos mig får du en time, hvor ingen har brug for noget fra dig.\""
            ]
        },
        /*---- Kun første linje af svaret skifter (`forsteLinje`); resten (`faellesRespons`) står under alle tre. Motoren sætter dem sammen i resolveContent(). Id'erne gemmes i `duManValg` - ret kun teksterne ----*/
        options: [
            { id: "foerste", text: "Den første", forsteLinje: "Det er helt i orden – den er også venlig og ærlig." },
            { id: "anden", text: "Den anden", forsteLinje: "Det gør de fleste." },
            { id: "ingen", text: "Ingen af dem – jeg er ikke i målgruppen", forsteLinje: "Godt set. Så mærkede du, at den anden taler til nogen bestemte – og at det ikke er dig. Det er netop pointen." }
        ],
        faellesRespons: [
            "Læg mærke til, hvad der sker i den anden tekst. Den skriver \"du\" i stedet for \"man\", og det gør den personlig. Men det, der virkelig rammer, er, at hun kan genkende sin egen aften. Det kan Lise kun skrive, fordi hun har et bud på, hvem hun taler til.",
            "Og ingen bliver lukket ude. En mand uden børn, hvis hoved heller aldrig slukker, kan sagtens genkende sig selv og booke en tid.",
            "Lises målgruppe er bare ét eksempel. Din kan se helt anderledes ud – det vigtige er, at du kan se dem for dig.",
            "Den første tekst er ikke forkert. Den er bare så bred, at ingen føler, den handler om dem. Ligner din egen tekst den første? Så er du langt fra den eneste – og det er nemt at ændre, når du har et bud på, hvem du skriver til."
        ],
        seOgsaa: { maal: "saadan-lyder-din-praksis", tekst: "Hvordan din praksis lyder, når du skriver – også hvornår du skriver \"du\"." },
        answerKey: "duManValg",
        nextButtonText: "Videre",
        next: "1.7"
    },
    "1.7": {
        id: "1.7", modul: 1, type: "bange",
        heading: "Hvem er du bange for at afvise?",
        paragraphs: ["Et lille spørgsmål, før vi går videre. Når du tænker på at vælge en målgruppe, er der så nogen, du er bange for at lukke ude? Skriv dem ned. Så kigger vi på dem igen, når du har et bud på din målgruppe."],
        feltLabel: "Dem, jeg er bange for at lukke ude",
        hjaelpelinje: "Skriv en type menneske eller en situation – fx \"ældre\", \"mænd\", \"dem, der bare vil slappe af\" – ikke en bestemt person.",
        ingenKnap: "Der er ingen",
        responser: {
            skrevet: "Tak, fordi du satte ord på det. Vi tager dem med – og du vil se, at de stadig står på skiven.",
            ingen: "Så meget desto bedre. Så kan vi gå direkte i gang."
        },
        answerKey: "bangeForAtAfvise",
        nextButtonText: "Lad os finde dem, du bedst kan hjælpe",
        next: "2.1"
    },

    /*---- Modul 2 — Hvad har de til fælles? (hele vejen + eftersyn, der arbejder videre) ----*/

    "2.1": {
        id: "2.1", modul: 2, type: "text",
        heading: "Tænk dem igennem",
        paragraphs: [
            "Det falder os mennesker naturligt at se mønstre. Det skal vi bruge nu.",
            "Tænk på fem til ti af dine klienter. Gerne nogle af dem, hvor det gav rigtig god mening at hjælpe – men ikke kun dem. Gå dem igennem én ad gangen, i tankerne eller på et stykke papir ved siden af dig. Her er nogle ting, du kan kigge efter:"
        ],
        list: [
            { tekst: "Hvor er de i livet lige nu?" },
            { tekst: "Hvad fylder i deres hverdag?" },
            { tekst: "Hvad søgte de hos dig?", nystartet: "Hvad tror du, de ville søge hos dig?" },
            { tekst: "Hvad laver de, og hvor bor de?" },
            { tekst: "Hvordan fandt de dig?", nystartet: "Hvordan kender du dem?" }
        ],
        /*---- Skærmen har INGEN felter: hun tænker de enkelte mennesker igennem for sig selv. Se "INGEN OPLYSNINGER OM ENKELTPERSONER" øverst ----*/
        boks: { paragraphs: ["Du skal ikke skrive noget om den enkelte her. Det er deres historier, og de bliver hos dig. Her skal du kun bruge det, der går igen."] },
        nystartet: {
            paragraphs: [
                "Det falder os mennesker naturligt at se mønstre. Det skal vi bruge nu – også selvom du ikke har klienter endnu.",
                "Tænk på fem til ti mennesker: dem, du har øvet dig på, dem, der plejer at spørge dig til råds, og dem, du drømmer om at kunne hjælpe. Gå dem igennem én ad gangen, i tankerne eller på et stykke papir ved siden af dig. Her er nogle ting, du kan kigge efter:"
            ]
        },
        nextButtonText: "Jeg har tænkt dem igennem",
        next: null /* motoren: 2.2 - eller 2.4, når hun kommer fra eftersynet og arbejder videre */
    },
    "2.2": {
        id: "2.2", modul: 2, type: "kortFelter",
        heading: "Hvad går igen?",
        paragraphs: ["Kig nu på dem samlet. Er der noget, der går igen hos flere af dem? Skriv det her."],
        feltLabel: "Det, der går igen",
        max: 5,
        hjaelpelinje: "fx \"mange står midt i et skifte i deres arbejdsliv\", \"flere er meget fysisk aktive i fritiden\", \"de fleste har fundet mig via en, de kender\".",
        hjaelpelinjeUnder: "Skriv det, der gælder for flere – ikke noget om en bestemt person. Har du kun få klienter, eller er de i en meget særlig situation, så skriv det helt overordnet, så ingen kan genkendes.",
        /*---- Det lille link under felterne. Har klienter: "Jeg kan ikke se et mønster". Nystartet: "Jeg har et ønske …", som også viser feltet `oenskeFelt` ----*/
        ingenMoenster: {
            link: "Jeg kan ikke se et mønster",
            respons: "Det er helt almindeligt, især hvis du har mange forskellige klienter. Så lader vi tre spørgsmål pege i stedet."
        },
        responsKort: "Godt. Det er råmaterialet til din målgruppe. Og demografi – alder, job, hvor de bor – må gerne være en del af det. Det må bare ikke være det eneste.",
        nystartet: {
            ingenMoenster: {
                link: "Jeg har et ønske, men ikke et mønster endnu",
                oenskeFelt: "Hvem vil du gerne hjælpe?",
                respons: "Det er et helt legitimt sted at starte. Du skal ikke opfinde et mønster, du ikke har grundlag for. Et ønske er en god første hypotese – og den bliver skarpere, når du begynder at møde dem."
            }
        },
        nextButtonText: "Videre",
        next: "2.3"
    },
    "2.3": {
        id: "2.3", modul: 2, type: "skriv",
        heading: "Tre spørgsmål, der lyder ens",
        paragraphs: ["Her er tre spørgsmål, der lyder ens, men ikke er det. Svar kort på hvert af dem – et par ord er nok. De behøver ikke give samme svar."],
        /*---- Kun hvis hun har værdier fra Hvem er du: en lille boks med dem (motoren sætter dem ind ved {vaerdier}) ----*/
        vaerdiBoks: "Dine værdier: {vaerdier}. De kan pege på, hvem du helst vil arbejde med.",
        /*---- Id'erne er nøglerne i `treSpoergsmaal` og bruges af cirklerne i 2.4 - ret kun teksterne ----*/
        fields: [
            { id: "lyst", label: "Hvem har jeg lyst til at arbejde med?", kort: true },
            { id: "forstaar", label: "Hvem oplever jeg, at jeg forstår godt?", nystartet: "Hvem tror jeg, jeg forstår godt?", kort: true },
            { id: "styrker", label: "Hvor kommer mine styrker bedst i spil?", kort: true }
        ],
        hjaelpelinje: "Beskriv typer af mennesker eller situationer – ikke bestemte personer.",
        kraeverTekst: true,
        /*---- Kun hvis hun ikke har været i Hvem er du (motoren fjerner det ellers) ----*/
        seOgsaa: { maal: "hvem-er-du", tekst: "Dine værdier og din brandpersonlighed – de kan pege på, hvem du helst vil arbejde med." },
        answerKey: "treSpoergsmaal",
        nextButtonText: "Hvor mødes de?",
        next: "2.4"
    },
    "2.4": {
        id: "2.4", modul: 2, type: "overlap",
        heading: "Hvor mødes de?",
        paragraphs: [
            "Kig på dine tre svar. Er der nogen, der går igen i dem alle – eller i to af dem? Det er der, din målgruppe gemmer sig.",
            "Læg mærke til, at de tre ikke er det samme. De klienter, du bedst kan lide, eller som giver dig mest energi, er ikke altid dem, du hjælper bedst – og omvendt. Begge dele tæller. Det er bare godt at vide, hvilken én af dem du kigger på."
        ],
        /*---- Tilføjes, når hun er nystartet, eller når hun skrev et ønske i 2.2 ----*/
        oenskeTillaeg: "Og en ting mere: har du selv stået i den situation, du gerne vil hjælpe andre med, giver det dig en særlig forståelse. Men forståelse er ikke det samme som faglige kompetencer. Spørg dig selv, om det, du har lært, også passer til det, de søger.",
        feltLabel: "Det, der går igen",
        /*---- Feltets overskrift, når hun vælger "De peger i hver sin retning" ----*/
        feltLabelHverSin: "Det, jeg vælger at starte med",
        /*---- Id'erne gemmes i `overlapSvar` - ret kun teksterne ----*/
        options: [
            { id: "overlap", text: "Jeg kan se et overlap", response: ["Så har du fundet midten af din målskive – i hvert fald dit første bud på den. Den skal vi sætte ord på om lidt."] },
            {
                id: "hverSinRetning",
                text: "De peger i hver sin retning",
                response: [
                    "Det sker, og det er ikke en fejl. Vores anbefaling er, at du går med dine naturlige styrker og evner – det, du er god til uden at skulle anstrenge dig – frem for den vej, der ser smartest ud. Det er tit der, du gør den største forskel – og der, du holder længst.",
                    "Det betyder ikke, at du kun må vælge det, du allerede kan. Det, du gerne vil udvikle dig inden for, hører også med – det står bare stærkest, når det bygger på det, du er god til.",
                    "Kig på dine svar igen med det i tankerne, og vælg, hvor du vil starte. Du kan altid justere senere."
                ]
            }
        ],
        guideLine: "Et mønster er ikke noget, du skal opfinde. Det er noget, du får øje på.",
        guideAvatar: "Sophia",
        answerKey: "overlapSvar",
        nextButtonText: "Videre",
        next: "3.1"
    },

    /*---- Modul 3 — Fra demografi til mennesker (hele vejen + eftersyn, der arbejder videre) ----*/

    "3.1": {
        id: "3.1", modul: 3, type: "skriv",
        heading: "Mennesker, ikke kasser",
        paragraphs: [
            "Når man taler om målgrupper, ender man let med noget, der ligner et skema: en aldersgruppe, et køn, en by. Det er ikke forkert, men det er svært at skrive til. For hvem er de egentlig?",
            "Prøv i stedet at se dem som mennesker i en situation. Se forskellen:"
        ],
        /*---- Eksemplet er bevidst valgt uden for DUF's egen målgruppe, så det ikke bliver en skabelon ----*/
        boks: {
            paragraphs: [
                "<span class=\"maal-fiktiv\">Fiktivt eksempel</span>",
                "<strong>Som et skema:</strong> Mænd og kvinder, 60–70 år.",
                "<strong>Som mennesker:</strong> Nypensionerede, der savner en ny rytme i hverdagen og tid til noget, der er deres eget.",
                "Den anden kan du se for dig. Dem kan du skrive til."
            ]
        },
        /*---- Id'erne er nøglerne i `mennesker` - ret kun teksterne. Et par ord i hvert felt om gruppen; ingen felter pr. person ----*/
        fields: [
            { id: "livet", label: "Hvor er de i livet?", kort: true },
            { id: "hverdag", label: "Hvad fylder i deres hverdag?", kort: true },
            { id: "oensker", label: "Hvad ønsker de sig?", kort: true },
            { id: "soeger", label: "Hvad søger de hos en behandler – og hvad får dem til at vælge én frem for en anden?", nystartet: "Hvad tror du, de søger hos en behandler?", kort: true }
        ],
        hjaelpelinje: "Beskriv dem som en gruppe. Et par ord i hvert felt er nok.",
        kraeverTekst: true,
        /*---- Når hun kommer fra "Ja, jeg vil skrive det om" i 3.2 (hop med retur): linjen øverst og knappen ----*/
        omskriv: {
            linje: "Prøv at beskrive den situation, de står i – hvordan deres hverdag ser ud, og hvad de savner – frem for diagnosen eller metoden.",
            nextButtonText: "Nu er det en situation"
        },
        answerKey: "mennesker",
        nextButtonText: "Videre",
        next: "3.2"
    },
    "3.2": {
        id: "3.2", modul: 3, type: "choice",
        heading: "Situation, ikke diagnose",
        paragraphs: [
            "Når man skal beskrive dem, man hjælper, er det nærliggende at bruge en diagnose eller sin egen metode. \"Kvinder med stress.\" \"Dem, der vil have zoneterapi.\" Men begge dele siger mere om fagets ord end om de mennesker, du taler til.",
            "En situation er lettere at genkende sig selv i. Det er de færreste, der går rundt og tænker på sig selv som en diagnose – men mange kan genkende en travl hverdag eller et hoved, der ikke vil slukke. Og din metode siger noget om dig, ikke om dem."
        ],
        list: [
            "<em>Sådan:</em> \"Forældre til små børn, der sjældent har en time for sig selv.\"",
            "<em>Ikke sådan:</em> \"Kvinder med stress.\" / \"Dem, der vil have zoneterapi.\""
        ],
        afterList: "Kig på det, du har skrevet. Står der en diagnose eller din metode?",
        /*---- Standardhenvisningen. Rummet forklarer ikke selv reglerne (vi peger - vi vejleder ikke) ----*/
        boks: { paragraphs: ["Der gælder særlige regler for, hvordan behandlinger må markedsføres. Læs mere hos Styrelsen for Patientsikkerhed, eller spørg din brancheforening."] },
        seOgsaa: { maal: "den-gode-praksis", tekst: "Det, du skal vide om regler og jura, når du driver din praksis." },
        /*---- Id'erne bruges i motoren: "skrivOm" sender tilbage til felterne i 3.1 og derefter hertil igen - ret kun teksterne ----*/
        options: [
            { id: "ok", text: "Nej, det er beskrevet som en situation", response: "Godt. Så har du beskrevet mennesker, ikke en diagnose." },
            { id: "skrivOm", text: "Ja, jeg vil skrive det om" }
        ],
        answerKey: "situationValg",
        nextButtonText: "Videre",
        next: null /* motoren: "skrivOm" → 3.1 (og tilbage hertil); ellers → 3.3 */
    },
    "3.3": {
        id: "3.3", modul: 3, type: "kortFelter",
        heading: "Deres egne ord",
        paragraphs: [
            "Når dem, du hjælper, fortæller om det, der fylder – hvilke ord bruger de så? Ikke dine ord for det. Deres. \"Jeg løber stærkt.\" \"Der er ikke plads til mig selv.\" \"Jeg kan ikke slukke hovedet.\"",
            "Det er nogle af de mest værdifulde ord, du kan have. For når en ny klient møder sine egne ord i din tekst, kan hun lettere føle sig forstået."
        ],
        feltLabel: "Ord eller vendinger",
        max: 5,
        hjaelpelinje: "Korte ord og vendinger, som flere bruger – ikke lange citater, ikke noget, der kan føres tilbage til en bestemt person, og ingen diagnoser.",
        responsKort: "De her ord tager du med dig. Når du arbejder med, hvordan din praksis lyder, kan du bruge dem direkte.",
        springOver: { tekst: "Spring over" },
        /*---- Nøglen i SMAA_TEKSTER til skærmlæser-forklaringen, når "Videre" er grå ----*/
        forklaring: "ordKraever",
        guideLine: "Dine klienter skal kunne genkende sig selv i dine ord – ikke i dine fagbøger.",
        guideAvatar: "Marcus",
        seOgsaa: { maal: "saadan-lyder-din-praksis", tekst: "Her bliver dine klienters ord en del af din stemme." },
        ideBank: { tekst: "Er der en vending, du gerne vil huske til en overskrift eller et opslag? Læg den i idé-banken." },
        nystartet: {
            paragraphs: ["Når de mennesker, du gerne vil hjælpe, fortæller om det, der fylder – hvilke ord tror du så, de bruger? Ikke fagets ord. Deres. Det er et første bud, og det bliver skarpere, når du begynder at lytte til dem."],
            responsTillaeg: "De står som foreløbige bud, indtil du har hørt dem selv."
        },
        nextButtonText: "Videre",
        next: "4.1"
    },

    /*---- Modul 4 — Din primære målgruppe (alle) ----*/

    "4.1": {
        id: "4.1", modul: 4, type: "skriv",
        heading: "Sæt ord på",
        paragraphs: [
            "Nu skal det, du har fundet, samles i et par sætninger. Det er dit bud på din målgruppe – for nu.",
            "Det er din <em>primære</em> målgruppe: dem, du taler mest direkte til. Med tiden kan du få flere – fx én til dine behandlinger og en anden til et kursus. Så taler man om primære, sekundære og tertiære målgrupper. Men det kommer senere. Lige nu er det lettest at vænne sig til at arbejde med én."
        ],
        /*---- Tilføjes på eftersynet, der arbejder videre (feltet er udfyldt med hendes beskrivelse) ----*/
        eftersynLinje: "Din beskrivelse står allerede i feltet. Ret i den med det, du har fundet undervejs – du behøver ikke starte forfra.",
        fields: [
            { id: "formulering", label: "Min målgruppe", startsaetning: "Min praksis er især for …", rows: 3 }
        ],
        hjaelpelinje: "Den behøver ikke være perfekt. Den skal bare være til at forstå.",
        kraeverTekst: true,
        answerKey: "formulering",
        nextButtonText: "Tjek den",
        next: "4.2"
    },
    "4.2": {
        id: "4.2", modul: 4, type: "tjek",
        heading: "Tjek dit bud",
        paragraphs: ["To små spørgsmål, du kan stille dig selv, før vi går videre."],
        /*---- Id'erne er nøglerne i `formuleringTjek` - ret kun teksterne ----*/
        spoergsmaal: [
            { id: "konkret", tekst: "Kan jeg se et konkret menneske for mig, når jeg læser den?" },
            { id: "fagligt", tekst: "Kan jeg fagligt stå inde for at hjælpe dem med det, de søger?", nystartet: "Passer det, jeg har lært, til det, de søger?" }
        ],
        jaTekst: "Ja",
        ikkeHeltTekst: "Ikke helt",
        /*---- Svaret afgøres af motoren (tjekRespons()). Knappernes id'er bruges i customNext(): "juster" → 4.1 og tilbage hertil, "noter" → et punkt i vendeTilbage[] og videre, "videre" → videre ----*/
        responser: {
            konkretIkkeHelt: "Så er den måske stadig lidt bred. Prøv at tilføje noget om den situation, de står i – hvordan en helt almindelig dag ser ud for dem.",
            fagligtIkkeHelt: "Det er klogt at mærke efter. Du kan gøre målgruppen lidt smallere, så den passer til det, du kan stå inde for. Eller du kan beholde den og notere, at det er noget, du vil lære mere om, før du for alvor går efter dem.",
            beggeJa: "Godt. Så har du et bud, du selv kan stå inde for – for nu.",
            linje: "Den behøver ikke være en snæver niche, og den behøver ikke være præcis fra start. Den skal bare være konkret nok til, at du kan tale genkendeligt til nogen."
        },
        knapper: {
            juster: "Justér",
            noter: "Jeg noterer det",
            videre: "Videre"
        },
        /*---- Punktet i vendeTilbage[] ved "Jeg noterer det" ----*/
        vendeTilbageTekst: "Lære mere om det, de søger",
        answerKey: "formuleringTjek",
        next: null /* motoren: "juster" → 4.1 (og tilbage hertil); ellers → 4.3 */
    },
    "4.3": {
        id: "4.3", modul: 4, type: "text",
        heading: "De står stadig på skiven",
        /*---- Målskiven med hendes formulering i midten og dem, hun var bange for at lukke ude (1.7), som mærkater. Motoren sætter teksterne ind ----*/
        maalskive: {},
        paragraphs: ["Kan du huske dem, du var bange for at lukke ude? Her er de. De står stadig på skiven. De er stadig velkomne hos dig – og mange af dem vil kunne genkende sig selv i det, du skriver, selvom det ikke er skrevet direkte til dem."],
        /*---- Bruges i stedet, når hun ikke skrev nogen i 1.7 ----*/
        paragraphsIngen: ["Her er din målskive. Dit bud står i midten – og hele resten af skiven er stadig åben."],
        nextButtonText: "Nu prøver jeg at skrive til dem",
        next: "4.4"
    },
    "4.4": {
        id: "4.4", modul: 4, type: "skrivTilDem",
        heading: "Skriv til dem",
        /*---- Lises tekst fra 1.6, altid med mærkatet (på eftersynet har hun ikke set den før) ----*/
        eksempelLise: {
            maerkat: "Fiktivt eksempel · Lise, zoneterapeut",
            tekst: "\"Kender du det, når børnene endelig sover, og hovedet stadig kører med madpakker, mails og alt det, du ikke nåede i dag? Hos mig får du en time, hvor ingen har brug for noget fra dig.\""
        },
        paragraphs: [
            "Nu skal du prøve det af. Skriv én sætning direkte til din målgruppe – som Lise gjorde. Skriv \"du\", og beskriv den situation, de står i, og hvad der sker hos dig. Ikke hvad behandlingen gør ved dem.",
            "Det er ikke en færdig tekst. Det er en lille prøve – en prototype – så du kan mærke, om din målgruppe føles levende."
        ],
        feltLabel: "Min sætning til dem",
        startsaetning: "Kender du det, når …",
        hjaelpelinje: "Beskriv situationen og hvad der sker hos dig – ikke et resultat.",
        /*---- "Sådan vil jeg sige det" folder svaret ud under feltet (samme skærm), og knappen skifter til nextButtonText ----*/
        visKnap: "Sådan vil jeg sige det",
        respons: [
            "Læs den igen. Kan du se dem for dig, når du læser den? Så har du fat i noget.",
            "Du må gerne begynde at bruge dit bud allerede nu – i dine tekster, dine opslag og når du fortæller om din praksis. Du behøver ikke vente, til du er helt sikker. Du bliver klogere, mens du bruger det. Og den bliver bedst, når du har prøvet den af på dem, den er skrevet til. Det er det, vi kigger på nu."
        ],
        ideBank: { tekst: "Vil du gemme sætningen til senere? Læg den i idé-banken." },
        answerKey: "saetningTilDem",
        nextButtonText: "Hvordan prøver jeg den af?",
        next: "5.1"
    },

    /*---- Modul 5 — Prøv dit bud af (alle). At lære målgruppen bedre at kende - ikke at indsamle data om enkeltpersoner ----*/

    "5.1": {
        id: "5.1", modul: 5, type: "multiChoice",
        heading: "Tre måder at lytte på",
        paragraphs: [
            "Dit bud er en arbejdshypotese. Den bliver skarpere, hver gang du hører, hvordan dem, du gerne vil hjælpe, selv taler om det, der fylder. Det kræver ikke en stor undersøgelse. Det kræver bare, at du lytter lidt mere bevidst.",
            "Her er tre måder at gøre det på. De har hver deres styrke. Du behøver ikke bruge dem alle – vælg den eller dem, der passer til dig."
        ],
        list: [
            "<strong>I de samtaler, du alligevel har.</strong> Den mest naturlige måde. Du skal ikke interviewe nogen – bare lægge mærke til, hvad de siger.",
            "<strong>En lille afstemning på sociale medier.</strong> God til et enkelt spørgsmål og en hurtig pejling.",
            "<strong>Et kort spørgeskema.</strong> Lidt mere systematisk, men kræver også lidt mere arbejde."
        ],
        listeNote: "Mange vælger at starte med samtalerne – men vælg det, du føler dig mest tryg ved.",
        /*---- Id'erne gemmes i `lytteMaader[]` og afgør, hvilke af 5.2-5.4 hun ser (motoren: LYTTE_BOBLER) - ret kun teksterne ----*/
        options: [
            { id: "samtaler", text: "I de samtaler, jeg alligevel har" },
            { id: "afstemning", text: "En lille afstemning på sociale medier" },
            { id: "spoergeskema", text: "Et kort spørgeskema" }
        ],
        minValg: 1,
        answerKey: "lytteMaader",
        nextButtonText: "Vis mig hvordan",
        next: null /* motoren viser kun de valgte af 5.2-5.4 (en kø) og går så til 5.5 */
    },
    "5.2": {
        id: "5.2", modul: 5, type: "lytteNotat",
        heading: "I de samtaler, du alligevel har",
        paragraphs: [
            "Dine klienter fortæller dig hele tiden, hvad der fylder for dem – tit helt i forbifarten. Når de brokker sig over noget, fortæller om en frustration eller nævner et problem, de prøver at finde en løsning på. Det sker, når de booker, når de sidder i dit rum, og når de skriver til dig. Du skal ikke stille nye spørgsmål. Du skal bare lytte lidt mere bevidst efter.",
            "Vælg to eller tre ting, du vil lytte efter. Dem skriver du på en post-it og sætter et sted, hvor du ser den – ved telefonen, ved computeren eller i dit rum. Så har du den med dig, når samtalerne sker."
        ],
        nystartet: {
            paragraphs: [
                "Du taler allerede med mennesker, der ligner dem, du gerne vil hjælpe – dem, du øver dig på, og dem, der spørger dig til råds. Læg mærke til, når de brokker sig over noget, fortæller om en frustration eller nævner noget, de gerne vil have løst. Du skal ikke interviewe dem. Du skal bare lytte lidt mere bevidst efter.",
                "Vælg to eller tre ting, du vil lytte efter. Dem skriver du på en post-it og sætter et sted, hvor du ser den – ved telefonen, ved computeren eller i dit rum. Så har du den med dig, når samtalerne sker."
            ]
        },
        /*---- Spørgsmålene, hun kan vælge. Kun spørgsmålene gemmes - aldrig svar fra konkrete samtaler ----*/
        spoergsmaalValg: [
            "Hvordan beskriver de selv det, der fylder?",
            "Hvilke ord bruger de?",
            "Hvad fik dem til at søge hjælp netop nu?",
            "Hvad er vigtigt for dem, når de vælger en behandler?",
            "Hvad havde de prøvet før?"
        ],
        maxValg: 3,
        maxBesked: "Du har valgt tre. Fravælg et, hvis du vil vælge et andet.",
        egetLabel: "Mit eget",
        /*---- Den rolige boks om, hvad notatet er til ----*/
        privatBoks: {
            overskrift: "Det her er et notat om din målgruppe – ikke om de mennesker, du taler med.",
            punkter: [
                "Skriv ikke navne, initialer eller andet, der kan føre tilbage til en bestemt person.",
                "Skriv ikke noget om nogens sygdom, symptomer, medicin eller private forhold.",
                "Skriv gerne de ord, vendinger og mønstre, du hører flere gange."
            ]
        },
        postIt: { knap: "Print som post-it", overskrift: "Det lytter jeg efter" },
        kopierKnap: "Kopiér",
        gemKnap: "Gem i rummet",
        gemt: "Gemt i rummet.",
        kopieret: "Kopieret.",
        ikkeKopieret: "Det lykkedes ikke at kopiere. Du kan markere teksten og kopiere den selv.",
        /*---- Svaret efter "Print som post-it" eller "Kopiér" ----*/
        efterPrint: "Sæt den der, hvor du ser den. Og når du har hørt noget, der går igen, kan du komme tilbage og skrive det ind.",
        answerKey: "lytteNotat",
        nextButtonText: "Videre",
        next: null /* styret af køen fra 5.1 */
    },
    "5.3": {
        id: "5.3", modul: 5, type: "afstemning",
        heading: "En lille afstemning på sociale medier",
        paragraphs: [
            "En afstemning er en hurtig måde at få en pejling på. Ét enkelt spørgsmål, et par svarmuligheder – og du kan se, hvad der fylder hos dem, der svarer.",
            "Spørg om hverdagen og det, der fylder – ikke om helbred eller sygdom, og ikke om noget, folk ikke ville sige højt."
        ],
        boks: {
            paragraphs: [
                "<span class=\"maal-fiktiv\">Fiktivt eksempel</span>",
                "\"Hvad er sværest at finde tid til i en travl uge?\"",
                "Ro til dig selv · Bevægelse · Venner · Noget kreativt"
            ]
        },
        afterBoks: {
            intro: "To ting er gode at vide:",
            punkter: [
                "<strong>Det er dine følgere, der svarer</strong> – ikke nødvendigvis dem, du gerne vil nå. Svarene er en pejling, ikke et bevis.",
                "<strong>Afstemninger er sjældent anonyme.</strong> På mange platforme kan du se, hvem der har stemt, og andre kan se det, der står i kommentarerne. Derfor skal spørgsmålet være noget, alle gerne må svare på i fuld offentlighed."
            ]
        },
        feltLabel: "Mit spørgsmål",
        svarLabel: "Svarmulighed",
        antalSvar: 4,
        hjaelpelinje: "Spørg om hverdag og behov – ikke om helbred, og ikke om de ville købe noget.",
        respons: "Godt. Det kan du lægge op, når det passer dig. Og husk: det er en pejling. Den fortæller dig noget, men ikke alt.",
        seOgsaa: { maal: "sociale-medier", tekst: "Hvordan du bruger sociale medier i din praksis." },
        ideBank: { tekst: "Vil du gemme spørgsmålet til senere? Læg det i idé-banken." },
        answerKey: "afstemningSpoergsmaal",
        nextButtonText: "Videre",
        next: null /* styret af køen fra 5.1 */
    },
    "5.4": {
        id: "5.4", modul: 5, type: "spoergeskema",
        heading: "Et kort spørgeskema",
        paragraphs: [
            "Et spørgeskema giver dig lidt mere at gå efter end en afstemning. Det kan du fx sende til dit netværk eller dit nyhedsbrev. Men hold det kort – tre til fem spørgsmål er rigeligt. Du skal ikke lave en markedsundersøgelse. Du skal bare blive lidt klogere.",
            "Et par gode råd, så det er trygt for dem, der svarer:"
        ],
        list: [
            "Brug svarmuligheder frem for store tekstfelter. Så kommer folk ikke til at dele mere privat, end de havde tænkt sig.",
            "Spørg ikke efter navne eller mailadresser.",
            "Spørg ikke om helbred, sygdom eller medicin – heller ikke indirekte, fx gennem spørgsmål, hvor et svar kan afsløre en diagnose.",
            "Undersøg, hvilke oplysninger dit spørgeskemaværktøj selv gemmer om dem, der svarer, og hvordan det kan indstilles. Nogle gemmer fx tekniske oplysninger, selvom du ikke spørger om noget personligt."
        ],
        /*---- Standardhenvisningen. Rummet anbefaler ikke et værktøj og vurderer ikke, om det er lovligt (vi peger - vi vejleder ikke) ----*/
        boks: { paragraphs: ["Der er regler for, hvordan man håndterer oplysninger om andre. Læs mere hos Datatilsynet."] },
        tjeklisteTitel: "Før du sender det ud",
        /*---- Id'erne gemmes i `spoergeskema.tjekliste` og i browseren - ret kun teksterne ----*/
        tjeklistePunkter: [
            { id: "hoejstFem", tekst: "Højst fem spørgsmål" },
            { id: "svarmuligheder", tekst: "Svarmuligheder frem for store tekstfelter" },
            { id: "ingenNavn", tekst: "Ingen spørgsmål om navn eller mail" },
            { id: "ingenHelbred", tekst: "Ingen spørgsmål om helbred, sygdom eller medicin" },
            { id: "vaerktoej", tekst: "Jeg har tjekket, hvad værktøjet gemmer, og hvordan det er indstillet" }
        ],
        feltLabel: "Mine spørgsmål",
        antalSpoergsmaal: 5,
        hjaelpelinje: "fx \"Hvornår på ugen har du mest brug for en pause?\", \"Hvad er vigtigst for dig, når du vælger en behandler?\"",
        seOgsaa: { maal: "den-gode-praksis", tekst: "Det, du skal vide om regler og jura, når du driver din praksis." },
        answerKey: "spoergeskema",
        nextButtonText: "Videre",
        next: null /* styret af køen fra 5.1 */
    },
    "5.5": {
        id: "5.5", modul: 5, type: "text",
        heading: "Test tidligt, justér undervejs",
        paragraphs: [
            "Nu har du en måde at blive klogere på. Du behøver ikke vente med noget, til du har lyttet. Brug dit bud, lyt, og justér, når du hører noget nyt. Sådan bliver en god målgruppe til – ikke på én gang, men lidt ad gangen.",
            "Når du har hørt noget, der går igen, kan du komme tilbage hertil og skrive det ind. Så kan du se, hvad du tror, og hvad du har hørt – og dit bud bliver skarpere for hver gang."
        ],
        guideLine: "Test tidligt, justér undervejs. Det er sådan, vi selv bygger DUF.",
        guideAvatar: "Sophia",
        nextButtonText: "Saml det i min brandguide",
        next: "6.1"
    },

    /*---- Modul 6 — Ind i din brandguide (alle) ----*/

    "6.1": {
        id: "6.1", modul: 6, type: "del03",
        heading: "Din brandguide · Målgruppe",
        paragraphs: ["Her er den del af din brandguide, der handler om, hvem din praksis bedst kan hjælpe."],
        del: {
            titel: "03 · Målgruppe",
            formulering: "Min målgruppe",
            mennesker: "Menneskerne",
            hoert: "Deres egne ord – hørt",
            foreloebige: "Foreløbige bud på deres ord",
            saetning: "Min sætning til dem",
            vendeTilbage: "Det vil jeg vende tilbage til",
            dato: "Senest gemt"
        },
        tom: "Kan skrives ind senere",
        /*---- Linket ved en tom del. Det hopper til den boble, hvor delen laves (3.1, 3.3 eller 4.4), og tilbage hertil bagefter ----*/
        skrivInd: "Skriv det ind nu",
        markeringSpoergsmaal: "Hvordan vil du markere din målgruppe? Uanset hvad du vælger, er den altid åben for justering. Du kan ændre den, hver gang du bliver klogere.",
        brug: {
            intro: "Sådan kan du bruge den:",
            punkter: [
                "<em>Når du skriver en tekst eller et opslag:</em> kig på din formulering og deres egne ord. Skriver du til dem?",
                "<em>Når du skal beslutte noget:</em> hjælper det dem, du bedst kan hjælpe?",
                "<em>Når du får hjælp af en anden</em> – en designer, en tekstforfatter eller et værktøj – giv dem din målgruppe, så de ved, hvem de skriver til."
            ]
        },
        /*---- Markeringen vælger hun SELV. Intet er valgt på forhånd; koden ændrer den aldrig. Id'erne gemmes i `del03.markering` - ret kun teksterne ----*/
        markeringer: [
            { id: "afklaret", text: "Det er den målgruppe, jeg bruger nu", response: "Godt. Så er det den, du skriver til fra nu af – og du justerer, når du hører noget nyt." },
            { id: "hypotese", text: "Det er et bud, jeg vil prøve af først", response: "Godt. Så ved du, at det er noget, du vil prøve af. Du kan ændre markeringen, når du har lyttet." }
        ],
        /*---- Lille mærke ved "afklaret", når hun kom ind ad eftersynet og har hørt dem sige det. Kun et forslag - det er ikke valgt ----*/
        forslagMaerke: "Forslag",
        gemKnap: "Gem i min brandguide",
        gemt: "Gemt. De andre dele af din brandguide fylder du ud i de andre rum om branding – i den rækkefølge, du selv vil.",
        ikkeGemt: "Det lykkedes ikke at gemme. Har du slået gemning i browseren fra, bliver din brandguide ikke gemt.",
        answerKey: "markering",
        nextButtonText: "Videre",
        next: null /* motoren: "Skriv det ind nu" → 3.1, 3.3 eller 4.4 (og tilbage hertil); ellers → 6.2 */
    },
    "6.2": {
        id: "6.2", modul: 6, type: "biografiMaal",
        heading: "To linjer til din biografi",
        paragraphs: ["En lille ekstra øvelse, hvis du har lyst. Skriv en linje eller to om, hvem du især arbejder med – som du kunne forestille dig at skrive det på en \"Om mig\"-side. Beskriv dem som en gruppe, og skriv om situationen og hvad der sker hos dig – ikke om et resultat."],
        feltLabel: "To linjer til min biografi",
        startsaetning: "Jeg arbejder især med …",
        medKnap: "Med i min biografi",
        formuleringLabel: "Dit bud",
        springOver: { tekst: "Spring over" },
        nextButtonText: "Videre",
        next: "6.3"
    },
    "6.3": {
        id: "6.3", modul: 6, type: "videre",
        heading: "Hvor går du hen nu?",
        foerRum: "Dit bud på din målgruppe hænger sammen med de andre rum om branding:",
        /*---- `kunHvisIkkeBesoegt`: vises kun, hvis hun ikke har været i Hvem er du ----*/
        rum: [
            { navn: "Sådan lyder din praksis", tekst: "her bliver deres egne ord en del af din stemme." },
            { navn: "Din værdi og plads på markedet", tekst: "når du ved, hvem du taler til, bliver det lettere at sige, hvorfor de skal vælge dig." },
            { navn: "Hvem er du som behandler?", tekst: "dine værdier og din brandpersonlighed kan gøre dit bud endnu skarpere.", kunHvisIkkeBesoegt: true }
        ],
        efterRum: [
            "Og når du kommer til <strong>Det gode indhold</strong>, zoomer vi helt ind i midten af skiven.",
            "Du vælger selv, hvor du vil hen – eller om du vil holde en pause først."
        ],
        ideBankLinje: "Du har {antal} ting i din idé-bank.",
        nystartetLinje: "Når dine første klienter kommer, så læs dit bud igen. Det er der, du hører, om det holder.",
        guideLine: "Din målgruppe er ikke et svar, du skal have rigtigt. Det er et bud, du bliver klogere på.",
        guideAvatar: "Sophia",
        nextButtonText: "Tilbage til Branding",
        next: null /* motoren: saveAndFinish() */
    }
};

/*---- Vend tilbage — "Det har jeg hørt" (V.1). Ikke en boble i ruten: den åbnes, når hun kommer tilbage efter at være blevet færdig (vælg rum-sidens link "Opdatér med det, jeg har hørt", ?vend=tilbage). Se visVendTilbage() i motoren ----*/
export const VEND_TILBAGE = {
    id: "V.1", type: "vendTilbage",
    heading: "Det har jeg hørt",
    paragraphs: ["Velkommen tilbage. Hvad har du hørt, siden sidst? Skriv det, der går igen – de ord og vendinger, flere bruger, og det, der overraskede dig."],
    oversigt: {
        formulering: "Dit bud",
        markering: "Din markering",
        lytteNotat: "Det lytter du efter",
        vendeTilbage: "Det ville du vende tilbage til",
        fjern: "Fjern",
        tidligere: "Det har du hørt før",
        slet: "Slet"
    },
    markeringTekster: { afklaret: "Den målgruppe, jeg bruger nu", hypotese: "Et bud, jeg vil prøve af først" },
    /*---- De to lister med korte kort (samme kort-felter som 2.2 og 3.3, højst KORT_MAKS tegn) ----*/
    lister: [
        { id: "moenstre", titel: "Det går igen" },
        { id: "ord", titel: "Ord og vendinger, jeg har hørt" }
    ],
    maxPrListe: 5,
    hjaelpelinje: "Korte ord og mønstre, der gælder for flere – ikke lange citater, ikke noget om en bestemt person, og ingen helbredsoplysninger.",
    /*---- Id'erne bruges i motoren - ret kun teksterne ----*/
    valg: [
        { id: "holder", text: "Mit bud holder", response: "Godt. Nu har du noget, du har hørt, at holde dit bud op imod." },
        { id: "juster", text: "Jeg vil justere mit bud", response: "Det er præcis sådan, det skal være. Et bud, der bliver justeret, er et bud, der bliver brugt." }
    ],
    formuleringLabel: "Mit bud på min målgruppe",
    markeringLinje: "Din markering lige nu. Du kan ændre den, hvis du vil – ellers bliver den, som den er.",
    gemKnap: "Gem",
    ikkeGemt: "Det lykkedes ikke at gemme. Har du slået gemning i browseren fra, bliver det ikke gemt.",
    tom: "Kan skrives ind senere"
};
