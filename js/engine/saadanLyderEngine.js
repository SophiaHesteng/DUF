import { RENDERERS, showWelcome, showExitConfirmation, setRumNavigation, setRumNavn } from "./saadanLyderUi.js";
import { velkomst, udgang, moduler, BOBLER, RUM_NAVN, RECAP, ORDLISTE, TEKSTPROEVER, INVITATIONER, SAELGER_UDTRYK, LOEFTE_ORD, SITUATIONER, ARENA_NOTAT, HUSK_LINJE, STARTSAETNINGER, TJEKLISTE_DELE } from "../data/saadanLyder.js";
import { getSidePosition, saveSidePosition, clearSidePosition, isStorageOptedOut, getSideOutput, saveSideOutput } from "../storage/storage.js";
import { gemBrandguideDel } from "../storage/brandingBrandguide.js";
import { hentBrandingUdgangspunkt, gemErfaring, ERFARING } from "../storage/brandingUdgangspunkt.js";
import { BRANDING_HUB } from "./brandingExit.js";
import { RumHistorik } from "./rumHistorik.js";

/*---- Rummets side-id = filnavnet uden .html. Bruges i <body data-side>, i sideStart i js/app.js og som id i lageret. Hvem er du læser `toneOrd` herfra (se saveAndFinish()) ----*/
const SAADAN_LYDER_ID = "saadan-lyder-din-praksis";
const HVEM_ER_DU_ID = "hvem-er-du";
const BILLEDER_ID = "billeder";
const MAALGRUPPE_ID = "hvem-kan-du-hjaelpe";

/*----------------------------------------------------------------------------
 * LÆSNING FRA ANDRE RUM - kun som forslag. Rummet skal virke fuldt ud, også
 * hvis ingen af dem findes. Alt, der ikke ligner det forventede, sorteres
 * fra, så forkerte data aldrig får rummet til at fejle.
 * ----------------------------------------------------------------------------
 */

/*---- Et træk tæller kun, hvis det har et navn ----*/
function rensTraek(liste) {
    if (!Array.isArray(liste)) return [];
    return liste
        .filter((p) => p && typeof p.traek === "string" && p.traek.trim())
        .map((p) => ({ traek: p.traek.trim(), saadan: String(p.saadan ?? "").trim(), ikkeSaadan: String(p.ikkeSaadan ?? "").trim() }));
}

/*---- Brandpersonligheden fra Hvem er du: først det endelige resultat (rummet er gennemført). Findes det ikke, så den gemte plads - hun kan have holdt pause efter Modul 4 ----*/
async function hentPersonlighed() {
    try {
        const fraResultat = rensTraek((await getSideOutput(HVEM_ER_DU_ID))?.data?.personlighed);
        if (fraResultat.length) return fraResultat;
    } catch {
        /* prøv den gemte plads */
    }
    try {
        return rensTraek((await getSidePosition(HVEM_ER_DU_ID))?.position?.svar?.personlighed);
    } catch {
        return [];
    }
}

/*---- Har hun været i Hvem er du (gennemført eller påbegyndt)? Afgør Se også-skiltet i 2.4 ----*/
async function harVaeretIHvemErDu() {
    try {
        if (await getSideOutput(HVEM_ER_DU_ID)) return true;
        return Boolean(await getSidePosition(HVEM_ER_DU_ID));
    } catch {
        return false;
    }
}

/*---- Billeders ord (5.4, plus hendes egne i `note`) og stil (6.2). Findes kun, når Billeder er gennemført. Ordene i `note` er fri tekst, så de deles ved komma ----*/
async function hentBilleder() {
    try {
        const svar = (await getSideOutput(BILLEDER_ID))?.data?.answers;
        const ord = [
            ...(svar?.modul5_ord?.selected || []).map((valg) => valg?.text),
            ...String(svar?.modul5_ord?.note ?? "").split(",")
        ].map((t) => String(t ?? "").trim()).filter(Boolean);
        const stil = String(svar?.modul6_stil?.text ?? "").trim();
        return { ord: [...new Set(ord)], stil };
    } catch {
        return { ord: [], stil: "" };
    }
}

/*---- Arena-notatet fra Hvem er du (vises i 4.3 ved "kritisk kommentar"): det endelige resultat, ellers den gemte plads. Kun linjer med tekst ----*/
async function hentArenaNotat() {
    const rens = (notat) => ARENA_NOTAT.linjer
        .map((l) => ({ label: l.label, tekst: String(notat?.[l.id] ?? "").trim() }))
        .filter((l) => l.tekst);
    try {
        const fraResultat = rens((await getSideOutput(HVEM_ER_DU_ID))?.data?.arenaNotat);
        if (fraResultat.length) return fraResultat;
    } catch {
        /* prøv den gemte plads */
    }
    try {
        return rens((await getSidePosition(HVEM_ER_DU_ID))?.position?.svar?.arenaNotat);
    } catch {
        return [];
    }
}

/*---- Målgruppens egne ord fra "Hvem kan du bedst hjælpe?" (3.2), kun når det rum er gennemført: [{ ord, kilde: "hoert" | "foreloebigt" }]. Findes der ord, skifter 3.2 selv til at vise dem som valg, delt i hørt og foreløbige. Ellers er listen tom, og 3.2 viser felterne som før. Navnet maalgruppeOrd står øverst i det rums resultat (se saveAndFinish() i js/engine/maalgruppeEngine.js) ----*/
async function hentMaalgruppeOrd() {
    try {
        const ord = (await getSideOutput(MAALGRUPPE_ID))?.data?.maalgruppeOrd;
        if (!Array.isArray(ord)) return [];
        return ord
            .filter((o) => o && typeof o.ord === "string" && o.ord.trim())
            .map((o) => ({ ord: o.ord.trim(), kilde: o.kilde === "foreloebigt" ? "foreloebigt" : "hoert" }));
    } catch {
        return [];
    }
}

/*---- PLADS TIL SENERE: formuleringen af, hvad der gør praksissen til noget særligt, fra "Din værdi og plads på markedet" (5.2). Rummet findes ikke endnu, så teksten er altid tom, og valget vises ikke. Når rummet er bygget, så returnér formuleringen her ----*/
async function hentVaerdiFormulering() {
    return "";
}

/*---- "varm, ligetil og rolig" ----*/
function opremsning(liste) {
    const ord = (liste || []).filter(Boolean);
    if (ord.length <= 1) return ord[0] || "";
    return `${ord.slice(0, -1).join(", ")} og ${ord.at(-1)}`;
}

/*---- Gentagne bobler (2.3, 2.6, 4.3) har id'er som "2.3-1": grund-boblen + nummeret på trækket/ordet. Andre id'er med bindestreg ("1.3-formelt") findes direkte i BOBLER ----*/
function grundId(id) {
    return BOBLER[id] ? id : String(id).replace(/-\d+$/, "");
}

function nummerI(id) {
    return Number(String(id).match(/-(\d+)$/)?.[1]);
}

