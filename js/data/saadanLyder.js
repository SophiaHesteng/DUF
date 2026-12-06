/*----------------------------------------------------------------------------
 * DUF — Indhold til rummet "Sådan lyder din praksis" (uddybende, hjem: Branding,
 * rum-kode BRA-TONE-001, internt tidligere kaldt "Tone of voice")
 * ----------------------------------------------------------------------------
 * Jf. docs/duf-manuskript-saadan-lyder.md (godkendt af Heidi 2026-12-01).
 * Ret teksterne her - motoren (js/engine/saadanLyderEngine.js) og skærmene
 * (js/engine/saadanLyderUi.js) skal ikke røres for at ændre ordlyd.
 *
 * Samme opbygning som Hvem er du (js/data/hvemErDu.js): `BOBLER` er et objekt
 * keyet på boble-id, og filen er ren DATA (ingen funktioner). Hvor næste
 * boble afhænger af svar, står `next: null` og en kommentar om, hvor motoren
 * afgør det (customNext() i saadanLyderEngine.js).
 *
 * Typer (én skærm-funktion hver i saadanLyderUi.js). De fem første er de
 * samme skærme som i Hvem er du (genbrugt fra hvemErDuUi.js):
 *   text          - læseskærm
 *   choice        - ét valg (kort), evt. med `response` pr. valg
 *   multiChoice   - flere valg; `eksklusiv: true` på et valg = "ingen af de andre"
 *   eftersyn      - tre ja/nej-spørgsmål (`spoergsmaal`); motoren giver svaret
 *   skriv         - tekstfelter (`fields`), evt. med eksempel, der kan foldes ud
 * Nye i dette rum:
 *   sigDet        - 1.6: vælg en situation, skriv, og fold refleksionen ud på samme skærm
 *   retning       - 2.1: højst to valg, inkl. et eget svar
 *   traekOversigt - 2.2: hendes træk fra Hvem er du som kort
 *   oversaet      - 2.3: "samme ord / andet ord / udeladt" pr. træk
 *   tekstproever  - 2.4: tre knapper pr. tekstprøve
 *   treOrd        - 2.5: ordliste med forslag, højst tre ord i alt
 *   haengerSammen - 2.7: retning og ord side om side, med "Justér et ord"
 *   ordLister     - 3.1, 3.6: to lister med egne ord-kort, der kan slettes og tilføjes
 *   ordValg       - 3.2, når målgruppens ord findes (fra "Hvem kan du bedst hjælpe?"): vælg blandt ord-chips, delt i hørt og foreløbige
 *   fagsprog      - 3.3: ét valg med svar + et valgfrit felt + "Spring over"
 *   invitation    - 3.4: vælg et eksempel, ret sætningen, tjekliste med sælger-udtryk
 *   situationer   - 4.2: vælg to (eller én, efter "Jeg vil hellere nøjes med én")
 *   kunneDuHoere  - 4.4: hendes tekster side om side og "Skriv den om" / "Jeg tager den med"
 *   vaelgTekst    - 5.2: vælg den tekst, hun vil læse højt (kun dem, der findes)
 *   hoejtlaesning - 5.3: tre ja/"ikke helt"-spørgsmål + justering, der foldes ud
 *   lyderSomStemmen - 5.4: teksten og hendes stemme side om side + ét valg
 *   opsamling     - 6.1: hendes arbejde i en lille boks midt i teksten
 *   toneBrief     - 6.2: huskeseddel + hele briefen (fold ud), redigerbar, to kopiér-knapper
 *   stemmeTjekliste - 6.3: tjeklisten med tre tilstande (reglerne i TJEKLISTE_DELE)
 *   biografi      - 6.4: startsætning + to linjer + "Med i min biografi"
 *   brandguide    - 6.5: forhåndsvisning af del 04 · Stemme + "Gem i min brandguide"
 *   videre        - 6.6: de andre rum om branding + "Tilbage til Branding"
 *
 * GENTAGNE BOBLER: en boble med `gentages: "traek"` (2.3), `gentages: "ord"`
 * (2.6) eller `gentages: "situation"` (4.3) vises én gang pr. træk/ord/
 * situation. Motoren giver dem id'erne "2.3-0", "2.3-1" ... og sætter navnet
 * ind, hvor der står {navn} (og situationens hjælpelinje ved {hjaelp}).
 *
 * MANUSKRIPTETS NUMRE: boble-id'et er som regel det samme som i manuskriptet.
 * Hvor de er forskellige, står `manuskriptId` (fx "1.3-formelt" er "1.3a").
 * Gentagne bobler får et bogstav pr. nummer ("2.3-1" er "2.3b"). Bruges af
 * testtilstanden (?test=1, se js/components/testTilstand.js).
 *
 * NYSTARTEDE: en boble kan have feltet `nystartet` med de felter, der skal
 * skiftes ud, når brugeren er nystartet (svaret `erfaring`, se
 * js/storage/brandingUdgangspunkt.js). Det er to udgaver af SAMME boble, ikke
 * to bobler. Et spørgsmål eller et valg kan også have sin egen
 * `nystartet`-tekst. Motoren lægger dem oven på i resolveContent().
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

export const RUM_NAVN = "Sådan lyder din praksis";

/*---- Boble 1.1 vises som rummets velkomstskærm (som i Hvem er du), ikke som en boble i rammen. `fraBranding` bruges, når brugeren kommer fra Brandings åbningsrum (?fra=velkommen-branding), hvor hun ikke svarede et klart ja til "Føles dine tekster som dig?" ----*/
export const velkomst = {
    heading: "Sådan lyder din praksis",
    undertitel: "(det, man også kalder tone of voice)",
    fraBranding: "Du nævnte, at dine tekster ikke helt lyder som dig. Det er et godt sted at begynde. Her finder vi ud af, hvordan din praksis lyder, når den er bedst.",
    standard: "Velkommen. Her skal det handle om, hvordan din praksis lyder – på din hjemmeside, i dine opslag og i de beskeder, du sender. Den gode nyhed er, at du ikke skal finde på noget. Du har allerede en stemme. Du bruger den, hver gang du taler med en klient. Her finder vi ud af, hvordan den lyder, så du kan tage den med over i det, du skriver.",
    pauseLinje: "Du kan holde pause, når du vil, og komme tilbage. Det, du har lavet, bliver gemt.",
    startKnap: "Lad os begynde",
    /*---- Ikke fra manuskriptet: vises, når hun kommer tilbage til et rum, hun er gået ud af undervejs (svarene gemmes efter hver boble). Samme ordlyd som i Hvem er du ----*/
    genoptag: {
        tekst: "Velkommen tilbage. Dine svar fra sidst er gemt, så du kan fortsætte, hvor du slap. Starter du forfra, bliver svarene fra sidst slettet.",
        fortsaetKnap: "Fortsæt, hvor jeg slap",
        forfraKnap: "Start forfra"
    }
};

/*---- Exit-bekræftelsen ("Gå ud"-døren) ----*/
export const udgang = {
    heading: "Vil du gå ud af Sådan lyder din praksis?",
    gemt: "Dine svar indtil nu er gemt i din browser, så du kan fortsætte, hvor du slap, næste gang.",
    ikkeGemt: "Du har slået gemning i browseren fra, så dine svar bliver ikke gemt, hvis du går ud nu.",
    bliv: "Bliv i rummet",
    gaaUd: "Ja, gå ud"
};

/*---- Modulernes titler til navigationslinjerne (js/components/rumRamme.js) ----*/
export const moduler = [
    { titel: "Når du taler med en klient" },
    { titel: "Det, klienten skal høre" },
    { titel: "Dine ord" },
    { titel: "Mød klienten, hvor hun er" },
    { titel: "Læs det højt" },
    { titel: "Din tone-brief og din brandguide" }
];

/*---- Ordlisten i 2.5. Ret og tilføj ord her. Ordene står med små bogstaver, så de kan sammenlignes med forslagene fra tekstprøverne og Billeder ----*/
export const ORDLISTE = [
    "varm", "rolig", "klar", "ligetil", "faglig", "tryg", "jordnær", "nærværende",
    "imødekommende", "ærlig", "blid", "direkte", "enkel", "levende", "glad",
    "nysgerrig", "legende", "humoristisk", "poetisk", "inspirerende", "afslappet"
];

/*---- Tekstprøverne i 2.4. Hver prøve har tre ord, der bliver forslag i 2.5, når hun svarer "Det lyder som mig" (eller "Lidt", hvis ingen lyder som hende).
Note til teamet (ikke brugertekst): prøverne bygger på Nielsen Norman Groups fire tonedimensioner (A: uformel, varm · B: saglig, klar · C: entusiastisk · D: seriøs, rolig-poetisk · E: sjov, uformel) ----*/
export const TEKSTPROEVER = [
    { id: "A", tekst: "Hvor er det dejligt, at du har lyst til at komme. Du skal ikke forberede noget. Tag bare dig selv med, så tager vi den derfra.", ord: ["varm", "ligetil", "imødekommende"] },
    { id: "B", tekst: "Din første behandling varer 75 minutter. Vi starter med en kort samtale om, hvad du gerne vil have ud af det. Tag gerne behageligt tøj på.", ord: ["klar", "faglig", "tryg"] },
    { id: "C", tekst: "Jeg glæder mig til at møde dig! Første gang handler om at lære hinanden at kende – og om at finde ud af, hvad der giver mening for dig.", ord: ["levende", "glad", "nysgerrig"] },
    { id: "D", tekst: "Når du træder ind ad døren, må tempoet gerne falde. Første gang tager vi os god tid til at lande, før vi begynder.", ord: ["rolig", "nærværende", "poetisk"] },
    { id: "E", tekst: "Bare rolig – du skal ikke kunne noget som helst. Det er mig, der har øvet mig. Du skal bare møde op og ligge godt.", ord: ["humoristisk", "afslappet", "ligetil"] }
];

