/*
  Startkopi til serverens opgavelager. Bruges kun ved første login, hvis JSON-filen
  uden for public_html endnu ikke findes. Ret ikke denne fil for at ændre den live plan.

  Ligger som en almindelig .js-fil (ikke .json), så siden også virker, når index.html
  åbnes direkte fra computeren uden en server. En .json-fil kan browseren ikke hente dér.

  Felter på en opgave:
    id      – et tal, der ikke må bruges af andre opgaver
    titel   – kort, gerne verbum + hvad
    ejere   – en eller flere af nøglerne i "personer" herunder, fx ["heidi"] eller ["heidi", "sophia"]
    dato    – "ÅÅÅÅ-MM-DD" for at sætte den på en dag i ugeplanen, eller null for to-do-listen
    tid     – valgfri, fx "10:00"
    status  – "ikke-startet", "i-gang" eller "faerdig"
    note    – valgfri, længere tekst. Linjeskift skrives som \n
    links   – valgfri, fx [{ tekst: "Figma", url: "https://..." }]
*/

window.PRAKTIKPLAN = {
    start: "2026-11-30", // mandag i planens første uge (rykket frem fra praktikstart 2027-01-04, Heidi 2026-11-30)
    uger: 17,            // til og med søndag 28. marts 2027 (praktikken er uge 6–17)

    // Farverne er taget fra DUF's paletter i css/_colors.scss
    personer: {
        marcus:  { navn: "Marcus",  farve: "#DE5B23" },
        sophia: { navn: "Sophia", farve: "#2A78D6" },
        heidi: { navn: "Heidi", farve: "#1BAF7A" },
        alle:   { navn: "Fælles", farve: "#4A3AA7" }
    },

    opgaver: [
        {
            id: 1,
            titel: "Kickoff: aftal ugerytme for praktikken",
            ejere: ["alle"],
            dato: "2027-01-04",
            tid: "09:00",
            status: "ikke-startet",
            note: "Eksempel – ret eller slet.\nHvornår mødes vi, og hvornår planlægger vi ugen?"
        },
        {
            id: 2,
            titel: "Undersøg om OnPay kan lave løbende adgangsstyring",
            ejere: ["heidi"],
            dato: "2027-01-05",
            status: "ikke-startet",
            note: "Fra Trello. Svaret (ja/nej + begrundelse) skrives her i noten.\nSpec: \"DUF Teknisk - Betalingsmur\" i Claude-projektet.",
            links: [{ tekst: "OnPay", url: "https://onpay.io" }]
        },
        {
            id: 3,
            titel: "Byg login til DUF vækstunivers",
            ejere: ["sophia", "heidi"],
            dato: null,
            status: "ikke-startet",
            note: "Fra Trello-listen Praktik-periode."
        },
        {
            id: 4,
            titel: "Søgefunktion",
            ejere: ["sophia"],
            dato: null,
            status: "ikke-startet",
            note: "Fra Trello-listen Praktik-periode."
        },
        {
            id: 5,
            titel: "Sæt bohemi.dk op som portal",
            ejere: ["heidi"],
            dato: null,
            status: "ikke-startet",
            note: "Indhold og acceptkriterier udfyldes, når opgaven tages op."
        },
        {
            id: 6,
<<<<<<< Updated upstream
            titel: "Lav intern juridisk guideline for DUF's materiale",
            ejere: ["heidi"],
            dato: "2026-12-02",
            status: "ikke-startet",
            note: "Deadline: 2026-12-02\nHænger sammen med: manuskriptet til \"Din værdi og plads på markedet\" (Branding) – guidelinen skal være klar, før det skrives.\n\nFormål: Alt, DUF anbefaler eller viser som eksempel, skal være lovligt for alternative behandlere at bruge i deres markedsføring. Behandleren skal lovligt kunne sige, at hun kan hjælpe med den forandring, klienten ønsker, uden at love en virkning på sygdom.\n\nLove: autorisationsloven (LBK nr. 1008 af 29/08/2024: § 73 kvaksalveri, § 74 sygdomme forbeholdt læger, § 87 straf) og markedsføringsloven (vildledende markedsføring; Forbrugerombudsmanden fører tilsyn). Undersøg også Styrelsen for Patientsikkerhed og RAB-ordningen.\n\nTrin: 1) saml kilderne, 2) skriv udkast med eksempler på, hvordan man lovligt beskriver den forandring, klienten søger, 3) få det tjekket af en jurist eller en brancheforening, 4) henvis til det i DUF Core Context, 5) gennemgå eksemplerne i de skrevne rum (fx \"Hvem er du som behandler?\").\n\nFærdig når: guidelinen ligger i DUF-projektet med kilder, der kan tjekkes, er tjekket af en med juridisk indsigt, og Core Context henviser til den.\n(Tidligere Trello-kort #107.)"
        },
        {
            id: 7,
            titel: "Byg formular til at rette planen direkte på nettet",
            ejere: ["sophia"],
            dato: null,
            status: "ikke-startet",
            note: "Deadline: ikke sat\nHænger sammen med: opgave 3 (Byg login til DUF vækstunivers) – kun løst. Det er en lille øve-opgave i login og i at gemme data på serveren, som kan give erfaring til den.\nBranch: opgave-7-plan-formular (fra main)\n\nFORMÅL\nTeamet skal kunne tilføje, rette og slette opgaver i planen direkte på nettet (også fra telefonen) uden VS Code og uden at redigere kode. I dag skal man rette i plan/opgaver.js, hvor et manglende komma kan få planen til at gå i stykker.\n\nHVAD SKAL LAVES\nEn lille formular på plan-siden: \"Ny opgave\", \"Ret\" og \"Slet\" med felter til titel, ansvarlig, dato, tid, status, note, links – og nye felter til deadline og sammenhæng med andre opgaver. Opgaverne gemmes på serveren hos Simply, og kun indloggede kan rette.\n\nVIGTIGT AT VIDE FØR START\n- Siden er i dag statiske filer, som GitHub uploader til Simply via FTP ved hvert push til main (.github/workflows/deploy.yml). Uploaden må ikke overskrive de gemte opgaver.\n- Intet kodeord eller login må ligge i repoet (repoet uploades til public_html).\n\nTJEKLISTE\nUndersøg og beslut\n[ ] Tjek, hvad webhotellet hos Simply tilbyder (PHP-version, MySQL-database)\n[ ] Beslut, hvor opgaverne gemmes: en JSON-fil på serveren (enklest) eller en MySQL-tabel\n[ ] Beslut login: ét fælles kodeord for teamet, eller ét login pr. person (god øvelse til opgave 3)\n[ ] Afklar med Heidi: må alle se planen, eller skal den også kræve login?\n[ ] Skriv beslutningerne kort i SÅDAN-VIRKER-DET.md\n\nByg\n[ ] Et lille PHP-script (endpoint) med fire handlinger: hent alle, opret, ret, slet\n[ ] Gem kodeord/forbindelsesoplysninger i en fil på serveren uden for public_html (ikke i repoet)\n[ ] Login med session; tjek login ved hver ændring, ikke kun ved visning\n[ ] Flyt de nuværende opgaver fra plan/opgaver.js over i det nye lager (én gang), og lad plan.js hente derfra\n[ ] Formular i plan/: Ny opgave / Ret / Slet (med \"Er du sikker?\" ved slet)\n[ ] Tjek felterne: titel og ansvarlig skal udfyldes, dato i formatet ÅÅÅÅ-MM-DD\n[ ] Vis deadline og sammenhæng i planen (opdatér plan.js og plan.css)\n[ ] Virker på mobil (store knapper, formular på én kolonne)\n\nSikkerhed\n[ ] Escape al tekst, der vises (så ingen kan indsætte kode via en opgave)\n[ ] Kun HTTPS\n[ ] Backup: gem en kopi af opgaverne før hver ændring, eller en \"Download alle\"-knap\n\nOvergang\n[ ] Ret deploy.yml, så datafilen ikke uploades/overskrives (exclude), hvis den ligger i public_html\n[ ] Opdatér CLAUDE.md: reglen om, at plan/opgaver.js må committes direkte på main, gælder ikke længere, når planen gemmes på serveren\n[ ] Opdatér skillen/dokumentationen om, hvor opgaverne ligger\n\nFærdig når\n[ ] Testet på mobil og desktop: log ind, opret, ret, slet, log ud – og at planen ser rigtig ud bagefter\n[ ] En push til main sletter ikke de gemte opgaver\n[ ] Forklaring i alle tre lag (kommentarer, commit/pull request, SÅDAN-VIRKER-DET.md)\n[ ] Heidi har godkendt"
=======
            titel: "Ret lagringsteksten og sikr jsPDF-scriptet",
            ejere: ["heidi", "sophia"],
            dato: null,
            status: "ikke-startet",
            note: "Formål: Brugeren skal forstå, hvad der gemmes, og ingen fremmed kode må kunne læse hendes gemte svar.\nHænger sammen med opgave 5 (bohemi.dk som portal).\n\nOpgave:\n1. Ret teksten i js/components/storageNotice.js. Den nævner kun Visuel style guide og PDF, men Branding gemmer også nu. Sig, at fravalget gælder hele DUF og sletter alt, der er gemt i browseren.\n2. Tilføj integrity og crossorigin=\"anonymous\" på jsPDF-scriptet i visuel-style-guide.html.\n\nFærdig når:\n- Teksten passer til, hvad der faktisk gemmes, på alle tre sider med knappen (vælg rum Visuelt udtryk, vælg rum Branding, Visuel style guide).\n- jsPDF har integrity, og PDF-download virker stadig.\n- Testet på mobil og desktop, og forklaringen er skrevet."
>>>>>>> Stashed changes
        }
    ]
};