function escapeHtml(tekst) {
    return String(tekst ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function smaa(ord) {
    return String(ord ?? "").trim().toLowerCase();
}

/*---- Findes ordet i listen (uden forskel på store og små bogstaver)? ----*/
function harOrd(liste, ord) {
    return (liste || []).some((o) => smaa(o) === smaa(ord));
}

/*---- Fjerner tomme ord og dubletter (det første beholdes, med sin stavemåde) ----*/
function unikkeOrd(liste) {
    const ud = [];
    (liste || []).forEach((o) => {
        const ren = String(o ?? "").trim();
        if (ren && !harOrd(ud, ren)) ud.push(ren);
    });
    return ud;
}

/*----------------------------------------------------------------------------
 * Motor for det uddybende rum "Sådan lyder din praksis" (Branding, BRA-TONE-001).
 *
 * Kopieret efter Hvem er du (js/engine/hvemErDuEngine.js), så teamet kan læse
 * den ene ud fra den anden:
 *   - BOBLER i js/data/saadanLyder.js er keyet på boble-id. Næste boble er et
 *     fast `next` på boblen, ellers afgør customNext() det ud fra svarene.
 *   - "Vis kun de valgte" (myterne i 1.3) og de gentagne bobler (ét træk pr.
 *     2.3, ét ord pr. 2.6) kører som en lille kø: runSequence() /
 *     advanceSequence().
 *   - `this.svar` er det, der gemmes (og rulles tilbage ved et hop tilbage).
 *     `this.husk` er det, felterne udfyldes med, så det, hun har skrevet, er
 *     der igen, når hun går frem.
 *   - Svarene gemmes efter hver boble (gemPosition()), så hun kan holde pause.
 *   - Hop med retur: `this.svar.retur` er en stak af { til, fra }. "Justér et
 *     ord" i 2.7 sender til ordets boble (2.3 eller 2.6) og tilbage til 2.7,
 *     og "Skriv den om" i 4.4 til situationens 4.3 og tilbage til 4.4.
 *   - Ordene i Modul 3 (`ordPasser[]`, `ordUndgaa[]`) samles af opdaterOrd()
 *     fra flere bobler (3.1, 3.2, 3.4, 3.5) plus hendes rettelser i 3.6.
 *
 * HVAD STYRER HVAD:
 *   - Eftersyn eller hele vejen: `harStemme` (1.4). "beskrevet"/"ufaerdig" →
 *     eftersyn (1E.1-1E.2).
 *   - To veje i Modul 2: om der findes træk med navn fra Hvem er du
 *     (`personlighedFraHvemErDu`, læst ved start).
 *   - Nystartede: `erfaring` (js/storage/brandingUdgangspunkt.js). Bobles
 *     `nystartet`-felter lægges oven på i resolveContent().
 *   - 1.5 ("Har du allerede klienter?") springes over, når `erfaring` er kendt
 *     - uanset hvilket rum svaret kom fra. Det er ANDERLEDES end Hvem er du,
 *     som altid spørger, indtil Brandings åbningsrum findes. Her er spørgsmålet
 *     kun en reserve, så rummet kan bruges alene (aftalt med Heidi 2026-12-02).
 * ----------------------------------------------------------------------------
 */

export class SaadanLyderEngine {

    svar = {};
    husk = {};
    sequenceQueue = null;
    historik = new RumHistorik();
    fraBranding = false;
    /*---- Fra andre rum, læst frisk ved start (kun til visning, ikke gemt i svarene) ----*/
    billeder = { ord: [], stil: "" };
    vaeretIHvemErDu = false;
    arenaNotat = [];
    maalgruppeOrd = [];
    vaerdiFormulering = "";

    async start() {
        setRumNavn(RUM_NAVN);
        setRumNavigation(() => this.historik.navigation(RUM_NAVN, moduler));

        const params = new URLSearchParams(window.location.search);
        this.fraBranding = params.get("fra") === "velkommen-branding";
        this.billeder = await hentBilleder();
        this.vaeretIHvemErDu = await harVaeretIHvemErDu();
        this.arenaNotat = await hentArenaNotat();
        this.maalgruppeOrd = await hentMaalgruppeOrd();
        this.vaerdiFormulering = await hentVaerdiFormulering();

        let gemt = null;
        try {
            gemt = await getSidePosition(SAADAN_LYDER_ID);
        } catch {
            gemt = null;
        }

        if (gemt?.position?.bobleId && BOBLER[grundId(gemt.position.bobleId)]) {
            showWelcome({
                heading: velkomst.heading,
                undertitel: velkomst.undertitel,
                tekst: velkomst.genoptag.tekst,
                knapper: [
                    { id: "forfra", text: velkomst.genoptag.forfraKnap, sekundaer: true, onClick: () => this.startForfra() },
                    { id: "fortsaet", text: velkomst.genoptag.fortsaetKnap, onClick: () => this.genoptag(gemt.position) }
                ]
            });
            return;
        }

        await this.visVelkomst();
    }

    async visVelkomst() {
        const erfaring = (await hentBrandingUdgangspunkt())?.erfaring ?? null;
        this.svar = {};
        this.husk = {};
        if (erfaring) {
            this.svar.erfaring = erfaring;
            this.husk.erfaring = erfaring;
        }
        /*---- Huskes, så 1.5 stadig vises, hvis hun svarer der og går tilbage til 1.4 ----*/
        this.svar.erfaringKendtVedStart = Boolean(erfaring);
        /*---- Trækkene gemmes i svarene ved start, så "2.3-1" altid peger på det samme træk - også hvis hun retter i Hvem er du, mens hun holder pause her ----*/
        this.svar.personlighedFraHvemErDu = await hentPersonlighed();

        /*---- Velkomstskærmen ER manuskriptets Boble 1.1, så flowet fortsætter direkte til 1.2 ----*/
        showWelcome({
            heading: velkomst.heading,
            undertitel: velkomst.undertitel,
            tekst: this.fraBranding ? velkomst.fraBranding : velkomst.standard,
            linje: velkomst.pauseLinje,
            knapper: [{ id: "start", text: velkomst.startKnap, onClick: () => this.gaaIndIFlow("1.2") }]
        });
    }

    async startForfra() {
        try {
            await clearSidePosition(SAADAN_LYDER_ID);
        } catch {
            /* intet at rydde */
        }
        this.historik = new RumHistorik();
        setRumNavigation(() => this.historik.navigation(RUM_NAVN, moduler));
        await this.visVelkomst();
    }

    /*---- Bygger rummet op igen fra den gemte plads. Ruten gemmes MED den boble, hun stod på, så den sidste post fjernes - ellers kom boblen to gange ----*/
    async genoptag(position) {
        this.svar = position.svar || {};
        this.husk = position.husk || {};
        this.sequenceQueue = position.sequenceQueue ?? null;
        if (!Array.isArray(this.svar.personlighedFraHvemErDu)) this.svar.personlighedFraHvemErDu = await hentPersonlighed();

        const rute = (position.rute || []).slice();
        const sidste = rute.at(-1);
        if ((sidste?.data?.bobleId ?? sidste?.boble) === position.bobleId) rute.pop();
        this.historik.genskab(rute, (trin) => () => this.genvisTrin(trin));

        this.gaaIndIFlow(position.bobleId);
    }

    gaaIndIFlow(bobleId) {
        document.body.classList.add("in-flow");
        this.showBoble(bobleId);
    }

    genvisTrin(trin) {
        this.svar = structuredClone(trin.data?.svar || this.svar);
        this.sequenceQueue = structuredClone(trin.data?.sequenceQueue ?? null);
        this.showBoble(trin.data?.bobleId ?? trin.boble);
    }

    /*---- Modulet er tallet foran boble-id'et ("1E.2" ligger i Modul 1, "2.3-1" i Modul 2) ----*/
    async showBoble(id) {
        const tilstand = { svar: structuredClone(this.svar), sequenceQueue: structuredClone(this.sequenceQueue), bobleId: id };
        /*---- Hopper hun ind for at rette et ord (fra 2.7), ligger boblen allerede tidligere i ruten. Historikken ville så se det som et hop tilbage og skære resten af ruten væk. Derfor får besøget sit eget navn i ruten ("2.3-1-ret-2.7"), som i Hvem er du ----*/
        const retur = this.aktivRetur(id);
        const ruteId = retur ? `${id}-ret-${retur.til}` : id;
        this.historik.besoeg(BOBLER[grundId(id)].modul, ruteId, () => {
            this.svar = structuredClone(tilstand.svar);
            this.sequenceQueue = structuredClone(tilstand.sequenceQueue);
            this.showBoble(id);
        }, tilstand);

        await this.gemPosition(id);

        const boble = this.resolveContent(id);
        const ctx = this.gatherContext(boble);
        const render = RENDERERS[boble.type];

        render(boble, ctx, (rawAnswer) => this.advance(boble, rawAnswer), () => this.exitRoom());
    }

    /*---- Gemmer pladsen efter hver boble. Fejler stille (fx ved fravalgt browserlagring) - rummet virker stadig, svarene huskes bare ikke ----*/
    async gemPosition(bobleId) {
        try {
            await saveSidePosition(SAADAN_LYDER_ID, {
                bobleId,
                svar: this.svar,
                husk: this.husk,
                sequenceQueue: this.sequenceQueue,
                rute: this.historik.gem()
            });
        } catch {
            /* intet at gøre */
        }
    }

    erNystartet() {
        return this.svar.erfaring === ERFARING.nystartet;
    }

    erEftersyn() {
        return this.svar.harStemme === "beskrevet" || this.svar.harStemme === "ufaerdig";
    }

    personlighed() {
        return this.svar.personlighedFraHvemErDu || [];
    }

    /*---- De træk, hun har beholdt i 2.3 (samme ord eller et andet ord på skrift) ----*/
    beholdteTraek() {
        return (this.svar.oversaettelse || []).filter((o) => o && o.valg !== "udeladt" && o.ord);
    }

    /*---- De ord, hun har valgt i 2.5: [{ ord, kilde: "ordliste" | "eget" }] ----*/
    nyeOrd() {
        return this.svar.valgteOrd || [];
    }

    /*---- Situationerne i 4.2: nystartede får "spørger, hvad du tilbyder" og "starter din praksis" i stedet for sms og aflysning ----*/
    situationerTilValg() {
        const nystartet = this.erNystartet();
        return SITUATIONER.filter((s) => (nystartet ? !s.ikkeNystartet : !s.nystartet));
    }

    /*---- De situationer, hun har valgt i 4.2, i den rækkefølge de står i listen ----*/
    valgteSituationer() {
        const valgte = this.svar.situationer || [];
        return SITUATIONER.filter((s) => valgte.includes(s.id));
    }

    /*---- Ordene i Modul 3, før hendes rettelser i 3.6: hendes egne fra 3.1, klienternes ord (3.2), de sælger-agtige udtryk (3.4) og løfte-ordene (3.5) ----*/
    ordKilder() {
        const s = this.svar;
        const passer = [...(s.ordPasserEgne || []), ...(s.klientOrd || []).map((o) => o.ord)];
        const undgaa = [
            ...(s.ordUndgaaEgne || []),
            ...(s.invitation?.saelgerUdtryk || []),
            ...(s.loefteOrdTilfoejet ? LOEFTE_ORD : [])
        ];
        return { passer: unikkeOrd(passer), undgaa: unikkeOrd(undgaa) };
    }

    /*---- `ordPasser[]` og `ordUndgaa[]` (navnene fra manuskriptet): kilderne + det, hun har tilføjet i 3.6, minus det, hun har slettet dér. Bygges igen efter hver boble, så en ændring i fx 3.4 slår igennem, uden at hendes rettelser i 3.6 forsvinder ----*/
    opdaterOrd() {
        const kilder = this.ordKilder();
        const r = this.svar.ordRettelser || {};
        const ret = (liste, tilfoejet = [], fjernet = []) => unikkeOrd([...liste, ...tilfoejet]).filter((o) => !harOrd(fjernet, o));
        this.svar.ordPasser = ret(kilder.passer, r.tilfoejetPasser, r.fjernetPasser);
        this.svar.ordUndgaa = ret(kilder.undgaa, r.tilfoejetUndgaa, r.fjernetUndgaa);
    }

    /*---- Indholdet, som det skal vises lige nu: nystartet-udgaver lagt oven på, og bobler, hvis tekst afhænger af tidligere svar ----*/
    resolveContent(id) {
        const base = BOBLER[grundId(id)];
        const boble = structuredClone(base);
        boble.id = id;
        const nystartet = this.erNystartet();

        if (nystartet && base.nystartet) Object.assign(boble, structuredClone(base.nystartet));
        if (nystartet) {
            boble.spoergsmaal = boble.spoergsmaal?.map((s) => (s.nystartet ? { ...s, tekst: s.nystartet } : s));
            boble.options = boble.options?.map((o) => (o.nystartet ? { ...o, text: o.nystartet } : o));
        }

        switch (grundId(id)) {
            case "1E.1":
                if (this.svar.harStemme === "ufaerdig") boble.paragraphs = [...base.paragraphsUfaerdig];
                break;

            /*---- Se også-skiltet om Hvem er du vises kun, hvis hun ikke har været der ----*/
            case "2.4":
                if (this.vaeretIHvemErDu) delete boble.seOgsaa;
                break;

            /*---- 3.2: findes målgruppens ord, vælger hun blandt dem (og skiltet om "Hvem kan du bedst hjælpe?" forsvinder). Ellers skriver hun selv ----*/
            case "3.2":
                if (this.maalgruppeOrd.length) {
                    Object.assign(boble, structuredClone(base.medMaalgruppe));
                    delete boble.seOgsaa;
                }
                break;

            /*---- 3.3: "Det ved jeg ikke endnu" står øverst for nystartede ----*/
            case "3.3":
                if (nystartet) {
                    const foerst = boble.options.find((o) => o.id === base.foersteForNystartet);
                    boble.options = [foerst, ...boble.options.filter((o) => o !== foerst)];
                }
                break;

            default:
                break;
        }

        if (base.gentages) this.tilpasGentaget(boble, nummerI(id));

        return boble;
    }

    /*---- Trækkene (2.3) eller de nye ord (2.6), som de gentagne bobler hører til - altid med `navn` ----*/
    listeFor(gentages) {
        if (gentages === "traek") return this.personlighed().map((p) => ({ ...p, navn: p.traek }));
        if (gentages === "situation") return this.valgteSituationer().map((s) => ({ ...s, navn: s.titel }));
        return this.nyeOrd().map((o) => ({ ...o, navn: o.ord }));
    }

    /*---- Sætter navnet ind i én gentaget boble. Eksemplet står kun i den første - og ikke, når hun hopper ind fra 2.7 for at rette et ord (så er hun ikke i en kø) ----*/
    tilpasGentaget(boble, nummer) {
        const emne = this.listeFor(boble.gentages)[nummer] || {};
        const navn = emne.navn ?? "";
        const erFoerste = Boolean(this.sequenceQueue) && nummer === 0;

        boble.heading = boble.heading.replace(/\{navn\}/g, escapeHtml(navn));
        /*---- {hjaelp} (4.3) er situationens hjælpelinje fra datafilen - ikke brugertekst, så den sættes ind, som den er ----*/
        boble.paragraphs = boble.paragraphs.map((p) => p.replace(/\{navn\}/g, escapeHtml(navn)).replace(/\{hjaelp\}/g, emne.hjaelp ?? ""));
        if (boble.eksempel?.kunFoerste && !erFoerste) delete boble.eksempel;
    }

    /*---- Boblens nummer, som det står i manuskriptet, til testtilstanden (?test=1). Gentagne bobler får et bogstav: "2.3-0" → "2.3a" ----*/
    manuskriptIdFor(id) {
        const grund = grundId(id);
        if (BOBLER[grund]?.manuskriptId) return BOBLER[grund].manuskriptId;
        const nummer = nummerI(id);
        if (BOBLER[grund]?.gentages && Number.isInteger(nummer)) return grund + String.fromCharCode(97 + nummer);
        return grund;
    }

    /*---- Det, skærmen skal bruge ud over selve teksten. Al tekst fra brugeren sendes som ren tekst - saadanLyderUi.js oversætter den sikkert til HTML ----*/
    gatherContext(boble) {
        const grund = grundId(boble.id);
        const ctx = {
            prefill: this.prefillFor(boble),
            recap: this.recapFor(boble),
            nystartet: this.erNystartet(),
            ideBankKilde: `${SAADAN_LYDER_ID} ${this.manuskriptIdFor(boble.id)}`,
            manuskriptId: this.manuskriptIdFor(boble.id)
        };

        if (boble.type === "eftersyn") ctx.eftersynRespons = (svar) => this.eftersynRespons(boble, svar);

        if (grund === "2.2") ctx.traek = this.personlighed();

        if (grund === "2.3") {
            ctx.traek = this.personlighed()[nummerI(boble.id)] || null;
            const billeder = [this.billeder.stil, ...this.billeder.ord].filter(Boolean);
            ctx.billederLinje = billeder.length ? billeder.join(" · ") : "";
        }

        if (grund === "2.4") {
            ctx.faaTraek = Boolean(this.svar.faaTraek);
            ctx.proever = TEKSTPROEVER;
        }

        if (grund === "2.5") {
            const harAllerede = this.beholdteTraek().map((o) => o.ord);
            ctx.forslag = this.forslagTilOrd(harAllerede);
            ctx.ordliste = ORDLISTE;
            ctx.maks = Math.max(boble.max - harAllerede.length, 0);
            ctx.antalFoer = harAllerede.length;
        }

        if (grund === "2.7") {
            ctx.retning = this.svar.retning || [];
            ctx.ord = this.ordMedBoble();
        }

        /*---- Modul 3 ----*/
        if (grund === "3.2" && boble.type === "ordValg") ctx.kort = this.maalgruppeOrd;

        if (grund === "3.4") {
            ctx.invitationer = INVITATIONER;
            ctx.tjeklistePunkter = SAELGER_UDTRYK;
        }

        /*---- 3.6: hendes invitation og hendes valg om fagsprog som linjer under listerne ----*/
        if (grund === "3.6") {
            const fagsprog = BOBLER["3.3"].options.find((o) => o.id === this.svar.fagsprog);
            const forklaring = this.svar.fagordForklaring;
            ctx.ekstraLinjer = [
                this.svar.invitation?.egenSaetning ? { label: boble.invitationLabel, tekst: this.svar.invitation.egenSaetning } : null,
                fagsprog ? { label: BOBLER["3.3"].fagsprogLabel, tekst: fagsprog.kort } : null,
                forklaring ? { label: BOBLER["3.3"].feltLabel, tekst: forklaring } : null
            ].filter(Boolean);
        }

        /*---- Modul 4 ----*/
        if (grund === "4.2") ctx.situationer = this.situationerTilValg();

        /*---- 4.3: hendes ord fra Modul 2 i lille skrift. Hvem er du's arena-notat står øverst ved "kritisk kommentar", hvis det findes ----*/
        if (grund === "4.3") {
            const ord = (this.svar.toneOrd || []).map((t) => t.ord);
            if (ord.length) ctx.fraStemme = [`${RECAP.dineOrd}: ${ord.join(" · ")}`];
        }

        if (grund === "4.4") {
            ctx.tekster = this.valgteSituationer().map((s, i) => ({ id: s.id, nummer: i, titel: s.titel, tekst: this.svar.situationTekster?.[s.id] || "" }));
        }

        /*---- Modul 5 ----*/
        if (grund === "5.2") {
            const { valg, nyFoerst } = this.teksterTilHoejtlaesning(boble);
            ctx.valg = valg;
            ctx.nyFoerst = nyFoerst;
        }

        if (grund === "5.3") {
            const t = this.svar.hoejtlaesningTekst || {};
            ctx.tekst = t.tekst || "";
            ctx.fraRummet = Boolean(t.tekst);
            ctx.stemmeLinjer = this.stemmeLinjer();
        }

        /*---- 5.4: teksten (den justerede, hvis hun har rettet i den) og hendes stemme. Uden ord: hendes beskrivelse fra eftersynet ----*/
        if (grund === "5.4") {
            ctx.tekst = this.svar.justeretTekst || this.svar.hoejtlaesningTekst?.tekst || "";
            ctx.stemmeLinjer = this.stemmeLinjer();
            ctx.beskrivelse = ctx.stemmeLinjer.length ? "" : (this.svar.stemmeEftersyn?.beskrivelse || "");
        }

        /*---- Modul 6 ----*/
        if (grund === "6.2") {
            ctx.brief = this.briefTilSkaerm(boble);
            ctx.huskLinje = this.huskLinje();
            ctx.gemBrief = (raw) => this.gemBrief(raw);
        }

        if (grund === "6.3") {
            const t = this.tjeklisteTilstand();
            ctx.punkter = t.arbejdet.map((d) => ({ id: d.id, tekst: d.tekst }));
            ctx.forvalgt = t.forvalgt;
            ctx.ikkeArbejdet = t.ikkeArbejdet.map((d) => d.tekst);
            /*---- Nøglen skifter, når hendes svar ændrer sig (andre dele, andre forvalg), så et gammelt kryds i browseren ikke overtrumfer nye svar ----*/
            ctx.gemNoegle = `saadan-lyder-tjekliste-${t.arbejdet.map((d) => d.id).join(".")}-${t.forvalgt.join(".")}`;
        }

        if (grund === "6.4") {
            ctx.startsaetninger = STARTSAETNINGER;
            const ord = (this.svar.toneOrd || []).map((t) => t.ord);
            ctx.ordLinje = ord.length ? `${boble.ordLinje}: ${ord.join(" · ")}` : "";
        }

        if (grund === "6.5") {
            ctx.del04 = this.del04Visning();
            ctx.dato = this.svar.brandguideGemt || null;
            ctx.gemBrandguide = () => this.gemBrandguide();
        }

        if (grund === "6.6") ctx.rum = boble.rum.filter((r) => !(r.kunHvisIkkeBesoegt && this.vaeretIHvemErDu));

        return ctx;
    }

    /*---- Forslagene i 2.5, i rækkefølge: ord fra de tekstprøver, der "lyder som mig" (eller "Lidt", hvis ingen gør), og så Billeders ord. Ord, hun allerede har fra 2.3, foreslås ikke igen ----*/
    forslagTilOrd(harAllerede) {
        const svar = this.svar.tekstproeverSvar || {};
        const somMig = TEKSTPROEVER.filter((p) => svar[p.id] === "lyderSomMig");
        const kilde = somMig.length ? somMig : TEKSTPROEVER.filter((p) => svar[p.id] === "lidt");
        const alle = [...kilde.flatMap((p) => p.ord), ...this.billeder.ord.map(smaa)];
        const allerede = harAllerede.map(smaa);
        return [...new Set(alle)].filter((ord) => ord && !allerede.includes(ord));
    }

    /*---- Hendes ord til 2.7 med den boble, "Justér et ord" sender til: et træk → 2.3-<nr>, et ord fra 2.5 → 2.6-<nr> ----*/
    ordMedBoble() {
        const fraTraek = (this.svar.oversaettelse || [])
            .map((o, i) => (o && o.valg !== "udeladt" && o.ord ? { ord: o.ord, retId: `2.3-${i}` } : null))
            .filter(Boolean);
        const fraListe = this.nyeOrd().map((o, i) => ({ ord: o.ord, retId: `2.6-${i}` }));
        return [...fraTraek, ...fraListe];
    }

    /*---- Svaret efter eftersynet (1E.2). "Ufærdig idé" + tre ja får en ekstra indledning ----*/
    eftersynRespons(boble, svar) {
        const r = boble.responser;
        const alleJa = boble.spoergsmaal.every((s) => svar[s.id] === true);
        if (!alleJa) return r.nogleNej;
        const tekst = this.svar.harStemme === "ufaerdig" ? `${r.alleJaUfaerdig} ${r.alleJa.tekst}` : r.alleJa.tekst;
        return { ...r.alleJa, tekst };
    }

    /*---- Det, hun tidligere har skrevet eller valgt i boblen. Kommer fra `this.husk`, så det også er der efter et hop tilbage ----*/
    prefillFor(boble) {
        if (boble.gentages === "traek") {
            const traek = this.personlighed()[nummerI(boble.id)]?.traek;
            return this.husk.oversaettelse?.[traek] || {};
        }
        if (boble.gentages === "ord") {
            const ord = this.nyeOrd()[nummerI(boble.id)]?.ord;
            return { felter: { ...(this.husk.ordTekster?.[ord] || {}) } };
        }
        if (boble.gentages === "situation") {
            const id = this.valgteSituationer()[nummerI(boble.id)]?.id;
            return { felter: { tekst: this.husk.situationTekster?.[id] ?? "" } };
        }

        switch (grundId(boble.id)) {
            case "3.1":
                return { passer: this.husk.ordPasserEgne || [], undgaa: this.husk.ordUndgaaEgne || [] };
            case "3.2":
                if (boble.type === "ordValg") return { valgte: this.husk.klientOrdValgte || [] };
                return { felter: { ...(this.husk.klientOrdFelter || {}) } };
            /*---- 3.6 viser de samlede ord, som de står nu (kilder + hendes rettelser) ----*/
            case "3.6":
                return { passer: this.svar.ordPasser || [], undgaa: this.svar.ordUndgaa || [] };
            default:
                break;
        }

        switch (boble.type) {
            case "choice":
                return { valgt: this.husk[boble.answerKey] ?? null };
            case "multiChoice":
                return { valgte: this.husk[boble.answerKey] || [] };
            case "eftersyn":
                return { svar: this.husk[boble.answerKey] || {} };
            case "skriv":
                return { felter: { ...(this.husk[boble.answerKey] || {}) } };
            case "sigDet":
                return { situation: this.husk.klientSituation ?? null, tekst: this.husk.klientSaetninger ?? "" };
            case "retning":
                return this.husk.retning || {};
            case "tekstproever":
                return { svar: this.husk.tekstproeverSvar || {} };
            case "treOrd":
                return { valgte: this.husk.treOrd || [] };
            case "haengerSammen":
                return { valgt: this.husk.retningOgOrd ?? null };
            case "fagsprog":
                return { valgt: this.husk.fagsprog ?? null, forklaring: this.husk.fagordForklaring ?? "" };
            case "invitation":
                return this.husk.invitation || {};
            case "situationer":
                return { valgte: this.husk.situationer || [], nojesMedEn: Boolean(this.husk.nojesMedEn) };
            case "kunneDuHoere":
                return this.husk.kunneDuHoere || {};
            case "lyderSomStemmen":
                return { valgt: this.husk.lyderSomStemmen ?? null };
            case "vaelgTekst":
                return this.husk.hoejtlaesning || {};
            case "hoejtlaesning":
                return this.husk.hoejtlaesningSvar || {};
            case "biografi":
                return this.husk.biografi || {};
            default:
                return {};
        }
    }

    /*---- Opsamlinger øverst på skærmen. Kommer hun fra eftersynet og vil arbejde videre, står hendes beskrivelse øverst i hele Modul 2 ----*/
    recapFor(boble) {
        const s = this.svar;
        const recap = [];
        const beskrivelse = s.stemmeEftersyn?.beskrivelse;
        const visBeskrivelse = boble.id === "1E.2" || (boble.modul === 2 && s.fraEftersyn);
        if (visBeskrivelse && beskrivelse) recap.push({ label: RECAP.beskrivelse, value: beskrivelse });

        if (grundId(boble.id) === "2.5") {
            if (s.retning?.length) recap.push({ label: RECAP.retning, values: s.retning });
            const harAllerede = this.beholdteTraek().map((o) => o.ord);
            if (harAllerede.length) recap.push({ label: RECAP.harAllerede, values: harAllerede });
        }

        /*---- 3.1: hendes sætninger fra 1.6 - eller hendes tekst fra eftersynet ----*/
        if (grundId(boble.id) === "3.1") {
            const tekst = s.klientSaetninger || s.stemmeEftersyn?.tekstproeve || s.stemmeEftersyn?.beskrivelse;
            if (tekst) recap.push({ label: RECAP.dinTekst, value: tekst });
        }

        /*---- 6.1: hendes arbejde kort - retning, ord, ladede ord, invitation og tekster. Eftersyn: beskrivelse og tekst ----*/
        if (boble.id === "6.1") {
            const tilfoej = (label, vaerdi) => {
                if (Array.isArray(vaerdi) ? vaerdi.length : vaerdi) recap.push(Array.isArray(vaerdi) ? { label, values: vaerdi } : { label, value: vaerdi });
            };
            tilfoej(RECAP.beskrivelse, s.stemmeEftersyn?.beskrivelse || "");
            tilfoej(RECAP.retning, s.retning || []);
            tilfoej(RECAP.dineOrd, (s.toneOrd || []).map((t) => t.ord));
            tilfoej(RECAP.ordPasser, s.ordPasser || []);
            tilfoej(RECAP.ordUndgaa, s.ordUndgaa || []);
            tilfoej(RECAP.invitation, s.invitation?.egenSaetning || "");
            tilfoej(RECAP.tekster, this.valgteSituationer().map((x) => s.situationTekster?.[x.id]).filter(Boolean));
            tilfoej(RECAP.eftersynTekst, s.stemmeEftersyn?.tekstproeve || "");
        }

        /*---- 4.3 "kritisk kommentar": Hvem er du's arena-notat i en lille boks øverst ----*/
        if (grundId(boble.id) === "4.3" && this.valgteSituationer()[nummerI(boble.id)]?.id === "kritik") {
            recap.push(...this.arenaNotat.map((l) => ({ label: `${ARENA_NOTAT.overskrift} · ${l.label}`, value: l.tekst })));
        }
        return recap;
    }

    /*---- Modul 5-6: hjælpere ----*/

    /*---- Hendes ord med "sådan / ikke sådan" som korte linjer (5.3, 5.4 og tone-briefen) ----*/
    stemmeLinjer() {
        const b = BOBLER["6.2"];
        return (this.svar.toneOrd || []).map((t) => {
            const dele = [t.saadan && `${b.saadan}: ${t.saadan}`, t.ikkeSaadan && `${b.ikkeSaadan}: ${t.ikkeSaadan}`].filter(Boolean);
            return dele.length ? `${t.ord} – ${dele.join(". ")}` : t.ord;
        });
    }

    /*---- 5.2: de tekster, hun kan læse højt. Kun dem, der findes, i rækkefølgen (Heidi, runde 5): det, rummet foreslår → tekster fra rummet → en tekst, hun allerede har → en ny prøvetekst.
     * Forslaget er den situation, hun tog med fra 4.4, eller hendes tekst fra eftersynet. Eftersyn uden nogen tekst: "Jeg skriver en lille prøvetekst" står øverst, så hun altid har noget at læse højt ----*/
    teksterTilHoejtlaesning(boble) {
        const s = this.svar;
        const v = boble.valg;
        const situationer = this.valgteSituationer()
            .filter((x) => s.situationTekster?.[x.id])
            .map((x) => ({ id: `situation-${x.id}`, kilde: "situation", text: v.situation.replace("{titel}", x.titel), tekst: s.situationTekster[x.id] }));
        const saetninger = s.klientSaetninger ? [{ id: "saetninger", kilde: "saetninger", text: v.saetninger, tekst: s.klientSaetninger }] : [];
        const eftersyn = s.stemmeEftersyn?.tekstproeve ? [{ id: "eftersyn", kilde: "eftersyn", text: v.eftersyn, tekst: s.stemmeEftersyn.tekstproeve }] : [];
        const vaerdi = this.vaerdiFormulering ? [{ id: "vaerdi", kilde: "vaerdi", text: v.vaerdi, tekst: this.vaerdiFormulering, linje: boble.vaerdiLinje }] : [];
        const eksisterende = { id: "eksisterende", kilde: "eksisterende", text: v.eksisterende, tekst: "" };
        const ny = { id: "ny", kilde: "ny", text: v.ny, tekst: "", ny: true };

        const alle = [...eftersyn, ...situationer, ...saetninger, ...vaerdi];
        const forslagId = s.situationTilHoejtlaesning && s.situationTekster?.[s.situationTilHoejtlaesning]
            ? `situation-${s.situationTilHoejtlaesning}`
            : (eftersyn.length ? "eftersyn" : null);
        const forslag = alle.find((t) => t.id === forslagId);
        const nyFoerst = this.erEftersyn() && !alle.length;

        const valg = nyFoerst
            ? [ny, eksisterende]
            : [
                ...(forslag ? [{ ...forslag, forslag: true, forslagLabel: v.forslag }] : []),
                ...alle.filter((t) => t !== forslag),
                eksisterende,
                ny
            ];
        return { valg, nyFoerst };
    }

    /*---- Huskesedlens faste "Husk"-linje + hendes egen invitationssætning under ----*/
    huskLinje() {
        return [HUSK_LINJE, this.svar.invitation?.egenSaetning || ""].filter(Boolean).join("\n");
    }

    /*---- De tekster, hun kan vælge som tekstprøve i briefen (6.2). En tekst, hun ikke kunne stå inde for (5.3), er ikke med - men den justerede udgave af den er (og er forslaget). Samme tekst kommer kun med én gang ----*/
    tekstproeveValg(boble) {
        const s = this.svar;
        const k = boble.tekstproeveKilder;
        const kanIkkeStaaInde = s.hoejtlaesningSvar?.staaInde === "ikkeHelt" ? (s.hoejtlaesningTekst?.tekst || "").trim() : "";
        const kandidater = [
            { id: "justeret", label: k.justeret, tekst: s.justeretTekst },
            { id: "hoejtlaest", label: k.hoejtlaest, tekst: s.hoejtlaesningTekst?.tekst },
            { id: "saetninger", label: k.saetninger, tekst: s.klientSaetninger },
            ...this.valgteSituationer().map((x) => ({ id: `situation-${x.id}`, label: k.situation.replace("{titel}", x.titel), tekst: s.situationTekster?.[x.id] })),
            { id: "eftersyn", label: k.eftersyn, tekst: s.stemmeEftersyn?.tekstproeve }
        ];
        const sete = [];
        return kandidater
            .map((c) => ({ ...c, tekst: String(c.tekst || "").trim() }))
            .filter((c) => {
                if (!c.tekst || c.tekst === kanIkkeStaaInde || sete.includes(c.tekst)) return false;
                sete.push(c.tekst);
                return true;
            });
    }

    /*---- Udkastet til tone-briefen (6.2), samlet af det, hun allerede har lavet. Tomme dele er tomme tekster - skærmen viser dem som "Kan skrives ind senere". Har hun ingen ord (eftersyn), bruges hendes beskrivelse som "Sådan skal min praksis lyde". Foreløbige klientord (nystartet) står på deres egen linje ----*/
    briefUdkast(boble) {
        const s = this.svar;
        const l = boble.sprogLinjer;
        const ord = (s.toneOrd || []).map((t) => t.ord);
        const karakter = ord.length ? opremsning(ord) : (s.stemmeEftersyn?.beskrivelse || "");
        const fagsprog = BOBLER["3.3"].options.find((o) => o.id === s.fagsprog)?.kort || "";
        const klientOrd = s.klientOrd || [];
        const hoert = klientOrd.filter((o) => o.kilde !== "foreloebigt").map((o) => o.ord);
        const foreloebige = klientOrd.filter((o) => o.kilde === "foreloebigt").map((o) => o.ord);
        const passerUdenKlient = (s.ordPasser || []).filter((o) => !harOrd(klientOrd.map((k) => k.ord), o));
        const linje = (label, tekst) => (tekst ? `${label}: ${tekst}` : "");

        const valg = this.tekstproeveValg(boble);
        const forvalgt = valg.find((v) => v.id === "justeret") || valg.find((v) => v.id === "hoejtlaest") || valg[0] || null;

        return {
            huskeseddel: {
                lyder: karakter,
                retning: (s.retning || []).join(", "),
                bruger: [(s.ordPasser || []).slice(0, 5).join(", "), fagsprog].filter(Boolean).join(" · "),
                undgaar: (s.ordUndgaa || []).slice(0, 5).join(", ")
            },
            karakter,
            retning: (s.retning || []).join("\n"),
            sprog: [
                linje(l.passer, passerUdenKlient.join(", ")),
                linje(l.undgaa, (s.ordUndgaa || []).join(", ")),
                linje(l.klientOrd, hoert.join(", ")),
                linje(l.foreloebige, foreloebige.join(", ")),
                linje(l.fagsprog, fagsprog),
                linje(l.fagord, s.fagordForklaring || ""),
                linje(l.invitation, s.invitation?.egenSaetning || "")
            ].filter(Boolean).join("\n"),
            saadanIkkeSaadan: this.stemmeLinjer().filter((x) => x.includes(" – ")).join("\n"),
            tekstproeveId: forvalgt?.id ?? null,
            tekstproeve: forvalgt?.tekst ?? ""
        };
    }

    /*---- Briefen, som skærmen skal vise: hendes egne rettelser, hvis udkastet ikke har ændret sig siden (så de ikke forsvinder ved "Tilbage" og frem). Har hun ændret tidligere svar, laves udkastet på ny (samme greb som arena-notatet i Hvem er du) ----*/
    briefTilSkaerm(boble) {
        const udkast = this.briefUdkast(boble);
        const kilde = JSON.stringify(udkast);
        const brief = this.husk.toneBriefKilde === kilde && this.husk.toneBrief ? this.husk.toneBrief : udkast;
        this.husk.toneBriefKilde = kilde;
        return { ...brief, tekstproeveValg: this.tekstproeveValg(boble) };
    }

    /*---- `toneBrief` ({ huskeseddel, karakter, retning, sprog, saadanIkkeSaadan, tekstproeve, dato }) ----*/
    gemBriefSvar(raw) {
        this.husk.toneBrief = { ...raw, huskeseddel: { ...raw.huskeseddel } };
        this.svar.toneBrief = {
            huskeseddel: { ...raw.huskeseddel, husk: this.huskLinje() },
            karakter: raw.karakter,
            retning: raw.retning,
            sprog: raw.sprog,
            saadanIkkeSaadan: raw.saadanIkkeSaadan,
            tekstproeve: raw.tekstproeve,
            dato: new Date().toISOString()
        };
    }

    /*---- "Gem" i 6.2: gemmer briefen uden at gå videre ----*/
    async gemBrief(raw) {
        this.gemBriefSvar(raw);
        await this.gemPosition("6.2");
    }

    /*---- 6.3: tjeklistens tre tilstande ud fra reglerne i TJEKLISTE_DELE (datafilen).
     *   arbejdet     - de dele, hun har arbejdet med (kan krydses af)
     *   forvalgt     - id'erne, der er afkrydset fra start (= "brug nu"); resten af `arbejdet` er "vende tilbage til"
     *   ikkeArbejdet - delene under "Det har du ikke arbejdet med endnu" (ikke set eller sprunget over)
     * På eftersynet uden at arbejde videre står "Min beskrivelse" i stedet for de første tre dele, og resten fra Modul 2-4 er "ikke arbejdet med" ----*/
    tjeklisteTilstand() {
        const s = this.svar;
        const eftersynAlene = this.erEftersyn() && !s.fraEftersyn;
        const regler = {
            altid: () => true,
            retning: () => (s.retning || []).length > 0,
            toneOrd: () => (s.toneOrd || []).length > 0,
            ladedeOrd: () => (s.ordPasser || []).length + (s.ordUndgaa || []).length > 0,
            klientOrd: () => (s.klientOrd || []).length > 0,
            fagsprog: () => Boolean(s.fagsprog),
            invitation: () => Boolean(s.invitation?.egenSaetning),
            situationer: () => this.valgteSituationer().some((x) => s.situationTekster?.[x.id]),
            tekstproeve: () => Boolean(s.hoejtlaesningTekst),
            /*---- Nej-svarene i eftersynet tæller kun, hvis hun ikke valgte at arbejde videre ----*/
            eftersynNej: () => s.eftersynValg !== "arbejd" && Object.values(s.stemmeEftersyn?.svar || {}).some((v) => v === false),
            lyderIkkeRigtig: () => s.lyderSomStemmen === "ikkeRigtig",
            staarIkkeInde: () => s.hoejtlaesningSvar?.staaInde === "ikkeHelt"
        };
        const dele = TJEKLISTE_DELE.filter((d) => !d.vej || (d.vej === "eftersyn") === eftersynAlene);
        const arbejdet = dele.filter((d) => regler[d.arbejdet]());
        const ikkeArbejdet = dele.filter((d) => !arbejdet.includes(d));
        const forvalgt = arbejdet.filter((d) => !(d.vendeTilbage && regler[d.vendeTilbage]())).map((d) => d.id);
        return { arbejdet, ikkeArbejdet, forvalgt };
    }

    /*---- Del 04 er "afklaret", når alt er "brug nu" og intet er "ikke arbejdet med"; ellers "hypotese" ----*/
    del04Markering() {
        const t = this.svar.stemmeTjekliste;
        if (!t) return "hypotese";
        return !t.vendeTilbage.length && !t.ikkeArbejdet.length ? "afklaret" : "hypotese";
    }

    /*---- Det, 6.5 viser: huskesedlen, briefens dele og de dele, hun vil vende tilbage til eller ikke har arbejdet med ----*/
    del04Visning() {
        const b = this.svar.toneBrief || {};
        const d = BOBLER["6.2"];
        const t = this.svar.stemmeTjekliste || { vendeTilbage: [], ikkeArbejdet: [] };
        return {
            huskeseddel: d.huskeseddel.map((h) => ({ label: h.label, tekst: h.id === "husk" ? this.huskLinje() : (b.huskeseddel?.[h.id] || "") })),
            dele: d.dele.map((del) => ({ label: del.label, tekst: b[del.id] || "" })),
            vendeTilbage: t.vendeTilbage.map((x) => x.tekst),
            ikkeArbejdet: t.ikkeArbejdet.map((x) => x.tekst)
        };
    }

    /*---- 6.5 "Gem i min brandguide": del 04 og tone-briefen i js/storage/brandingBrandguide.js. Returnerer { ok, dato } ----*/
    async gemBrandguide() {
        const dato = new Date().toISOString();
        const toneBrief = { ...(this.svar.toneBrief || {}), dato };
        const okDel = await gemBrandguideDel("del04", {
            toneBrief,
            tjekliste: this.svar.stemmeTjekliste || null,
            markering: this.del04Markering(),
            dato
        });
        const okBrief = await gemBrandguideDel("toneBrief", toneBrief);
        if (okDel) {
            this.svar.brandguideGemt = dato;
            await this.gemPosition("6.5");
        }
        return { ok: okDel && okBrief, dato };
    }

    /*---- Svar-håndtering + flow ----*/

    /*---- Lægger svaret ind i `this.svar` (det, der gemmes) og `this.husk` (det, felterne udfyldes med) ----*/
    gemSvar(boble, raw) {
        const key = boble.answerKey;

        if (boble.gentages === "traek") {
            this.gemOversaettelse(boble, raw);
            return;
        }
        if (boble.gentages === "ord") {
            const ord = this.nyeOrd()[nummerI(boble.id)]?.ord;
            if (ord) this.husk.ordTekster = { ...(this.husk.ordTekster || {}), [ord]: { ...raw.felter } };
            return;
        }
        /*---- 4.3: teksten gemmes pr. situations-id, så den følger situationen, også hvis hun vælger om i 4.2 ----*/
        if (boble.gentages === "situation") {
            const id = this.valgteSituationer()[nummerI(boble.id)]?.id;
            if (!id) return;
            this.svar.situationTekster = { ...(this.svar.situationTekster || {}), [id]: raw.felter.tekst };
            this.husk.situationTekster = { ...(this.husk.situationTekster || {}), [id]: raw.felter.tekst };
            return;
        }

        switch (grundId(boble.id)) {
            /*---- 3.1: hendes egne ord i de to lister ----*/
            case "3.1":
                this.svar.ordPasserEgne = raw.lister.passer;
                this.svar.ordUndgaaEgne = raw.lister.undgaa;
                this.husk.ordPasserEgne = raw.lister.passer;
                this.husk.ordUndgaaEgne = raw.lister.undgaa;
                return;

            /*---- 3.2: `klientOrd[]` ({ ord, kilde }). Nystartedes ord er et første bud ("foreloebigt") og står for sig i tone-briefen. "Spring over" gemmer ingen ord, men det, hun nåede at skrive, huskes.
             * Vælger hun blandt målgruppens ord (ordValg), følger kilden det enkelte ord fra "Hvem kan du bedst hjælpe?" - så et ord, hun har hørt, ikke bliver foreløbigt, fordi hun er nystartet ----*/
            case "3.2": {
                const kilde = this.erNystartet() ? "foreloebigt" : "hoert";
                const kildeFor = (o) => (boble.type === "ordValg" ? (this.maalgruppeOrd.find((m) => smaa(m.ord) === smaa(o))?.kilde ?? kilde) : kilde);
                const ord = boble.type === "ordValg" ? raw.valgte : Object.values(raw.felter || {});
                if (boble.type === "ordValg") this.husk.klientOrdValgte = raw.valgte;
                else this.husk.klientOrdFelter = { ...raw.felter };
                this.svar.klientOrd = raw.sprungetOver ? [] : unikkeOrd(ord).map((o) => ({ ord: o, kilde: kildeFor(o) }));
                this.svar.klientOrdSprunget = Boolean(raw.sprungetOver);
                return;
            }

            /*---- 3.6: det, hun har slettet og tilføjet, gemmes som rettelser i forhold til kilderne (se opdaterOrd()) ----*/
            case "3.6": {
                const kilder = this.ordKilder();
                const { passer, undgaa } = raw.lister;
                this.svar.ordRettelser = {
                    fjernetPasser: kilder.passer.filter((o) => !harOrd(passer, o)),
                    tilfoejetPasser: passer.filter((o) => !harOrd(kilder.passer, o)),
                    fjernetUndgaa: kilder.undgaa.filter((o) => !harOrd(undgaa, o)),
                    tilfoejetUndgaa: undgaa.filter((o) => !harOrd(kilder.undgaa, o))
                };
                return;
            }

            default:
                break;
        }

        switch (boble.type) {
            case "choice":
                this.svar[key] = raw.optionId;
                this.husk[key] = raw.optionId;
                break;
            case "multiChoice":
                this.svar[key] = raw.valgte;
                this.husk[key] = raw.valgte;
                break;
            case "eftersyn":
                this.svar[key] = raw.svar;
                this.husk[key] = raw.svar;
                break;
            case "skriv":
                /*---- 1E.1: felterne samlet i ét objekt (stemmeEftersyn = { beskrivelse, tekstproeve }) ----*/
                this.svar[key] = { ...(this.svar[key] || {}), ...raw.felter };
                this.husk[key] = { ...(this.husk[key] || {}), ...raw.felter };
                break;
            case "sigDet":
                this.svar.klientSituation = raw.situation;
                this.svar.klientSaetninger = raw.tekst;
                this.husk.klientSituation = raw.situation;
                this.husk.klientSaetninger = raw.tekst;
                break;
            /*---- 2.1: valgene gemmes som tekst (de bliver til "Retning" i tone-briefen); id'erne og det egne svar huskes til felterne ----*/
            case "retning": {
                const tekster = boble.options.filter((o) => raw.valgte.includes(o.id)).map((o) => o.text);
                this.svar.retning = raw.eget ? [...tekster, raw.eget] : tekster;
                this.husk.retning = { valgte: raw.valgte, eget: raw.eget };
                break;
            }
            case "tekstproever":
                this.svar.tekstproeverSvar = { ...raw.svar };
                this.husk.tekstproeverSvar = { ...raw.svar };
                break;
            /*---- 2.5: et ord fra ordlisten har kilde "ordliste", et ord, hun selv har skrevet, "eget" ----*/
            case "treOrd":
                this.svar.valgteOrd = raw.valgte.map((ord) => ({ ord, kilde: ORDLISTE.includes(smaa(ord)) ? "ordliste" : "eget" }));
                this.svar.toneFaerreEndAnbefalet = Boolean(raw.faerre);
                this.husk.treOrd = raw.valgte;
                break;
            case "haengerSammen":
                this.svar.retningOgOrd = raw.valg;
                this.husk.retningOgOrd = raw.valg;
                break;
            /*---- 3.3: "Spring over" gemmer intet (delen står så som "ikke arbejdet med" i 6.3), men det, hun valgte og skrev, huskes ----*/
            case "fagsprog":
                this.husk.fagsprog = raw.optionId ?? null;
                this.husk.fagordForklaring = raw.forklaring || "";
                this.svar.fagsprog = raw.sprungetOver ? null : raw.optionId;
                this.svar.fagordForklaring = raw.sprungetOver ? "" : (raw.forklaring || "");
                break;
            /*---- 3.4: `invitation` ({ valgtEksempel, egenSaetning, saelgerUdtryk[] }). Udtrykkene gemmes som tekst, så de kan stå på listen over ord, hun hellere vil undgå. De afkrydsede tæller også, hvis hun springer sætningen over ----*/
            case "invitation": {
                const udtryk = SAELGER_UDTRYK.filter((u) => raw.saelgerUdtryk.includes(u.id)).map((u) => u.tekst);
                this.husk.invitation = { valgtEksempel: raw.valgtEksempel, egenSaetning: raw.egenSaetning };
                this.svar.invitation = raw.sprungetOver
                    ? { valgtEksempel: null, egenSaetning: "", saelgerUdtryk: udtryk, sprungetOver: true }
                    : { valgtEksempel: raw.valgtEksempel, egenSaetning: raw.egenSaetning, saelgerUdtryk: udtryk };
                break;
            }
            case "situationer":
                this.svar.situationer = raw.valgte;
                this.svar.nojesMedEn = raw.nojesMedEn;
                this.husk.situationer = raw.valgte;
                this.husk.nojesMedEn = raw.nojesMedEn;
                break;
            /*---- 4.4: `situationerLyderSomMig` (ja / enIkke) og evt. `situationTilHoejtlaesning` (situations-id), som bliver forslaget øverst i 5.2 ----*/
            case "lyderSomStemmen":
                this.svar.lyderSomStemmen = raw.optionId;
                this.husk.lyderSomStemmen = raw.optionId;
                break;
            /*---- 5.2: `hoejtlaesningTekst` ({ kilde, tekst }). Teksten er tom, når hun læser en tekst, der står et andet sted ----*/
            case "vaelgTekst":
                this.svar.hoejtlaesningTekst = { kilde: raw.kilde, id: raw.valgId, tekst: raw.tekst || "" };
                this.husk.hoejtlaesning = { valgId: raw.valgId, nyTekst: raw.nyTekst ?? "" };
                break;
            /*---- 5.3: svarene og evt. den justerede tekst. En justeret tekst, der er magen til den oprindelige, tæller ikke som justeret ----*/
            case "hoejtlaesning": {
                const original = (this.svar.hoejtlaesningTekst?.tekst || "").trim();
                const justeret = (raw.justeretTekst || "").trim();
                this.svar.hoejtlaesningSvar = { ...raw.svar };
                this.svar.justeretTekst = justeret && justeret !== original ? justeret : "";
                this.svar.justeretIgen = this.svar.justeretTekst ? (raw.igen || null) : null;
                this.husk.hoejtlaesningSvar = { svar: { ...raw.svar }, justeretTekst: raw.justeretTekst || "", igen: raw.igen || null };
                break;
            }
            /*---- 6.2: tone-briefen, som hun har rettet den ----*/
            case "toneBrief":
                this.gemBriefSvar(raw);
                break;
            /*---- 6.3: `stemmeTjekliste` ({ brugNu[], vendeTilbage[], ikkeArbejdet[] }), hver del som { id, tekst } ----*/
            case "stemmeTjekliste": {
                const t = this.tjeklisteTilstand();
                const delAf = (d) => ({ id: d.id, tekst: d.tekst });
                this.svar.stemmeTjekliste = {
                    brugNu: t.arbejdet.filter((d) => raw.afkrydsede.includes(d.id)).map(delAf),
                    vendeTilbage: t.arbejdet.filter((d) => !raw.afkrydsede.includes(d.id)).map(delAf),
                    ikkeArbejdet: t.ikkeArbejdet.map(delAf)
                };
                break;
            }
            /*---- 6.4: `biografi.stemme` ({ startsaetning, toLinjer, medIBiografi }). "Spring over" gemmer intet, men det, hun skrev, huskes ----*/
            case "biografi":
                this.husk.biografi = { startsaetning: raw.startsaetning, toLinjer: raw.toLinjer, medIBiografi: raw.medIBiografi };
                this.svar.biografi = raw.sprungetOver || !raw.toLinjer
                    ? null
                    : { startsaetning: raw.startsaetning, toLinjer: raw.toLinjer, medIBiografi: raw.medIBiografi };
                break;
            case "kunneDuHoere":
                this.svar.situationerLyderSomMig = raw.valg === "ja" ? "ja" : "enIkke";
                this.svar.situationTilHoejtlaesning = raw.handling === "tagMed" ? raw.situation : null;
                this.husk.kunneDuHoere = { valg: raw.valg, situation: raw.situation ?? null };
                break;
            default:
                break;
        }
    }

    /*---- 2.3: ét træk oversat. Det, hun har skrevet, huskes pr. træk-navn i `husk.oversaettelse`, og listen `svar.oversaettelse` får trækkets plads ----*/
    gemOversaettelse(boble, raw) {
        const nummer = nummerI(boble.id);
        const traek = this.personlighed()[nummer]?.traek;
        if (!traek) return;

        this.husk.oversaettelse = { ...(this.husk.oversaettelse || {}), [traek]: { ...raw } };

        const udeladt = raw.valg === "udeladt";
        const ord = raw.valg === "samme" ? traek : (raw.valg === "andetOrd" ? raw.ord : "");
        const liste = [...(this.svar.oversaettelse || [])];
        liste[nummer] = {
            traek,
            valg: raw.valg,
            ord: ord || "",
            saadan: udeladt ? "" : (raw.saadan || ""),
            ikkeSaadan: udeladt ? "" : (raw.ikkeSaadan || "")
        };
        this.svar.oversaettelse = liste;
    }

    /*---- `toneOrd[]` er det samlede resultat af begge veje i Modul 2: træk fra 2.3 (kilde "personlighed") + ord fra 2.5 med deres "sådan / ikke sådan" fra 2.6. Bygges igen efter hver boble, så det altid passer til svarene. Hvem er du læser det (se saveAndFinish, fase 3) ----*/
    opdaterToneOrd() {
        const fraTraek = this.beholdteTraek().map((o) => ({ ord: o.ord, kilde: "personlighed", saadan: o.saadan, ikkeSaadan: o.ikkeSaadan }));
        const fraListe = this.nyeOrd().map((o) => {
            const tekst = this.husk.ordTekster?.[o.ord] || {};
            return { ord: o.ord, kilde: o.kilde, saadan: tekst.saadan || "", ikkeSaadan: tekst.ikkeSaadan || "" };
        });
        this.svar.toneOrd = [...fraTraek, ...fraListe];
    }

    applySideEffects(boble, raw) {
        switch (grundId(boble.id)) {
            /*---- Svaret gemmes også fælles for Branding, så de andre rum ikke spørger igen ----*/
            case "1.5":
                gemErfaring(raw.optionId, SAADAN_LYDER_ID);
                break;

            /*---- Svarene samles i `stemmeEftersyn` (navnet fra manuskriptets "Det, rummet husker"). "Arbejd med det" giver beskrivelsen øverst i Modul 2 ----*/
            case "1E.2":
                this.svar.stemmeEftersyn = { ...(this.svar.stemmeEftersyn || {}), svar: { ...raw.svar } };
                this.svar.eftersynValg = raw.valg;
                this.svar.fraEftersyn = raw.valg === "arbejd";
                break;

            /*---- Et nyt valg af træk-oversættelser kan ændre, om hun har "få træk" ----*/
            case "2.2":
                delete this.svar.faaTraek;
                break;

            /*---- "Justér et ord": hun kommer tilbage til 2.7 bagefter ----*/
            case "2.7":
                if (raw.juster) this.hopMedRetur("2.7", grundId(raw.juster));
                break;

            /*---- 3.5: "Ja" lægger løfte-ordene på listen over ord, hun hellere vil undgå (via opdaterOrd()) ----*/
            case "3.5":
                this.svar.loefteOrdTilfoejet = raw.optionId === "ja";
                break;

            /*---- Biografiens byggesten gemmes i brandguiden med det samme (som Hvem er du's 7.5). "Spring over" rører ikke det, der evt. er gemt før ----*/
            case "6.4":
                if (this.svar.biografi) gemBrandguideDel("biografi.stemme", { ...this.svar.biografi, dato: new Date().toISOString() });
                break;

            /*---- "Skriv den om": hun kommer tilbage til 4.4 bagefter ----*/
            case "4.4":
                if (raw.handling === "skrivOm") this.hopMedRetur("4.4", "4.3");
                break;

            default:
                break;
        }
        this.opdaterToneOrd();
        this.opdaterOrd();
    }

    /*---- Hvor eftersynet eller hele vejen begynder efter 1.4/1.5 ----*/
    efterErfaring() {
        return this.erEftersyn() ? "1E.1" : "1.6";
    }

    /*---- Hvor flowet går hen, når det afhænger af svarene. Returnerer et boble-id - eller { sekvens, efter }, når en række bobler skal vises efter hinanden ----*/
    customNext(boble, raw) {
        switch (grundId(boble.id)) {
            case "1.4":
                return this.svar.erfaringKendtVedStart ? this.efterErfaring() : "1.5";

            case "1.5":
                return this.efterErfaring();

            case "1E.2":
                return raw.valg === "arbejd" ? "2.1" : "5.1";

            case "2.1":
                return this.personlighed().length ? "2.2" : "2.4";

            case "2.2": {
                const ids = this.personlighed().map((_, i) => `2.3-${i}`);
                return { sekvens: ids, efter: "efter-2.3" };
            }

            case "2.5": {
                const ids = this.nyeOrd().map((_, i) => `2.6-${i}`);
                return ids.length ? { sekvens: ids, efter: "2.7" } : "2.7";
            }

            case "2.7":
                return raw.juster || "3.1";

            case "4.2": {
                const ids = this.valgteSituationer().map((_, i) => `4.3-${i}`);
                return { sekvens: ids, efter: "4.4" };
            }

            case "4.4": {
                if (raw.handling !== "skrivOm") return "5.1";
                const nummer = this.valgteSituationer().findIndex((s) => s.id === raw.situation);
                return `4.3-${Math.max(nummer, 0)}`;
            }

            default:
                return null;
        }
    }

    /*---- Det, der sker, når en kø er færdig. "efter-2.3" er logik-tjekket efter det sidste træk: to eller flere ord tilbage → 2.7; ellers → tekstprøverne, og ordene derfra lægges til ----*/
    efterKoe(after) {
        if (after !== "efter-2.3") return after;
        if (this.beholdteTraek().length >= 2) return "2.7";
        this.svar.faaTraek = true;
        return "2.4";
    }

    async advance(boble, raw) {
        this.gemSvar(boble, raw);
        this.applySideEffects(boble, raw);

        if (boble.id === "1.2") {
            this.runSequence(raw.valgte.filter((id) => id !== "ingen").map((id) => `1.3-${id}`), "1.4");
            return;
        }

        if (boble.id === "6.6") {
            await this.saveAndFinish();
            return;
        }

        if (this.sequenceQueue) {
            this.advanceSequence();
            return;
        }

        /*---- Hop med retur: er hun sendt hertil for at rette et ord, går hun tilbage dertil i stedet for videre ----*/
        const retur = this.aktivRetur(boble.id);
        if (retur) {
            this.svar.retur = this.svar.retur.slice(0, -1);
            this.showBoble(retur.til);
            return;
        }

        const naeste = boble.next || this.customNext(boble, raw);
        if (naeste?.sekvens) {
            this.runSequence(naeste.sekvens, naeste.efter);
            return;
        }
        this.showBoble(naeste);
    }

    hopMedRetur(til, fra) {
        this.svar.retur = [...(this.svar.retur || []), { til, fra }];
    }

    aktivRetur(id) {
        const oeverst = (this.svar.retur || []).at(-1);
        return oeverst && oeverst.fra === grundId(id) ? oeverst : null;
    }

    runSequence(ids, afterId) {
        this.sequenceQueue = { ids: [...ids], afterId };
        this.advanceSequence();
    }

    advanceSequence() {
        if (this.sequenceQueue.ids.length) {
            this.showBoble(this.sequenceQueue.ids.shift());
            return;
        }

        const after = this.efterKoe(this.sequenceQueue.afterId);
        this.sequenceQueue = null;
        this.showBoble(after);
    }

    /*---- 6.6 "Tilbage til Branding": gemmer rummets endelige resultat (det giver "✓ Gennemført" på vælg rum-siden), rydder den gemte plads (som Hvem er du og Logo) og sender til Brandings vælg rum-side. Resultatet og brandguiden bliver liggende.
     *
     * HVAD ANDRE RUM KAN LÆSE HERFRA:
     *   const resultat = (await getSideOutput("saadan-lyder-din-praksis"))?.data;
     *   resultat.toneOrd  - [{ ord, kilde, saadan, ikkeSaadan }]. STÅR ØVERST MED VILJE:
     *                       Hvem er du læser det i 4.2 og 4.4 (hentToneOrd() i
     *                       js/engine/hvemErDuEngine.js). Omdøb det ikke uden at rette dér.
     *   + retning, ordPasser, ordUndgaa, klientOrd, fagsprog, invitation,
     *     situationTekster, toneBrief, stemmeTjekliste, biografi m.fl.
     * Brandguidens del 04, tone-briefen og biografi.stemme ligger desuden i
     * js/storage/brandingBrandguide.js. ----*/
    async saveAndFinish() {
        const s = this.svar;
        const resultat = {
            toneOrd: s.toneOrd || [],
            erfaring: s.erfaring ?? null,
            myter: s.myter || [],
            harStemme: s.harStemme ?? null,
            stemmeEftersyn: s.stemmeEftersyn ?? null,
            klientSituation: s.klientSituation ?? null,
            klientSaetninger: s.klientSaetninger || "",
            retning: s.retning || [],
            oversaettelse: s.oversaettelse || [],
            tekstproeverSvar: s.tekstproeverSvar || {},
            toneFaerreEndAnbefalet: Boolean(s.toneFaerreEndAnbefalet),
            retningOgOrd: s.retningOgOrd ?? null,
            ordPasser: s.ordPasser || [],
            ordUndgaa: s.ordUndgaa || [],
            klientOrd: s.klientOrd || [],
            fagsprog: s.fagsprog ?? null,
            fagordForklaring: s.fagordForklaring || "",
            invitation: s.invitation ?? null,
            loefteOrdTilfoejet: Boolean(s.loefteOrdTilfoejet),
            situationer: s.situationer || [],
            situationTekster: s.situationTekster || {},
            situationTilHoejtlaesning: s.situationTilHoejtlaesning ?? null,
            situationerLyderSomMig: s.situationerLyderSomMig ?? null,
            hoejtlaesningTekst: s.hoejtlaesningTekst ?? null,
            hoejtlaesningSvar: s.hoejtlaesningSvar ?? null,
            justeretTekst: s.justeretTekst || "",
            lyderSomStemmen: s.lyderSomStemmen ?? null,
            toneBrief: s.toneBrief ?? null,
            stemmeTjekliste: s.stemmeTjekliste ?? null,
            biografi: s.biografi ?? null,
            rumFaerdigt: new Date().toISOString()
        };
        const dokumentation = [
            (s.toneOrd || []).length ? `Min praksis lyder: ${opremsning(s.toneOrd.map((t) => t.ord))}` : "",
            (s.retning || []).length ? `Klienten skal sidde tilbage med: ${s.retning.join(", ")}` : ""
        ].filter(Boolean).join("\n");

        try {
            await saveSideOutput(SAADAN_LYDER_ID, resultat, dokumentation);
            await clearSidePosition(SAADAN_LYDER_ID);
        } catch {
            /* Kan det ikke gemmes (fx fravalgt browserlagring), sendes hun alligevel videre */
        }
        window.location.href = BRANDING_HUB;
    }

    exitRoom() {
        showExitConfirmation({
            ...udgang,
            tekst: isStorageOptedOut() ? udgang.ikkeGemt : udgang.gemt
        }, () => this.historik.genvis(), () => {
            window.location.href = BRANDING_HUB;
        });
    }
}

export { SAADAN_LYDER_ID };