/*---- 3.4: de tre måder at invitere på. Id'erne gemmes i `invitation.valgtEksempel` - ret kun teksterne ----*/
export const INVITATIONER = [
    { id: "glaeder", text: "Jeg glæder mig til at se dig. Find en tid, der passer dig, her." },
    { id: "book", text: "Book din tid her. Første behandling varer 75 minutter." },
    { id: "skriv", text: "Har du lyst til at prøve? Skriv til mig, så finder vi en tid sammen." }
];

/*---- 3.4: tjeklisten "Udtryk, der kan lyde sælger-agtige". Afkrydsede udtryk lægges på listen over ord, hun hellere vil undgå. Id'erne gemmes i browseren - ret kun teksterne ----*/
export const SAELGER_UDTRYK = [
    { id: "ledigeTider", tekst: "Kun 3 ledige tider tilbage!" },
    { id: "bookNu", tekst: "Book nu, før det er for sent" },
    { id: "kunIDag", tekst: "Tilbuddet gælder kun i dag" },
    { id: "fortjener", tekst: "Du fortjener det!" },
    { id: "livsforandrende", tekst: "Livsforandrende" }
];

/*---- 3.5: ordene, der lover for meget. Lægges på listen over ord, hun hellere vil undgå, hvis hun siger ja ----*/
export const LOEFTE_ORD = ["helbrede", "kurere", "garanti", "virker altid"];

/*---- 4.2-4.3: situationerne. `titel` er valget i 4.2 og overskriften i 4.3, `hjaelp` linjen, der hjælper hende i gang. `nystartet: true` = kun for nystartede; `ikkeNystartet: true` = erstattes af de to nystartede. Id'erne gemmes i `situationer[]` og `situationTekster` - ret kun teksterne ----*/
export const SITUATIONER = [
    { id: "forside", titel: "Teksten på forsiden af min hjemmeside", hjaelp: "Det er tit det første, en ny klient læser. Skriv et par linjer, der byder hende velkommen og fortæller, hvad hun kan finde hos dig." },
    { id: "opslag", titel: "Et opslag på sociale medier", hjaelp: "Vælg noget, du kunne finde på at dele – en tanke, en lille hverdagsting fra din praksis, en ledig tid. Skriv det, som du ville skrive det." },
    { id: "sms", titel: "En sms til en klient om hendes næste tid", hjaelp: "Kort og venligt. Hvordan ville du skrive det, så det lyder som dig – og ikke som en automatisk besked?", ikkeNystartet: true },
    { id: "aflysning", titel: "En aflysning eller en ændring", hjaelp: "Det sker for alle. Hvordan kan du være ærlig og venlig på samme tid?", ikkeNystartet: true },
    { id: "spoergerTilbud", titel: "En besked til en, der spørger, hvad du tilbyder", hjaelp: "Forestil dig, at en skriver til dig og spørger. Hvad svarer du – med dine egne ord?", nystartet: true },
    { id: "starter", titel: "Et opslag om, at du starter din praksis", hjaelp: "Du åbner din praksis. Hvordan fortæller du det, så det lyder som dig?", nystartet: true },
    { id: "kritik", titel: "Et svar på en kritisk kommentar", hjaelp: "Du behøver ikke være enig, og du behøver ikke forsvare dig. Hvordan svarer du roligt, så det stadig lyder som dig?" },
    { id: "svaert", titel: "En besked til en klient, der har det svært", hjaelp: "Du ved, hvad du skal gøre – du gør det i dit rum. Skriv det, som du ville sige det, hvis hun sad over for dig." }
];

/*---- Arena-notatet fra Hvem er du (vises i 4.3 ved "kritisk kommentar"). Overskrifterne er de samme som i Hvem er du's 5.6 ----*/
export const ARENA_NOTAT = {
    overskrift: "Dit arena-notat",
    linjer: [
        { id: "lytterTil", label: "Jeg lytter til" },
        { id: "ikkeStyre", label: "Jeg behøver ikke lade mig styre af" },
        { id: "spoergerMig", label: "Når der kommer feedback, spørger jeg mig selv" }
    ]
};

/*---- 6.2: huskesedlens faste "Husk"-linje. Hendes egen invitationssætning fra 3.4 står under, hvis den findes ----*/
export const HUSK_LINJE = "Jeg må gerne være tydelig og invitere til booking.";

/*---- 6.4: startsætningerne til biografien. "Jeg skriver selv min start" (`egen: true`) sætter intet ind ----*/
export const STARTSAETNINGER = [
    { id: "jegEr", tekst: "Jeg er …" },
    { id: "somBehandler", tekst: "Som behandler …" },
    { id: "baggrund", tekst: "Min baggrund …" },
    { id: "egen", tekst: "Jeg skriver selv min start", egen: true }
];

/*---- 6.3: delene i tjeklisten og reglerne for deres tre tilstande. Motoren læser reglerne i tjeklisteTilstand() (js/engine/saadanLyderEngine.js):
 *   arbejdet     - navnet på den regel, der afgør, om hun har arbejdet med delen.
 *                  Ellers står den under "Det har du ikke arbejdet med endnu".
 *   vendeTilbage - navnet på den regel, der afgør, om delen er forvalgt UDEN kryds
 *                  (hendes svar peger på, at hun vil vende tilbage). Ellers forvalgt MED kryds.
 *   vej          - "heleVejen": kun når hun har arbejdet i Modul 2-4.
 *                  "eftersyn": kun på eftersynet uden at arbejde videre ("Min beskrivelse" i stedet for de første tre).
 *                  Uden `vej`: altid.
 * Id'erne gemmes i `stemmeTjekliste` og i browseren - ret kun teksterne ----*/
export const TJEKLISTE_DELE = [
    { id: "beskrivelse", tekst: "Min beskrivelse af, hvordan min praksis lyder", vej: "eftersyn", arbejdet: "altid", vendeTilbage: "eftersynNej" },
    { id: "retning", tekst: "Det, klienten skal sidde tilbage med", vej: "heleVejen", arbejdet: "retning" },
    { id: "ordOgLyd", tekst: "Mine ord, og hvordan de lyder", vej: "heleVejen", arbejdet: "toneOrd", vendeTilbage: "lyderIkkeRigtig" },
    { id: "ladedeOrd", tekst: "Ord, der passer – og ord, jeg hellere vil undgå", vej: "heleVejen", arbejdet: "ladedeOrd" },
    { id: "klientOrd", tekst: "Mine klienters ord", arbejdet: "klientOrd" },
    { id: "fagsprog", tekst: "Sådan bruger jeg fagsprog", arbejdet: "fagsprog" },
    { id: "invitation", tekst: "Sådan inviterer jeg", arbejdet: "invitation" },
    { id: "situationer", tekst: "Mine situationer", arbejdet: "situationer" },
    { id: "tekstproeve", tekst: "Min tekstprøve", arbejdet: "tekstproeve", vendeTilbage: "staarIkkeInde" }
];

/*---- Overskrifterne på opsamlinger, der vises øverst på en skærm ----*/
export const RECAP = {
    beskrivelse: "Din beskrivelse",
    retning: "Klienten skal sidde tilbage med",
    harAllerede: "Du har allerede",
    dinTekst: "Det, du skrev",
    dineOrd: "Dine ord",
    /*---- 6.1: opsamlingen af hendes arbejde ----*/
    ordPasser: "Ord, der passer",
    ordUndgaa: "Ord, du hellere vil undgå",
    invitation: "Sådan inviterer du",
    tekster: "Dine tekster",
    eftersynTekst: "Din tekst"
};

/*---- Små tekster, der ikke står i manuskriptet ----*/
export const SMAA_TEKSTER = {
    /*---- Læses kun op af skærmlæsere, når knappen er grå ----*/
    sigDetKraever: "Vælg en situation, og skriv et par sætninger for at gå videre.",
    oversaetKraever: "Vælg, hvordan trækket lyder på skrift, for at gå videre. Har du valgt et andet ord, så skriv det.",
    tekstproeverKraever: "Svar ved mindst én af teksterne for at gå videre.",
    retningKraever: "Vælg én eller to ting for at gå videre.",
    treOrdKraever: "Vælg mindst ét ord for at gå videre.",
    /*---- Hendes "sådan / ikke sådan" fra Hvem er du i 2.2 og 2.3 ----*/
    saadan: "Sådan",
    ikkeSaadan: "Ikke sådan",
    tilfoejOrd: "Tilføj",
    /*---- 3.1 og 3.6: skærmlæser-tekst på et ord-kort, der kan slettes ("Slet: lande") ----*/
    sletOrd: "Slet",
    ordListerKraever: "Skriv mindst ét ord i en af listerne for at gå videre.",
    fagsprogKraever: "Vælg et svar for at gå videre.",
    situationerKraever: "Vælg to situationer for at gå videre - eller tryk på \"Jeg vil hellere nøjes med én\".",
    situationKraever: "Skriv mindst én linje for at gå videre.",
    kunneDuHoereKraever: "Vælg et svar for at gå videre.",
    vaelgTekstKraever: "Vælg en tekst for at gå videre. Skriver du en prøvetekst, så skriv mindst én linje.",
    hoejtlaesningKraever: "Svar på alle tre spørgsmål for at gå videre.",
    lyderSomStemmenKraever: "Vælg et svar for at gå videre."
};

export const BOBLER = {

    /*---- Modul 1 — Når du taler med en klient (alle) ----*/

    "1.2": {
        id: "1.2", modul: 1, type: "multiChoice",
        heading: "Hvad har du hørt?",
        paragraphs: [
            "Når man skal skrive om sin praksis, følger der tit nogle forestillinger med om, hvordan det <em>bør</em> lyde. Nogle af dem gør det sværere, end det behøver at være. Genkender du nogen af dem? Vælg dem, der ringer en klokke."
        ],
        /*---- Id'erne bruges til myte-boblerne nedenfor ("1.3-<id>") - ret kun teksterne ----*/
        options: [
            { id: "formelt", text: "Jeg skal skrive formelt for at virke professionel" },
            { id: "ikkeGod", text: "Jeg er ikke god til at skrive, så jeg har ikke rigtig en stemme" },
            { id: "somAndre", text: "Jeg skal lyde som de andre behandlere" },
            { id: "salg", text: "At sælge passer ikke til en behandler" },
            { id: "somManTaler", text: "Hvis jeg skriver, som jeg taler, virker jeg ikke seriøs" },
            { id: "ingen", text: "Ingen af dem, jeg vil bare i gang", eksklusiv: true }
        ],
        answerKey: "myter",
        nextButtonText: "Vis mig",
        next: null /* motoren viser kun de myte-bobler (1.3-*), hun har valgt, og går så til 1.4 */
    },
    "1.3-formelt": {
        id: "1.3-formelt", modul: 1, type: "text",
        manuskriptId: "1.3a",
        heading: "\"Jeg skal skrive formelt for at virke professionel\"",
        paragraphs: [
            "Professionelt handler om at være klar, troværdig og til at stole på. Det kan man sagtens være uden at lyde som et brev fra kommunen. Tænk på, hvordan du taler med en klient i dit rum: venligt, tydeligt og med styr på det. Det er professionelt. Og det kan også stå på skrift."
        ],
        nextButtonText: "Videre",
        next: null /* styret af myte-køen */
    },
    "1.3-ikkeGod": {
        id: "1.3-ikkeGod", modul: 1, type: "text",
        manuskriptId: "1.3b",
        heading: "\"Jeg er ikke god til at skrive\"",
        paragraphs: [
            "At have en stemme og at være god til at skrive er to forskellige ting. Din stemme er den måde, du møder mennesker på – dine ord, din rytme, din varme eller din tydelighed. Den har du allerede. Vi skal bare hjælpe den med over på skrift."
        ],
        nextButtonText: "Videre",
        next: null
    },
    "1.3-somAndre": {
        id: "1.3-somAndre", modul: 1, type: "text",
        manuskriptId: "1.3c",
        heading: "\"Jeg skal lyde som de andre behandlere\"",
        paragraphs: [
            "Det er nærliggende at kigge på, hvordan andre behandlere skriver, og gøre det samme. Men når alle lyder ens, er det svært for klienten at mærke, hvem der passer til hende. Din stemme er en af de ting, der gør det lettere at finde dig."
        ],
        nextButtonText: "Videre",
        next: null
    },
    "1.3-salg": {
        id: "1.3-salg", modul: 1, type: "text",
        manuskriptId: "1.3d",
        heading: "\"At sælge passer ikke til en behandler\"",
        paragraphs: [
            "Mange behandlere får lidt ondt i maven ved ordet \"salg\". Men at fortælle tydeligt, hvad du tilbyder, og hvordan man booker en tid, er en hjælp til klienten, ikke et pres. Det handler ikke om at lyde som en sælger. Det handler om at invitere på din egen måde – og det kigger vi på senere."
        ],
        nextButtonText: "Videre",
        next: null
    },
    "1.3-somManTaler": {
        id: "1.3-somManTaler", modul: 1, type: "text",
        manuskriptId: "1.3e",
        heading: "\"Hvis jeg skriver, som jeg taler, virker jeg ikke seriøs\"",
        paragraphs: [
            "Det er tit lige omvendt. Når du skriver, som du taler, kan klienten mærke, hvem hun skal møde. Det skaber tillid, allerede inden hun har sat sig i dit rum. Du må gerne rette lidt til – fjerne et \"øh\" eller samle en tanke – men det, der gør dig til dig, skal blive stående."
        ],
        nextButtonText: "Videre",
        next: null
    },
    "1.4": {
        id: "1.4", modul: 1, type: "choice",
        heading: "Hvad har du allerede?",
        paragraphs: [
            "Nogle har allerede skrevet ned, hvordan deres praksis skal lyde – til en hjemmeside, en designer eller en tekstforfatter. Andre har en idé, der ikke helt er færdig. Og nogle har det kun som en fornemmelse. Alle tre er et fint sted at starte. Hvor er du?"
        ],
        /*---- Id'erne er værdierne i `harStemme` og styrer eftersyn (beskrevet, ufaerdig) eller hele vejen (fornemmelse, ikkeTaenkt) - ret kun teksterne ----*/
        options: [
            { id: "beskrevet", text: "Jeg har allerede beskrevet, hvordan min praksis skal lyde", response: "Godt. Så tager vi et kort eftersyn af det, du har, så du ikke laver arbejdet to gange." },
            { id: "ufaerdig", text: "Jeg har en grundlæggende idé, men den føles ufærdig", response: "Godt. En ufærdig idé er et rigtig godt sted at starte. Vi kigger på det, du har, og finder ud af, hvad der mangler – så du kun arbejder med det, der trænger." },
            { id: "fornemmelse", text: "Jeg har en fornemmelse, men har ikke skrevet noget ned", response: "Så tager vi det i små bidder, og vi starter et sted, du kender godt: samtalen med en klient." },
            { id: "ikkeTaenkt", text: "Jeg har ikke tænkt over det endnu", response: "Så tager vi det i små bidder, og vi starter et sted, du kender godt: samtalen med en klient." }
        ],
        answerKey: "harStemme",
        nextButtonText: "Videre",
        next: null /* motoren: 1.5, hvis erfaring ikke er kendt; ellers 1E.1 (beskrevet/ufaerdig) eller 1.6 */
    },
    "1.5": {
        id: "1.5", modul: 1, type: "choice",
        heading: "Har du allerede klienter?",
        paragraphs: ["Et lille spørgsmål, inden vi går i gang. Har du allerede klienter?"],
        /*---- Id'erne er værdierne i `erfaring` (js/storage/brandingUdgangspunkt.js) - ret ikke id'erne ----*/
        options: [
            { id: "klienter", text: "Ja", response: "Godt. Så har du en masse samtaler at lytte efter." },
            { id: "nystartet", text: "Jeg er lige startet, eller er stadig ved at lære faget", response: "Så lytter vi efter andre steder: hvordan du fortæller om dit fag til venner og familie, hvordan du har talt med dem, du har øvet dig på, og hvordan du selv gerne vil mødes, når du er klient. Det er lige så godt et udgangspunkt." }
        ],
        seOgsaa: { maal: "velkommen-branding", tekst: "Hvor du står med din praksis, og hvad det betyder for resten af dit arbejde med branding." },
        answerKey: "erfaring",
        nextButtonText: "Lad os gå i gang",
        next: null /* motoren: 1E.1 eller 1.6, som efter 1.4 */
    },

    /*---- Vej: Eftersyn (hun har beskrevet, hvordan praksissen lyder - helt eller som en ufærdig idé) ----*/

    "1E.1": {
        id: "1E.1", modul: 1, type: "skriv",
        heading: "Skriv det her",
        paragraphs: [
            "Skriv det, du har, sådan som det står nu. Det må gerne være stikord. Har du også en sætning eller en lille tekst, du synes lyder præcis som din praksis, så sæt den ind nedenunder."
        ],
        /*---- Bruges i stedet, når hun valgte "ufærdig idé" i 1.4 (motoren skifter i resolveContent()) ----*/
        paragraphsUfaerdig: [
            "Skriv din idé, sådan som den er nu – også selvom den føles ufærdig. Stikord og halve sætninger er helt fint. Har du en sætning eller en lille tekst, du synes lyder som din praksis, så sæt den ind nedenunder."
        ],
        fields: [
            { id: "beskrivelse", label: "Sådan skal min praksis lyde", rows: 4 },
            { id: "tekstproeve", label: "En tekst, der lyder som mig", rows: 4 }
        ],
        /*---- `flet`: felterne gemmes samlet i ét objekt under answerKey: stemmeEftersyn = { beskrivelse, tekstproeve } ----*/
        flet: true,
        kraeverTekst: true,
        answerKey: "stemmeEftersyn",
        nextButtonText: "Lad os kigge på det",
        next: "1E.2"
    },
    "1E.2": {
        id: "1E.2", modul: 1, type: "eftersyn",
        heading: "Holder det?",
        paragraphs: ["Tre små spørgsmål. Svar ærligt – det er kun dig, der ser det."],
        spoergsmaal: [
            { id: "retning", tekst: "Ved jeg, hvad en klient skal sidde tilbage med, når hun har læst noget fra mig?" },
            { id: "ikkeSaadan", tekst: "Står der også, hvordan min praksis <em>ikke</em> skal lyde?" },
            { id: "klient", tekst: "Passer det til de klienter, jeg helst vil skrive til?", nystartet: "Passer det til de klienter, jeg gerne vil have?" }
        ],
        /*---- Svaret afgøres af motoren (eftersynRespons()). Knappernes id'er bruges i customNext() - ret kun teksterne ----*/
        responser: {
            alleJa: {
                tekst: "Så har du allerede en god beskrivelse at arbejde videre fra. Lad os høre, hvordan den lyder.",
                knapper: [{ id: "hoejtlaesning", text: "Videre" }]
            },
            /*---- Sættes foran alleJa-teksten, når hun valgte "ufærdig idé" i 1.4 ----*/
            alleJaUfaerdig: "Den er mere færdig, end du troede.",
            nogleNej: {
                tekst: "Det er helt almindeligt. De fleste beskrivelser mangler en lille del – og en ufærdig idé er netop ufærdig. Vil du arbejde lidt med det, eller er det godt nok for nu?",
                knapper: [
                    { id: "arbejd", text: "Ja, lad os arbejde med det" },
                    { id: "godtNok", text: "Det er godt nok for nu" }
                ]
            }
        },
        answerKey: "eftersynSvar",
        next: null /* motoren: "arbejd" → 2.1 (beskrivelsen øverst i hele Modul 2); ellers → 5.1 */
    },

    /*---- Vej: Hele vejen ----*/

    "1.6": {
        id: "1.6", modul: 1, type: "sigDet",
        heading: "Sig det, som du ville sige det",
        paragraphs: [
            "Vi starter i dit rum, ikke ved tastaturet. Vælg én af de her situationer, og skriv et par sætninger, præcis som du ville sige dem til en klient. Ikke som du tror, det bør lyde – som det faktisk lyder, når du er dig."
        ],
        /*---- Id'erne gemmes i `klientSituation` - ret kun teksterne ----*/
        situationer: [
            { id: "velkommen", text: "Du byder en ny klient velkommen" },
            { id: "forklarer", text: "Du forklarer, hvad der skal ske i en behandling" },
            { id: "nervoes", text: "En klient fortæller, at hun er lidt nervøs" }
        ],
        tip: "Tip: Sig det højt først, og skriv det bagefter. Det er der, din stemme er.",
        feltLabel: "Dine sætninger",
        /*---- Refleksionen ligger skjult under feltet og vises, når hun trykker `visKnap`. Så skifter knappen til `nextButtonText` ----*/
        visKnap: "Det er sådan, jeg lyder",
        refleksion: [
            "Læs det, du lige har skrevet. Det er din stemme, som den lyder, når du ikke tænker over det. Læg mærke til den: Hvilke ord bruger du? Er sætningerne korte eller lange? Lyder det varmt, roligt, tydeligt – eller noget helt fjerde?",
            "Mange skriver helt anderledes, når de sætter sig for at lave en tekst til hjemmesiden. Mere stift. Mere korrekt. Mindre dem selv. Det her er det, vi gerne vil have med over."
        ],
        /*---- Guide-linjen og idé-bank-hintet står inde i refleksionen (ikke nederst som på andre skærme), så de først ses, når den foldes ud ----*/
        refleksionGuide: { navn: "Heidi", citat: "Du skal ikke lære at lyde som en dygtig behandler. Du skal finde en måde at skrive på, hvor andre kan mærke den behandler, du allerede er." },
        refleksionIdeBank: { tekst: "Var der en sætning her, der lød præcis som dig? Læg den i idé-banken." },
        nystartet: {
            paragraphs: [
                "Vi starter et sted, du kender, ikke ved tastaturet. Vælg én af de her situationer, og skriv et par sætninger, præcis som du ville sige dem. Ikke som du tror, det bør lyde – som det faktisk lyder, når du er dig."
            ],
            situationer: [
                { id: "veninde", text: "En veninde spørger, hvad du egentlig laver, og hvorfor du har valgt det" },
                { id: "familie", text: "Du fortæller familien om dit fag" },
                { id: "selvKlient", text: "Du tænker på, hvordan du selv gerne vil mødes, når du er klient – skriv det, du gerne ville høre" }
            ],
            refleksion: [
                "Læs det, du lige har skrevet. Det her er et første bud på din stemme. Den bliver tydeligere, når du begynder at møde dine klienter – men du har allerede noget at tage udgangspunkt i. Læg mærke til den: Hvilke ord bruger du? Er sætningerne korte eller lange? Lyder det varmt, roligt, tydeligt – eller noget helt fjerde?"
            ]
        },
        nextButtonText: "Hvad skal klienten høre?",
        next: "2.1"
    },

    /*---- Modul 2 — Det, klienten skal høre (hele vejen) ----*/

    "2.1": {
        id: "2.1", modul: 2, type: "retning",
        heading: "Hvad skal hun sidde tilbage med?",
        paragraphs: [
            "Før vi finder ud af, hvordan din praksis lyder, ser vi på, hvor du gerne vil hen. Når en kommende klient har læst noget fra dig – en tekst på din hjemmeside, et opslag, en besked – hvad håber du så, hun sidder tilbage med? Vælg én eller to."
        ],
        options: [
            { id: "velkommen", text: "Jeg føler mig velkommen" },
            { id: "forstaaet", text: "Jeg føler mig forstået" },
            { id: "taenkeOver", text: "Jeg har fået noget at tænke over" },
            { id: "naesteSkridt", text: "Jeg har lyst til at tage næste skridt" },
            { id: "tryg", text: "Jeg føler mig tryg ved at kontakte hende" },
            { id: "vedHvad", text: "Jeg ved præcis, hvad jeg får" }
        ],
        egetSvarLabel: "Mit eget svar",
        /*---- Højst to i alt (et eget svar tæller med). Prøver hun at vælge en tredje, vises `maxBesked` ----*/
        max: 2,
        maxBesked: "Vælg de to, der betyder mest. De andre forsvinder ikke – de er bare ikke det første, du vil have, hun mærker.",
        nystartet: {
            linje: "Du har ikke klienter, der har læst dine tekster endnu – så tænk på den klient, du gerne vil have."
        },
        answerKey: "retning",
        nextButtonText: "Videre",
        next: null /* motoren: 2.2, hvis hun har en brandpersonlighed fra Hvem er du; ellers 2.4 */
    },

    /*---- Vej: Med brandpersonlighed (træk med navn fra Hvem er du) ----*/

    "2.2": {
        id: "2.2", modul: 2, type: "traekOversigt",
        heading: "Fra oplevelse til lyd",
        paragraphs: [
            "Du har allerede fundet ud af, hvordan din praksis skal <em>opleves</em>. Det gælder det hele: dit rum, din booking, dine priser, din måde at tage imod på. Nu skal vi finde ud af, hvordan det <em>lyder</em>, når du skriver.",
            "Du skal ikke finde nye ord. Vi tager dine træk ét ad gangen og oversætter dem til sprog. Nogle passer lige over. Andre hedder noget lidt andet på skrift. Og nogle hører mere til i rummet end i teksten."
        ],
        nextButtonText: "Lad os oversætte",
        next: null /* motoren viser én 2.3 pr. træk */
    },
    "2.3": {
        id: "2.3", modul: 2, type: "oversaet",
        gentages: "traek",
        heading: "Hvordan lyder {navn}?",
        paragraphs: ["Din praksis skal opleves <strong>{navn}</strong>. Hvordan lyder det, når du skriver?"],
        /*---- Id'erne gemmes i `oversaettelse[].valg` - ret kun teksterne ----*/
        options: [
            { id: "samme", text: "Det samme ord passer" },
            { id: "andetOrd", text: "På skrift hedder det noget andet" },
            { id: "udeladt", text: "Det hører mere til i rummet end i mine tekster" }
        ],
        andetOrd: { label: "Mit ord på skrift", hjaelp: "Fx faglig → klar, hjemlig → personlig" },
        fields: [
            { id: "saadan", label: "Sådan lyder det" },
            { id: "ikkeSaadan", label: "Sådan lyder det ikke" }
        ],
        hjaelpelinje: "Skriv om sproget – ordene, sætningerne, rytmen. Ikke om det, du gør.",
        /*---- Kun i den første af boblerne ----*/
        eksempel: {
            kunFoerste: true,
            tekst: "Ahmed, massør, har trækket <strong>ligetil</strong>. I hans brandpersonlighed står der: <em>\"Klare priser, korte beskeder og ingen fremmedord.\"</em> Det handler om, hvad han gør. Oversat til lyd: <em>Sådan:</em> \"Korte sætninger. Jeg siger tingene, som de er, og skriver 'du' til klienten.\" <em>Ikke sådan:</em> \"Så kort, at det lyder afvisende.\""
        },
        /*---- Kun hvis der findes ord eller stil fra Billeder. {billeder} = stil og ord adskilt af " · " ----*/
        billederLinje: "Dine billeder skal føles: {billeder}. Det, man ser, og det, man hører, skal gerne hænge sammen.",
        nextButtonText: "Videre",
        next: null /* motoren: næste træk; efter det sidste 2.7 - eller 2.4, hvis der kun er ét eller intet ord tilbage */
    },

    /*---- Vej: Uden brandpersonlighed (eller for at finde flere ord) ----*/

    "2.4": {
        id: "2.4", modul: 2, type: "tekstproever",
        heading: "Hvilken lyder som dig?",
        paragraphs: [
            "Her er den samme lille besked, skrevet på fem forskellige måder. Den handler om en klients første behandling. Ingen af dem er forkerte – de lyder bare forskelligt. Læs dem, gerne højt, og mærk efter: Hvilken lyder mest som din praksis?",
            "Vælg ikke den, der lyder bedst. Vælg den, du lettest kan forestille dig selv skrive eller sige."
        ],
        /*---- Vises øverst, når hun kommer fra 2.3 og har udeladt de fleste træk ----*/
        faaTraekTekst: "Det giver god mening – mange træk viser sig i det, du gør, mere end i det, du skriver. Lad os finde et par ord, der hører særligt til dine tekster.",
        /*---- Id'erne gemmes i `tekstproeverSvar` - ret kun teksterne. Selve prøverne står i TEKSTPROEVER øverst i filen ----*/
        vurderinger: [
            { id: "lyderSomMig", text: "Det lyder som mig" },
            { id: "lidt", text: "Lidt" },
            { id: "ikkeMig", text: "Ikke mig" }
        ],
        /*---- Kun hvis hun ikke har været i Hvem er du (motoren fjerner skiltet ellers) ----*/
        seOgsaa: { maal: "hvem-er-du", tekst: "Hvordan din praksis skal opleves – det kan gøre det lettere at finde ud af, hvordan den skal lyde." },
        answerKey: "tekstproeverSvar",
        nextButtonText: "Videre",
        next: "2.5"
    },
    "2.5": {
        id: "2.5", modul: 2, type: "treOrd",
        heading: "Dine tre ord",
        paragraphs: [
            "Find nu de ord, din praksis skal lyde som – ord, der kan bære det, du gerne vil have, at klienten sidder tilbage med. Nogle af dem er allerede markeret ud fra de tekster, du valgte. Du må gerne vælge andre."
        ],
        /*---- Selve ordene står i ORDLISTE øverst i filen ----*/
        egetOrd: "Mit eget ord",
        hjaelpelinje: "Vælg det, din praksis lyder som – ikke det, der lyder pænest.",
        /*---- Højst tre i alt (inkl. et ord, hun har med fra 2.3) ----*/
        max: 3,
        maxBesked: "Vælg de tre, der lyder mest som dig. De andre kan du stadig bruge, når du skriver.",
        faerre: {
            tekst: "Du har {antal}. Vi anbefaler tre, men to ærlige ord er bedre end tre, hvor det sidste er valgt for at nå antallet.",
            kigMere: "Jeg kigger lidt mere",
            fortsaet: "Jeg fortsætter med dem, jeg har"
        },
        nextButtonText: "Det er dem",
        next: null /* motoren viser én 2.6 pr. nyt ord og går så til 2.7 */
    },
    "2.6": {
        id: "2.6", modul: 2, type: "skriv",
        gentages: "ord",
        heading: "{navn}",
        paragraphs: [
            "Et ord kan betyde mange ting, og det kan skride lidt, hvis man ikke passer på. Varm kan blive klistret. Klar kan blive kold. Derfor beskriver du både, hvordan det skal lyde – og hvordan det ikke skal lyde."
        ],
        fields: [
            { id: "saadan", label: "Sådan lyder det" },
            { id: "ikkeSaadan", label: "Sådan lyder det ikke" }
        ],
        hjaelpelinje: "Skriv om sproget – ordene, sætningerne, rytmen.",
        /*---- Kun i den første af boblerne ----*/
        eksempel: {
            kunFoerste: true,
            tekst: "Lise, zoneterapeut, har valgt <strong>rolig</strong>. <em>Sådan:</em> \"Jeg skriver i hele, rolige sætninger og giver mig tid til at forklare.\" <em>Ikke sådan:</em> \"Langsom og uklar, så man ikke kan finde tid og pris.\""
        },
        nextButtonText: "Videre",
        next: null /* styret af ord-køen; efter det sidste 2.7 */
    },

    /*---- Begge veje mødes her ----*/

    "2.7": {
        id: "2.7", modul: 2, type: "haengerSammen",
        heading: "Hænger det sammen?",
        paragraphs: ["Her er det, klienten skal sidde tilbage med, og de ord, din praksis skal lyde som. Kan ordene bære retningen?"],
        retningLabel: "Det skal klienten sidde tilbage med",
        ordLabel: "Det skal din praksis lyde som",
        /*---- Id'erne gemmes i `retningOgOrd` - ret kun teksterne ----*/
        options: [
            { id: "passer", text: "Ja, de passer sammen", response: "Godt. Så har du både en retning og en stemme, der kan tage dig derhen." },
            { id: "traekker", text: "Noget trækker i hver sin retning", response: "Det er ikke en fejl – det er værd at lægge mærke til. Fx kan \"rolig\" og \"lyst til at tage næste skridt\" godt leve sammen, men det kræver, at du også siger tydeligt, hvordan man booker. Vil du justere et ord, eller beholde det hele og høre, hvordan det lyder, når du læser højt senere?" }
        ],
        justerKnap: "Justér et ord",
        justerSpoergsmaal: "Hvilket ord vil du justere?",
        beholdKnap: "Jeg beholder det",
        guideLine: "En stemme behøver ikke være én ting. Den skal bare kunne genkendes.",
        guideAvatar: "Sophia",
        ideBank: { tekst: "Er der et af dine ord, du gerne vil kunne høre i et navn eller en overskrift? Læg det i idé-banken." },
        answerKey: "retningOgOrd",
        nextButtonText: "Videre til dine ord",
        next: null /* motoren: 3.1 - eller ordets boble (2.3/2.6) og tilbage hertil ved "Justér et ord" */
    },

    /*---- Modul 3 — Dine ord (hele vejen) ----*/

    "3.1": {
        id: "3.1", modul: 3, type: "ordLister",
        heading: "Ord med en ladning",
        paragraphs: [
            "Alle ord bærer en ladning. De giver en bestemt energi videre til den, der læser. Nogle ord åbner og løfter, så klienten slapper af og får lyst til at læse videre. Andre ord presser, tynger eller skaber afstand – også selvom de er pænt ment.",
            "Det handler ikke om gode og dårlige ord. Det handler om, hvilken energi du gerne vil give videre fra din praksis. Kig på det, du skrev, og på de tekster, du selv møder hos andre. Hvilke ord har en ladning, der passer til dig – og hvilke vil du hellere undgå?",
            "Der er ingen regler her. Skriver du langt, poetisk eller gentager du bestemte ord, er det en del af din stemme."
        ],
        /*---- De to lister med egne ord-kort. Id'erne "passer" og "undgaa" bruges af motoren - ret kun teksterne. `fold` = lille link, der kan foldes ud under listen ----*/
        lister: [
            { id: "passer", titel: "Ord med en ladning, der passer til min praksis", hjaelp: "Fx \"lande\", \"tag dig god tid\", \"nysgerrig\", \"sammen\"" },
            {
                id: "undgaa", titel: "Ord med en ladning, jeg hellere vil undgå", hjaelp: "Fx \"kæmpe med\", \"lider af\", \"du skal\", \"problem\", \"fastlåst\", \"desværre\"",
                fold: {
                    link: "Hvad kan en negativ ladning være?",
                    tekst: "Det er ofte ord, der gør klienten mindre, end hun er (\"lider af\", \"kan ikke\"), ord, der presser (\"du skal\", \"nu\"), eller ord, der får det hele til at lyde tungere (\"kæmpe med\", \"problem\"). Mange bruger dem uden at tænke over det. Du må gerne bruge dem, hvis de passer til dig – men det er godt at vælge dem bevidst."
                }
            }
        ],
        feltLabel: "Skriv et ord eller en vending",
        /*---- Mindst ét ord i én af listerne for at gå videre ----*/
        kraeverOrd: true,
        nextButtonText: "Videre",
        next: "3.2"
    },
    "3.2": {
        id: "3.2", modul: 3, type: "skriv",
        heading: "Dine klienters ord",
        paragraphs: [
            "Når dine klienter fortæller, hvorfor de kommer, hvilke ord bruger de så? Ikke dine ord for det – deres. Det er gode ord at have med i dine tekster, for så kan en ny klient genkende sig selv, når hun læser."
        ],
        nystartet: {
            paragraphs: [
                "Tænk på de mennesker, du gerne vil hjælpe. Når de fortæller, hvad de slås med, hvilke ord tror du så, de bruger? Ikke fagets ord – deres. Det er et første bud, og det bliver skarpere, når du begynder at lytte til dem."
            ]
        },
        /*---- Findes målgruppens egne ord (fra "Hvem kan du bedst hjælpe?"), skifter motoren til denne udgave: hun vælger blandt ordene i stedet for at skrive dem, delt i to grupper. Se hentMaalgruppeOrd() i motoren ----*/
        medMaalgruppe: {
            type: "ordValg",
            gruppeHoert: "Mine klienters ord",
            gruppeForeloebige: "Foreløbige bud på mine kommende klienters ord",
            paragraphs: [
                "Det her er de ord, du har hørt dine klienter bruge om det, de kommer med. Det er gode ord at have med i dine tekster – for så kan en ny klient genkende sig selv, når hun læser. Tryk på dem, du gerne vil bruge."
            ]
        },
        fields: [
            { id: "k1", kort: true, label: "Ord eller vending" },
            { id: "k2", kort: true },
            { id: "k3", kort: true },
            { id: "k4", kort: true },
            { id: "k5", kort: true }
        ],
        hjaelpelinje: "Klienternes egne ord kan godt have en tung ladning – fx \"stresset\" eller \"presset\". Det er helt i orden at bruge dem, når det er hendes beskrivelse af sig selv. Så føler hun sig forstået.",
        kraeverTekst: true,
        springOver: { tekst: "Spring over", somKnap: true },
        /*---- Kun hvis målgruppens ord ikke findes (motoren fjerner skiltet ellers) ----*/
        seOgsaa: { maal: "hvem-kan-du-hjaelpe", tekst: "Hvordan du finder ud af, hvem du bedst kan hjælpe – og lytter til, hvordan de selv taler." },
        nextButtonText: "Videre",
        next: "3.3"
    },
    "3.3": {
        id: "3.3", modul: 3, type: "fagsprog",
        heading: "Fagsprog",
        paragraphs: [
            "Fagsprog er hverken godt eller skidt. Det kommer an på, hvem du skriver til. Nogle klienter forventer fagets ord – de viser, at du ved, hvad du taler om. Andre falder fra, hvis de ikke forstår dem. Hvordan er det med dine klienter?"
        ],
        /*---- Id'erne gemmes i `fagsprog` - ret kun teksterne. `kort` er den korte udgave til opsamlingen i 3.6 og tone-briefen ----*/
        options: [
            { id: "ja", text: "De kender fagets ord og forventer dem", kort: "Jeg bruger fagets ord aktivt.", response: "Så brug dem aktivt. Det er en del af din stemme, og det skaber tillid hos dem, der ved, hvad de leder efter." },
            { id: "afhaenger", text: "Det er forskelligt", kort: "Jeg bruger fagordet og forklarer det kort første gang.", response: "Så kan du bruge fagordet og forklare det kort første gang – fx \"zoneterapi, hvor jeg arbejder med punkter under fødderne\". Så føler ingen sig udenfor, og dem, der kender ordet, genkender det." },
            { id: "nej", text: "De fleste kender dem ikke", kort: "Jeg siger det, som klienten selv ville sige det.", response: "Så sig det, som klienten selv ville sige det. Du må gerne nævne fagordet – men lad det ikke stå alene." },
            { id: "vedIkke", text: "Det ved jeg ikke endnu", kort: "Jeg forklarer fagordene kort, indtil jeg ved, hvad mine klienter foretrækker.", response: "Det er helt fint. Start med at forklare kort, så er du dækket ind begge veje. Du finder hurtigt ud af, hvad dine klienter foretrækker." }
        ],
        /*---- For nystartede står "Det ved jeg ikke endnu" øverst ----*/
        foersteForNystartet: "vedIkke",
        feltLabel: "Et fagord, jeg bruger – og sådan forklarer jeg det",
        feltValgfri: "Valgfrit",
        springOver: { tekst: "Spring over" },
        fagsprogLabel: "Fagsprog",
        nextButtonText: "Videre",
        next: "3.4"
    },
    "3.4": {
        id: "3.4", modul: 3, type: "invitation",
        heading: "Sådan inviterer din praksis",
        paragraphs: [
            "Det er helt i orden at sælge. Det er det, der gør, at klienten kan finde dig og få booket en tid. Spørgsmålet er ikke, <em>om</em> du inviterer – men hvordan det lyder, når din praksis gør det.",
            "Her er den samme invitation på tre måder. Hvilken lyder mest som dig?"
        ],
        /*---- Selve eksemplerne står i INVITATIONER øverst i filen ----*/
        ingenAfDem: "Ingen af dem",
        feltLabel: "Sådan inviterer jeg",
        feltHjaelp: "Én sætning med dine egne ord. Ret gerne i den.",
        tjekliste: {
            gemNoegle: "saadan-lyder-saelger-udtryk",
            titel: "Udtryk, der kan lyde sælger-agtige",
            intro: "Nogle udtryk bruger mange, når de sælger – men de kan give en klang af at være sælger, og den passer ikke til alle praksisser. Sæt kryds ved dem, der ikke passer til din. Så kommer de med på din liste over ord, du hellere vil undgå."
        },
        efterLinje: "At være tydelig om, hvordan man booker, er ikke pres. Det er service.",
        springOver: { tekst: "Spring over" },
        nextButtonText: "Videre",
        next: "3.5"
    },
    "3.5": {
        id: "3.5", modul: 3, type: "choice",
        heading: "Ord, der lover for meget",
        paragraphs: [
            "En sidste ting om ord – og den er vigtig, men ikke farlig. Når man skriver om alternativ behandling, må man ikke love, at en behandling helbreder sygdom. Det gælder alle behandlere, og det er nemt at holde sig til, når man ved det.",
            "Det handler om at beskrive, hvad du gør, og hvordan det er at komme hos dig – ikke om at love en virkning."
        ],
        list: [
            "<em>Sådan:</em> \"Mange kommer hos mig for at finde ro i en travl hverdag.\"",
            "<em>Ikke sådan:</em> \"Jeg kurerer stress.\""
        ],
        afterList: "Vil du lægge de ord, der lover for meget, på din liste over ord, du hellere vil undgå?",
        /*---- "ja" lægger LOEFTE_ORD (øverst i filen) på listen. Ret kun teksterne ----*/
        options: [
            { id: "ja", text: "Ja, læg dem på min liste" },
            { id: "nej", text: "Nej tak" }
        ],
        guideLine: "Du behøver ikke love store livsforandringer. Det er nok, at din klient kan mærke, hvem der er behandleren, hun kommer til.",
        guideAvatar: "Marcus",
        seOgsaa: { maal: "den-gode-praksis", tekst: "Det, du skal vide om regler og jura, når du driver din praksis." },
        answerKey: "loefteOrd",
        nextButtonText: "Videre",
        next: "3.6"
    },
    "3.6": {
        id: "3.6", modul: 3, type: "ordLister",
        heading: "Dine ord samlet",
        paragraphs: [
            "Det her er dine ord. Ikke regler, du skal følge – men en lille ordbog over din stemme og den energi, du gerne vil give videre. Når du skriver, kan du kigge på den og mærke efter: lyder det her som mig?"
        ],
        /*---- To kolonner (under hinanden på smal skærm). Klienternes ord står med under "passer". Hendes invitation og hendes valg om fagsprog står som linjer under (motoren giver dem) ----*/
        toKolonner: true,
        lister: [
            { id: "passer", titel: "Ord, der passer til min praksis" },
            { id: "undgaa", titel: "Ord, jeg hellere vil undgå" }
        ],
        feltLabel: "Skriv et nyt ord",
        invitationLabel: "Sådan inviterer jeg",
        ideBank: { tekst: "Er der et ord her, der kunne blive til en overskrift eller en del af et navn? Læg det i idé-banken." },
        nextButtonText: "Videre",
        next: "4.1"
    },

    /*---- Modul 4 — Mød klienten, hvor hun er (hele vejen) ----*/

    "4.1": {
        id: "4.1", modul: 4, type: "text",
        heading: "Samme stemme, forskellige rum",
        paragraphs: [
            "Du lyder ikke ens, når du skriver et glad opslag, og når du svarer en klient, der har det svært. Det skal du heller ikke. Det gør du allerede hver dag i dit rum: du møder hver klient, hvor hun er – og du er stadig dig.",
            "Det er det samme, når du skriver. Din stemme er den samme. Det er bare lyden, der tilpasser sig situationen. Og du behøver ikke overveje hvert ord. Du ved godt, hvordan man møder et menneske."
        ],
        guideLine: "Stol på det, du allerede kan i rummet. Det virker også på skrift.",
        guideAvatar: "Heidi",
        nextButtonText: "Lad mig prøve",
        next: "4.2"
    },
    "4.2": {
        id: "4.2", modul: 4, type: "situationer",
        heading: "Vælg to situationer",
        paragraphs: ["Vælg to situationer, du gerne vil prøve din stemme af i. Tag gerne nogle, der er forskellige – eller dem, du synes er sværest."],
        /*---- Selve situationerne står i SITUATIONER øverst i filen ----*/
        antal: 2,
        nojesLink: "Jeg vil hellere nøjes med én",
        nextButtonText: "Videre",
        next: null /* motoren viser én 4.3 pr. valgt situation og går så til 4.4 */
    },
    "4.3": {
        id: "4.3", modul: 4, type: "skriv",
        gentages: "situation",
        /*---- Overskrift og første linje kommer fra situationen (SITUATIONER øverst i filen) ----*/
        heading: "{navn}",
        paragraphs: ["{hjaelp}"],
        fields: [{ id: "tekst", rows: 5 }],
        hjaelpelinje: "Det er helt fint at skrive bare én linje.",
        /*---- "Videre" er aktiv, så snart der står noget i feltet ----*/
        kraeverTekst: true,
        nextButtonText: "Videre",
        next: null /* styret af situations-køen; efter den sidste 4.4 */
    },
    "4.4": {
        id: "4.4", modul: 4, type: "kunneDuHoere",
        heading: "Kunne du høre dig selv?",
        paragraphs: ["Du behøver ikke have skrevet perfekte tekster. Det vigtigste er, at du har prøvet din stemme af."],
        spoergsmaalTo: "De lyder forskelligt – og det skal de. Kan du høre dig selv i begge?",
        spoergsmaalEn: "Kan du høre dig selv i den?",
        /*---- Id'erne "ja" og "ikkeHelt" bruges af motoren - ret kun teksterne. `textTo` bruges, når hun har skrevet to tekster ----*/
        options: [
            { id: "ja", text: "Ja, det er mig", response: "Så kan din stemme følge med, uanset hvor du skriver. Det er præcis det, det handler om." },
            { id: "ikkeHelt", text: "Den lyder ikke helt som mig", textTo: "Den ene lyder ikke helt som mig", response: "Godt, du kan høre det." }
        ],
        hvilkenSpoergsmaal: "Hvilken?",
        ikkeHeltSpoergsmaal: "Vil du skrive den om, eller tage den med og læse den højt om lidt – så kan du høre, hvor den skurrer?",
        skrivOmKnap: "Skriv den om",
        tagMedKnap: "Jeg tager den med",
        nextButtonText: "Lad os læse højt",
        next: null /* motoren: "Skriv den om" → situationens 4.3 og tilbage hertil; ellers 5.1 */
    },

    /*---- Modul 5 — Læs det højt (alle; eftersyns-vejen kommer ind her) ----*/

    "5.1": {
        id: "5.1", modul: 5, type: "text",
        heading: "Ørerne hører mere end øjnene",
        paragraphs: [
            "Når du læser en tekst med øjnene, springer du let hen over det, der ikke lyder som dig. Når du læser den højt, hører du det med det samme: sætningen, du snubler over, ordet, du aldrig ville sige, stedet, hvor du pludselig lyder som en anden.",
            "Det her er ikke en korrekturopgave. Du skal ikke lede efter kommafejl eller perfekte formuleringer. Du skal bare lytte."
        ],
        nextButtonText: "Vælg en tekst",
        next: "5.2"
    },
    "5.2": {
        id: "5.2", modul: 5, type: "vaelgTekst",
        heading: "Hvilken tekst vil du læse?",
        paragraphs: ["Vælg én tekst at læse højt."],
        /*---- Valgene. Motoren viser kun dem, der findes, i rækkefølgen: forslag → tekster fra rummet → eksisterende tekst → ny prøvetekst (Heidi, runde 5). Id'erne bruges som `kilde` i `hoejtlaesningTekst` - ret kun teksterne ----*/
        valg: {
            forslag: "Det, rummet foreslår",
            situation: "En af mine situationer: {titel}",
            saetninger: "Mine sætninger fra starten",
            eftersyn: "Min tekst fra starten",
            vaerdi: "Det, der gør min praksis til noget særligt",
            eksisterende: "En tekst fra min hjemmeside eller et opslag",
            ny: "Jeg skriver en lille prøvetekst"
        },
        /*---- Under "Det, der gør min praksis til noget særligt" (kun når "Din værdi og plads på markedet" findes) ----*/
        vaerdiLinje: "Giv den lyd – læs den højt, og hør, om den lyder som dig.",
        nyStartsaetning: "Hos mig …",
        nyNystartetLinje: "Du behøver ikke have en hjemmeside eller et opslag endnu. Skriv tre linjer, som du kunne forestille dig at bruge, når du fortæller om din praksis.",
        nyFeltLabel: "Min prøvetekst",
        nextButtonText: "Nu læser jeg højt",
        next: "5.3"
    },
    "5.3": {
        id: "5.3", modul: 5, type: "hoejtlaesning",
        heading: "Læs højt, og lyt",
        paragraphs: ["Læs teksten højt – gerne i den stemme, du bruger, når du taler med en klient. Lyt bagefter efter de her tre ting:"],
        udenTekst: "Find din tekst frem, og læs den højt.",
        /*---- Id'erne gemmes i `hoejtlaesningSvar` - ret kun teksterne. `fremhaevet` står med fed ----*/
        spoergsmaal: [
            { id: "somMig", tekst: "Lyder det som noget, jeg selv ville sige?" },
            { id: "afslappet", tekst: "Lyder jeg lige så afslappet, som jeg er i mit rum?" },
            { id: "staaInde", tekst: "Kan jeg stå inde for det, der står?", fremhaevet: true }
        ],
        svarMuligheder: [{ id: "ja", text: "Ja" }, { id: "ikkeHelt", text: "Ikke helt" }],
        responser: {
            alleJa: "Så har du en tekst, der lyder som dig – og som du kan stå inde for. Den kan du bruge som eksempel i din tone-brief om lidt.",
            noget: "Godt lyttet. Det er små ting, og nu ved du, hvor de sidder. Vil du justere teksten lidt?",
            staaIkkeInde: "Det er vigtigt, at du lagde mærke til det. En tekst, du ikke kan stå inde for, kommer til at lyde forkert – uanset hvor pæn den er. Vil du justere den?"
        },
        guideLine: "Det er ikke kommaerne, der tæller. Det er, om du kan genkende dig selv.",
        guideAvatar: "Marcus",
        /*---- Fold-ud-justeringen, der vises ved et "Ikke helt" ----*/
        juster: {
            link: "Justér teksten",
            tekst: "Ret de steder, hvor du snublede, eller hvor det ikke lød som dig. Du skal ikke gøre den perfekt – bare mere dig. Læs den højt igen bagefter.",
            feltLabel: "Din tekst",
            feltLabelUdefra: "Sæt din tekst ind her, hvis du vil rette i den",
            igenKnap: "Jeg har læst den højt igen",
            igenSpoergsmaal: "Lyder den mere som dig nu?",
            igenValg: [
                { id: "ja", text: "Ja", response: "Så har du en tekst, du kan bruge som eksempel." },
                { id: "lidt", text: "Lidt", response: "Det er helt fint. Den bliver bedre, jo oftere du læser dine tekster højt." }
            ]
        },
        nextButtonText: "Videre",
        next: "5.4"
    },
    "5.4": {
        id: "5.4", modul: 5, type: "lyderSomStemmen",
        heading: "Lyder den som din stemme?",
        paragraphs: ["Et sidste lille kig: lyder teksten som den stemme, du har fundet?"],
        stemmeLabel: "Din stemme",
        beskrivelseLabel: "Din beskrivelse",
        /*---- Id'erne gemmes i `lyderSomStemmen` - ret kun teksterne. "ikkeRigtig" gør, at "Mine ord, og hvordan de lyder" står under "vende tilbage til" i 6.3 ----*/
        options: [
            { id: "ja", text: "Ja", response: "Så hænger din stemme og din tekst sammen. Det er der, det begynder at blive let at skrive." },
            { id: "noget", text: "Noget af den", response: "Det er helt normalt. En tekst behøver ikke rumme alle dine ord på én gang – en kort sms lyder anderledes end din forside. Det vigtige er, at intet går imod din stemme." },
            { id: "ikkeRigtig", text: "Ikke rigtig", response: "Så kan det være teksten, der skal justeres – eller din beskrivelse af stemmen, der skal kigges på igen. Begge dele er helt i orden. Du kan markere det i tjeklisten om lidt, så du ved, hvad du vil vende tilbage til." }
        ],
        answerKey: "lyderSomStemmen",
        nextButtonText: "Saml det hele",
        next: "6.1"
    },

    /*---- Modul 6 — Din tone-brief og din brandguide (alle) ----*/

    "6.1": {
        id: "6.1", modul: 6, type: "opsamling",
        heading: "Det, man også kalder tone of voice",
        paragraphs: ["Tag et øjeblik og kig på det, du har fundet."],
        /*---- Hendes arbejde vises i en lille boks mellem første afsnit og resten (motoren samler det i recapFor()) ----*/
        efterOpsamling: [
            "Det er ikke noget, du har fundet på. Det er din stemme – sat ord på.",
            "Det, du har arbejdet med her, kalder man <em>tone of voice</em>. Det er det faglige ord for, hvordan en virksomhed lyder – og det er godt at kende. For en dag får du måske hjælp til en tekst. Af en tekstforfatter, en designer, en, der laver din hjemmeside, eller et værktøj. Så er det ofte det første, de spørger om: \"Hvad er din tone of voice?\" Nu har du svaret.",
            "Men først og fremmest er det til dig. Når du sidder med et opslag, en besked eller en side på din hjemmeside, kan du tage den frem og mærke efter: lyder det her som min praksis?"
        ],
        nextButtonText: "Vis mig min tone-brief",
        next: "6.2"
    },
    "6.2": {
        id: "6.2", modul: 6, type: "toneBrief",
        heading: "Din tone-brief",
        paragraphs: ["Her er din tone-brief. Den er samlet af det, du allerede har lavet – du skal ikke skrive noget nyt. Øverst står din huskeseddel: den korte udgave, du kan kigge på, hver gang du skal skrive noget. Resten kan du folde ud."],
        huskeseddelTitel: "Huskeseddel",
        /*---- De fem linjer. Id'erne bruges i `toneBrief.huskeseddel` - ret kun teksterne. `husk` er den faste linje (redigeres i HUSK_LINJE øverst i filen) ----*/
        huskeseddel: [
            { id: "lyder", label: "Min praksis lyder" },
            { id: "retning", label: "Klienten skal sidde tilbage med" },
            { id: "bruger", label: "Jeg bruger" },
            { id: "undgaar", label: "Jeg undgår" },
            { id: "husk", label: "Husk" }
        ],
        heleBriefen: "Hele briefen",
        /*---- De fem dele. Id'erne bruges i `toneBrief` - ret kun teksterne ----*/
        dele: [
            { id: "karakter", label: "Sådan skal min praksis lyde" },
            { id: "retning", label: "Det skal klienten sidde tilbage med" },
            { id: "sprog", label: "Mine ord" },
            { id: "saadanIkkeSaadan", label: "Sådan og ikke sådan" },
            { id: "tekstproeve", label: "Sådan lyder jeg" }
        ],
        /*---- Linjerne inde i "Mine ord" ----*/
        sprogLinjer: {
            passer: "Ord, der passer",
            undgaa: "Ord, jeg hellere vil undgå",
            klientOrd: "Mine klienters ord",
            foreloebige: "Foreløbige bud på mine kommende klienters ord",
            fagsprog: "Sådan bruger jeg fagsprog",
            fagord: "Et fagord, jeg bruger",
            invitation: "Sådan inviterer jeg"
        },
        saadan: "Sådan",
        ikkeSaadan: "Ikke sådan",
        /*---- Valget af tekstprøve i del 5. Kun tekster, der findes; en tekst, hun ikke kunne stå inde for (5.3), vises ikke ----*/
        tekstproeveValg: "Vælg den tekst, der skal stå her:",
        tekstproeveKilder: {
            justeret: "Den tekst, du justerede",
            hoejtlaest: "Den tekst, du læste højt",
            saetninger: "Dine sætninger fra starten",
            situation: "{titel}",
            eftersyn: "Din tekst fra starten"
        },
        tom: "Kan skrives ind senere",
        kopierHuskeseddel: "Kopiér huskesedlen",
        kopierBrief: "Kopiér hele briefen",
        gemKnap: "Gem",
        kopieret: "Kopieret. Du kan sætte den ind, hvor du har brug for den.",
        ikkeKopieret: "Det lykkedes ikke at kopiere. Du kan markere teksten og kopiere den selv.",
        gemt: "Gemt.",
        efterLinje: "Briefen er en huskeseddel, ikke en kontrakt. Den må gerne vokse med din praksis.",
        nextButtonText: "Videre",
        next: "6.3"
    },
    "6.3": {
        id: "6.3", modul: 6, type: "stemmeTjekliste",
        heading: "Hvad kan du bruge nu?",
        paragraphs: ["Ikke alt behøver at være på plads på én gang. Sæt kryds ved de dele, du kan bruge nu. Dem uden kryds er dem, du vil vende tilbage til – og det er helt i orden."],
        tjeklisteTitel: "Det kan jeg bruge nu",
        mailAfsender: "Sendt fra DUF, Branding.",
        /*---- Delene og reglerne for dem står i TJEKLISTE_DELE øverst i filen ----*/
        ikkeArbejdetTitel: "Det har du ikke arbejdet med endnu",
        ikkeArbejdetLinje: "Du kan altid gå tilbage og tage dem, når du har lyst.",
        responser: {
            klar: "Så er din stemme klar til brug. Du kan altid komme tilbage og justere.",
            vendeTilbage: "Godt, du ved, hvad du vil vende tilbage til. De dele står i din brandguide med en lille markering, så du kan finde dem igen.",
            nystartet: "Når dine første klienter kommer, så læs din tone-brief igen. Det er der, du hører, om den holder."
        },
        nextButtonText: "Videre",
        next: "6.4"
    },
    "6.4": {
        id: "6.4", modul: 6, type: "biografi",
        heading: "To linjer om dig selv",
        paragraphs: ["En lille ekstra øvelse, hvis du har lyst. Skriv to linjer om dig selv – i din praksis' stemme. Ikke en hel \"Om mig\"-side, bare et lille bud på, hvordan den kunne lyde. Du bestemmer selv, hvor personligt det er."],
        /*---- Startsætningerne står i STARTSAETNINGER øverst i filen ----*/
        feltLabel: "Mine to linjer",
        medKnap: "Med i min biografi",
        ordLinje: "Dine ord",
        ideBank: { tekst: "Kom der en formulering, du gerne vil bruge et andet sted? Læg den i idé-banken." },
        springOver: { tekst: "Spring over" },
        nextButtonText: "Videre",
        next: "6.5"
    },
    "6.5": {
        id: "6.5", modul: 6, type: "brandguide",
        heading: "Din brandguide · Stemme",
        paragraphs: ["Her er den del af din brandguide, der handler om, hvordan din praksis lyder."],
        del: {
            titel: "04 · Stemme",
            dato: "Senest gemt",
            vendeTilbage: "Vil vende tilbage til",
            ikkeArbejdet: "Ikke arbejdet med endnu"
        },
        tom: "Kan skrives ind senere",
        brug: {
            intro: "Sådan kan du bruge den:",
            punkter: [
                "<em>Når du skriver et opslag eller en besked:</em> kig på din huskeseddel, og læs teksten højt. Lyder det som din praksis?",
                "<em>Når du skal have hjælp til en tekst:</em> giv din tone-brief til den, der skriver.",
                "<em>Når du læser en tekst, en anden har skrevet til dig:</em> lyder den som dig – eller som alle andre?"
            ],
            punkterNystartet: [
                "<em>Når du skriver din første tekst til hjemmesiden:</em> kig på din huskeseddel, og læs teksten højt.",
                "<em>Når du fortæller, at du åbner din praksis:</em> lyder det som dig?",
                "<em>Når du skal have hjælp til en tekst:</em> giv din tone-brief til den, der skriver."
            ]
        },
        gemKnap: "Gem i min brandguide",
        gemt: "Gemt. De andre dele af din brandguide fylder du ud i de andre rum om branding – i den rækkefølge, du selv vil.",
        ikkeGemt: "Det lykkedes ikke at gemme. Har du slået gemning i browseren fra, bliver din brandguide ikke gemt.",
        nextButtonText: "Videre",
        next: "6.6"
    },
    "6.6": {
        id: "6.6", modul: 6, type: "videre",
        heading: "Hvor går du hen nu?",
        paragraphs: ["Din stemme hænger sammen med de andre rum om branding:"],
        /*---- `kunHvisIkkeBesoegt`: vises kun, hvis hun ikke har været i rummet ----*/
        rum: [
            { id: "hvem-er-du", navn: "Hvem er du som behandler?", tekst: "hvordan din praksis skal opleves som helhed. Din stemme kan blive et godt udgangspunkt.", kunHvisIkkeBesoegt: true },
            { id: "hvem-kan-du-hjaelpe", navn: "Hvem kan du bedst hjælpe?", tekst: "når du ved, hvem du skriver til, bliver det lettere at ramme den rigtige lyd." },
            { id: "vaerdi-og-plads", navn: "Din værdi og plads på markedet", tekst: "det, der gør din praksis til noget særligt, skal også have sin lyd." }
        ],
        efterRum: "Du vælger selv, hvor du vil hen – eller om du vil holde en pause først.",
        /*---- Vises kun, når der ligger noget i idé-banken ----*/
        ideBankLinje: "Du har {antal} ting i din idé-bank.",
        guideLine: "Din stemme var der hele tiden. Nu kan du også høre den, når du skriver.",
        guideAvatar: "Sophia",
        nystartet: {
            guideLine: "Din stemme var der hele tiden. Nu kan du også høre den, når du skriver – og den bliver tydeligere, når dine første klienter kommer."
        },
        nextButtonText: "Tilbage til Branding",
        next: null /* motoren: saveAndFinish() gemmer resultatet og sender til vælg rum-siden */
    }
};
