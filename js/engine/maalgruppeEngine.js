import { RENDERERS, showWelcome, showExitConfirmation, setRumNavigation, setRumNavn } from "./maalgruppeUi.js";
import { velkomst, udgang, moduler, BOBLER, RUM_NAVN, RECAP, VENDE_TILBAGE_TEKSTER } from "../data/maalgruppe.js";
import { getSidePosition, saveSidePosition, clearSidePosition, isStorageOptedOut, getSideOutput } from "../storage/storage.js";
import { hentBrandingUdgangspunkt, gemErfaring, ERFARING } from "../storage/brandingUdgangspunkt.js";
import { BRANDING_HUB } from "./brandingExit.js";
import { RumHistorik } from "./rumHistorik.js";

/*---- Rummets side-id = filnavnet uden .html. Bruges i <body data-side>, i sideStart i js/app.js, på kortet på vælg rum-siden og som id i lageret ----*/
const MAALGRUPPE_ID = "hvem-kan-du-hjaelpe";
const HVEM_ER_DU_ID = "hvem-er-du";

/*----------------------------------------------------------------------------
 * LÆSNING FRA ANDRE RUM - kun som forslag. Rummet skal virke fuldt ud, også
 * hvis intet findes. Alt, der ikke ligner det forventede, sorteres fra, så
 * forkerte data aldrig får rummet til at fejle.
 * ----------------------------------------------------------------------------
 */

/*---- Værdiernes navne (kun dem med et navn) ----*/
function rensVaerdier(liste) {
    if (!Array.isArray(liste)) return [];
    return liste.map((v) => String(v?.navn ?? "").trim()).filter(Boolean);
}

/*---- Værdierne fra Hvem er du (vises i 2.3): først det endelige resultat (rummet er gennemført). Findes det ikke, så den gemte plads - hun kan have holdt pause dér. Samme greb som Sådan lyder's hentPersonlighed() ----*/
async function hentVaerdier() {
    try {
        const fraResultat = rensVaerdier((await getSideOutput(HVEM_ER_DU_ID))?.data?.vaerdier);
        if (fraResultat.length) return fraResultat;
    } catch {
        /* prøv den gemte plads */
    }
    try {
        return rensVaerdier((await getSidePosition(HVEM_ER_DU_ID))?.position?.svar?.vaerdier);
    } catch {
        return [];
    }
}

/*---- Har hun været i Hvem er du (gennemført eller påbegyndt)? Afgør Se også-skiltet i 2.3 ----*/
async function harVaeretIHvemErDu() {
    try {
        if (await getSideOutput(HVEM_ER_DU_ID)) return true;
        return Boolean(await getSidePosition(HVEM_ER_DU_ID));
    } catch {
        return false;
    }
}

/*---- Fjerner tomme ord og dubletter (uden forskel på store og små bogstaver; det første beholdes) ----*/
function unikke(liste) {
    const ud = [];
    (liste || []).forEach((o) => {
        const ren = String(o ?? "").trim();
        if (ren && !ud.some((u) => u.toLowerCase() === ren.toLowerCase())) ud.push(ren);
    });
    return ud;
}

/*---- 4.3: dem, hun var bange for at lukke ude (1.7), som små mærkater. Feltet er fri tekst, så det deles ved linjeskift, semikolon, komma og " og ", højst fem.
 * Et stykke, der begynder med fx "der" eller "som", hører til det foregående - ellers blev manuskriptets eget eksempel "dem, der bare vil slappe af" til to mærkater ----*/
const HAENGER_VED = /^(der|som|hvor|hvis|når|fordi|men)\b/i;

function bangeEtiketter(tekst) {
    const stykker = [];
    String(tekst ?? "").split(/[;\n]/).forEach((linje) => {
        linje.split(/(,| og )/).forEach((del, i, alle) => {
            if (i % 2 === 1) return;
            const ren = del.trim();
            if (!ren) return;
            if (stykker.length && i > 0 && HAENGER_VED.test(ren)) stykker[stykker.length - 1] += `${alle[i - 1]} ${ren}`.replace(/\s+,/, ",").replace(/\s{2,}/g, " ");
            else stykker.push(ren);
        });
    });
    return unikke(stykker).slice(0, 5);
}

/*---- Modulet er tallet foran boble-id'et ("1E.2" ligger i Modul 1, "4.4" i Modul 4) ----*/
function modulAf(id) {
    return Number(String(id).match(/^\d+/)?.[0]) || 1;
}

/*----------------------------------------------------------------------------
 * Motor for det uddybende rum "Hvem kan du bedst hjælpe?" (Branding,
 * BRA-MAALGRUPPE-001).
 *
 * Kopieret efter Sådan lyder din praksis (js/engine/saadanLyderEngine.js), så
 * teamet kan læse den ene ud fra den anden:
 *   - BOBLER i js/data/maalgruppe.js er keyet på boble-id. Næste boble er et
 *     fast `next` på boblen, ellers afgør customNext() det ud fra svarene.
 *   - `this.svar` er det, der gemmes (og rulles tilbage ved et hop tilbage).
 *     `this.husk` er det, felterne udfyldes med, så det, hun har skrevet, er
 *     der igen, når hun går frem.
 *   - Svarene gemmes efter hver boble (gemPosition()), så hun kan holde pause.
 *   - Hop med retur (`svar.retur`, hopMedRetur()/aktivRetur()): "Ja, jeg vil
 *     skrive det om" i 3.2 sender til felterne i 3.1 og tilbage til 3.2, og
 *     "Justér" i 4.2 sender til 4.1 og tilbage til 4.2.
 *   - Køen (runSequence()/advanceSequence()) er med fra start, selvom den
 *     først bruges i Modul 5 (fase 3).
 *
 * HVAD STYRER HVAD:
 *   - Eftersyn eller hele vejen: `harMaalgruppe` (1.2). "lyttet"/"bud" →
 *     eftersyn (1E.1-1E.2). Udfaldet af 1E.2 følger manuskriptets tabel
 *     "Eftersynets udfald" (se eftersynRespons() og applySideEffects()).
 *   - "Kan ikke se pointen" (`spildAfTid`): 1.2a, og en lille linje øverst i 1.4.
 *   - Nystartede: `erfaring` (js/storage/brandingUdgangspunkt.js). Boblens
 *     `nystartet`-felter lægges oven på i resolveContent().
 *   - 1.3 ("Har du allerede klienter?") springes over, når `erfaring` er kendt
 *     ved start - uanset hvilket rum svaret kom fra (som i Sådan lyder).
 *
 * MIDLERTIDIGT (fase 1-2): når flowet når en boble, der ikke er bygget endnu,
 * vises en skærm, der siger det (visIkkeBygget()). Den SKAL fjernes, før
 * rummet merges til branding-setup (aftalt med Heidi 2026-12-04).
 * ----------------------------------------------------------------------------
 */

export class MaalgruppeEngine {

    svar = {};
    husk = {};
    sequenceQueue = null;
    historik = new RumHistorik();
    fraBranding = false;
    /*---- Fra andre rum, læst frisk ved start (kun til visning, ikke gemt i svarene) ----*/
    vaerdier = [];
    vaeretIHvemErDu = false;

    async start() {
        setRumNavn(RUM_NAVN);
        setRumNavigation(() => this.historik.navigation(RUM_NAVN, moduler));

        const params = new URLSearchParams(window.location.search);
        this.fraBranding = params.get("fra") === "velkommen-branding";
        this.vaerdier = await hentVaerdier();
        this.vaeretIHvemErDu = await harVaeretIHvemErDu();

        let gemt = null;
        try {
            gemt = await getSidePosition(MAALGRUPPE_ID);
        } catch {
            gemt = null;
        }

        if (gemt?.position?.bobleId && BOBLER[gemt.position.bobleId]) {
            showWelcome({
                heading: velkomst.heading,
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
        /*---- Huskes, så 1.3 stadig vises, hvis hun svarer der og går tilbage til 1.2 ----*/
        this.svar.erfaringKendtVedStart = Boolean(erfaring);

        /*---- Velkomstskærmen ER manuskriptets Boble 1.1, så flowet fortsætter direkte til 1.2 ----*/
        showWelcome({
            heading: velkomst.heading,
            tekst: this.fraBranding ? velkomst.fraBranding : velkomst.standard,
            linje: velkomst.pauseLinje,
            knapper: [{ id: "start", text: velkomst.startKnap, onClick: () => this.gaaIndIFlow("1.2") }]
        });
    }

    async startForfra() {
        try {
            await clearSidePosition(MAALGRUPPE_ID);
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

    async showBoble(id) {
        /*---- MIDLERTIDIGT (fase 1-2): boblen er ikke bygget endnu ----*/
        if (!BOBLER[id]) {
            this.visIkkeBygget(id);
            return;
        }

        const tilstand = { svar: structuredClone(this.svar), sequenceQueue: structuredClone(this.sequenceQueue), bobleId: id };
        /*---- Hopper hun ind for at rette noget (3.2 → 3.1, 4.2 → 4.1), ligger boblen allerede tidligere i ruten. Historikken ville så se det som et hop tilbage og skære resten af ruten væk. Derfor får besøget sit eget navn i ruten ("3.1-ret-3.2"), som i Sådan lyder ----*/
        const retur = this.aktivRetur(id);
        const ruteId = retur ? `${id}-ret-${retur.til}` : id;
        this.historik.besoeg(BOBLER[id].modul, ruteId, () => {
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

    /*---- MIDLERTIDIGT (fase 1-2): skærmen "Her slutter det, der er bygget indtil videre". Ligger i ruten, så "Tilbage" virker, men pladsen gemmes ikke her - så "Fortsæt, hvor jeg slap" altid lander på en bygget boble. SKAL FJERNES (med showIkkeByggetBoble i maalgruppeUi.js og teksterne i SMAA_TEKSTER), før rummet merges til branding-setup ----*/
    visIkkeBygget(id) {
        const tilstand = { svar: structuredClone(this.svar), sequenceQueue: structuredClone(this.sequenceQueue), bobleId: id };
        this.historik.besoeg(modulAf(id), id, () => this.visIkkeBygget(id), tilstand);
        RENDERERS.ikkeBygget({ id, type: "ikkeBygget" }, { manuskriptId: id, ideBankKilde: `${MAALGRUPPE_ID} ${id}` }, () => {}, () => this.exitRoom());
    }

    /*---- Gemmer pladsen efter hver boble. Fejler stille (fx ved fravalgt browserlagring) - rummet virker stadig, svarene huskes bare ikke ----*/
    async gemPosition(bobleId) {
        try {
            await saveSidePosition(MAALGRUPPE_ID, {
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
        return this.svar.harMaalgruppe === "lyttet" || this.svar.harMaalgruppe === "bud";
    }

    /*---- Indholdet, som det skal vises lige nu: nystartet-udgaver lagt oven på, og bobler, hvis tekst afhænger af tidligere svar ----*/
    resolveContent(id) {
        const base = BOBLER[id];
        const boble = structuredClone(base);
        const nystartet = this.erNystartet();

        if (nystartet && base.nystartet) Object.assign(boble, structuredClone(base.nystartet));
        if (nystartet) {
            boble.spoergsmaal = boble.spoergsmaal?.map((s) => (s.nystartet ? { ...s, tekst: s.nystartet } : s));
            boble.options = boble.options?.map((o) => (o.nystartet ? { ...o, text: o.nystartet } : o));
            boble.fields = boble.fields?.map((f) => (f.nystartet ? { ...f, label: f.nystartet } : f));
        }
        /*---- Punkter i en liste kan have deres egen nystartet-tekst (2.1). Skærmen skal kun have teksten ----*/
        boble.list = boble.list?.map((p) => (typeof p === "string" ? p : (nystartet && p.nystartet ? p.nystartet : p.tekst)));

        switch (id) {
            case "1E.1":
                if (this.svar.harMaalgruppe === "bud") boble.paragraphs = [...base.paragraphsBud];
                break;

            case "1.4":
                if (this.svar.harMaalgruppe === "spildAfTid") boble.foerLinje = base.spildAfTidLinje;
                break;

            /*---- Svaret er den første linje, der skifter, + den fælles tekst. Den fælles skærm sætter svaret i ét <p>, så afsnittene skilles med </p><p> ----*/
            case "1.6":
                boble.options = boble.options.map((o) => ({ ...o, response: [o.forsteLinje, ...base.faellesRespons].join("</p><p>") }));
                break;

            /*---- Se også-skiltet om Hvem er du vises kun, hvis hun ikke har været der ----*/
            case "2.3":
                if (this.vaeretIHvemErDu) delete boble.seOgsaa;
                break;

            /*---- Den ekstra linje om forståelse og faglige kompetencer: nystartede, eller hvis hun skrev et ønske i 2.2 ----*/
            case "2.4":
                if (nystartet || this.svar.oenske) boble.paragraphs = [...boble.paragraphs, base.oenskeTillaeg];
                break;

            /*---- Kommer hun fra "Ja, jeg vil skrive det om" (3.2), står linjen øverst, og knappen hedder "Nu er det en situation" ----*/
            case "3.1":
                if (this.aktivRetur("3.1")) {
                    boble.foerLinje = base.omskriv.linje;
                    boble.nextButtonText = base.omskriv.nextButtonText;
                }
                break;

            /*---- Eftersynet, der arbejder videre: linjen om, at beskrivelsen allerede står i feltet ----*/
            case "4.1":
                if (this.svar.fraEftersyn) boble.paragraphs = [...boble.paragraphs, base.eftersynLinje];
                break;

            /*---- Skrev hun ingen i 1.7, står kun hendes bud i midten ----*/
            case "4.3":
                if (!bangeEtiketter(this.svar.bangeForAtAfvise).length) boble.paragraphs = [...base.paragraphsIngen];
                break;

            default:
                break;
        }

        return boble;
    }

    /*---- Boblens nummer, som det står i manuskriptet, til testtilstanden (?test=1) ----*/
    manuskriptIdFor(id) {
        return BOBLER[id]?.manuskriptId || id;
    }

    /*---- Det, skærmen skal bruge ud over selve teksten. Al tekst fra brugeren sendes som ren tekst - maalgruppeUi.js oversætter den sikkert til HTML ----*/
    gatherContext(boble) {
        const ctx = {
            prefill: this.prefillFor(boble),
            recap: this.recapFor(boble),
            nystartet: this.erNystartet(),
            ideBankKilde: `${MAALGRUPPE_ID} ${this.manuskriptIdFor(boble.id)}`,
            manuskriptId: this.manuskriptIdFor(boble.id)
        };

        if (boble.type === "eftersyn") ctx.eftersynRespons = (svar) => this.eftersynRespons(boble, svar);

        if (boble.id === "2.3") ctx.vaerdier = this.vaerdier;

        if (boble.id === "2.4") ctx.treSvar = { ...(this.svar.treSpoergsmaal || {}) };

        if (boble.id === "4.2") ctx.tjekRespons = (svar) => this.tjekRespons(boble, svar);

        if (boble.id === "4.3") ctx.maalskive = { midte: this.budTekst(), etiketter: bangeEtiketter(this.svar.bangeForAtAfvise) };

        return ctx;
    }

    /*---- Svaret efter eftersynet (1E.2), jf. manuskriptets tabel "Eftersynets udfald":
     *   fem gange ja                → "en målgruppe, der holder" ("Dit bud er mere færdigt …", når hun valgte "et bud")
     *   kun det sidste nej (hørt)   → prototype-skubbet
     *   et af de første fire nej    → to knapper: arbejd med den / god nok for nu ----*/
    eftersynRespons(boble, svar) {
        const r = boble.responser;
        const forsteFire = boble.spoergsmaal.filter((s) => s.id !== "hoert");
        if (forsteFire.some((s) => svar[s.id] === false)) return r.nogleNej;
        if (svar.hoert === false) return r.kunHoertNej;
        return this.svar.harMaalgruppe === "bud" ? { ...r.alleJa, tekst: r.alleJaBud } : r.alleJa;
    }

    /*---- Hendes bud, som det står nu: formuleringen (4.1) - eller beskrivelsen fra eftersynet, før/uden 4.1 ----*/
    budTekst() {
        return this.svar.formulering || this.svar.maalgruppeEftersyn?.beskrivelse || "";
    }

    /*---- Svaret i 4.2. Teksterne lægges efter hinanden, og knapperne afhænger af, hvad der var "Ikke helt":
     *   begge ja                 → "Videre"
     *   kun det første ikke helt → "Justér" / "Videre"
     *   det andet ikke helt      → "Justér" / "Jeg noterer det"
     * Den lille linje står under alle svar. Hun kan altid gå videre - rummet bestemmer ikke for hende ----*/
    tjekRespons(boble, svar) {
        const r = boble.responser;
        const k = boble.knapper;
        const tekster = [];
        if (svar.konkret === false) tekster.push(r.konkretIkkeHelt);
        if (svar.fagligt === false) tekster.push(r.fagligtIkkeHelt);
        if (svar.konkret && svar.fagligt) tekster.push(r.beggeJa);
        tekster.push(r.linje);

        const knapper = svar.konkret && svar.fagligt
            ? [{ id: "videre", text: k.videre }]
            : svar.fagligt === false
                ? [{ id: "juster", text: k.juster }, { id: "noter", text: k.noter }]
                : [{ id: "juster", text: k.juster }, { id: "videre", text: k.videre }];
        return { tekster, knapper };
    }

    /*---- Det, hun tidligere har skrevet eller valgt i boblen. Kommer fra `this.husk`, så det også er der efter et hop tilbage ----*/
    prefillFor(boble) {
        switch (boble.id) {
            case "1.7":
                return this.husk.bange || {};
            case "2.2":
                return this.husk.moenstreFelter || {};
            case "2.4":
                return { valgt: this.husk.overlapSvar ?? null, overlap: this.husk.overlap ?? "" };
            case "3.3":
                return this.husk.ordFelter || {};
            /*---- 4.1: på eftersynet, der arbejder videre, er feltet udfyldt med hendes beskrivelse første gang ----*/
            case "4.1":
                return { felter: { formulering: this.husk.formulering ?? (this.svar.fraEftersyn ? (this.svar.maalgruppeEftersyn?.beskrivelse || "") : "") } };
            case "4.2":
                return { svar: this.husk.formuleringTjek || {} };
            case "4.4":
                return { tekst: this.husk.saetningTilDem || "" };
            default:
                break;
        }

        switch (boble.type) {
            case "choice":
                return { valgt: this.husk[boble.answerKey] ?? null };
            case "eftersyn":
                return { svar: this.husk[boble.answerKey] || {} };
            case "skriv":
                return { felter: { ...(this.husk[boble.answerKey] || {}) } };
            default:
                return {};
        }
    }

    /*---- Opsamlinger øverst på skærmen.
     *   1E.2: hendes beskrivelse.
     *   Modul 2-3 på eftersynet, der arbejder videre: "Dit bud" i en lille boks øverst.
     *   2.4: hendes mønstre - eller hendes ønske - fra 2.2. ----*/
    recapFor(boble) {
        const s = this.svar;
        const recap = [];
        const beskrivelse = s.maalgruppeEftersyn?.beskrivelse;

        if (boble.id === "1E.2" && beskrivelse) recap.push({ label: RECAP.dinBeskrivelse, value: beskrivelse });
        if ((boble.modul === 2 || boble.modul === 3) && s.fraEftersyn && beskrivelse) recap.push({ label: RECAP.ditBud, value: beskrivelse });

        if (boble.id === "2.4") {
            if ((s.moenstre || []).length) recap.push({ label: RECAP.moenstre, values: s.moenstre });
            else if (s.oenske) recap.push({ label: RECAP.oenske, value: s.oenske });
        }

        /*---- 3.1: hendes overlap fra 2.4 ----*/
        if (boble.id === "3.1") recap.push(...this.overlapRecap());

        /*---- 3.2: "Kig på det, du har skrevet" - hendes fire svar fra 3.1 ----*/
        if (boble.id === "3.2") recap.push(...this.menneskerRecap());

        /*---- 4.1: det, hun har fundet, samlet. Tomme dele vises ikke ----*/
        if (boble.id === "4.1") {
            recap.push(...this.overlapRecap(), ...this.menneskerRecap());
            const ord = (s.maalgruppeOrd || []).map((o) => o.ord);
            if (ord.length) recap.push({ label: RECAP.ord, values: ord });
        }

        /*---- 4.2 og 4.4: hendes bud øverst (formuleringen, eller beskrivelsen på eftersynet) ----*/
        if ((boble.id === "4.2" || boble.id === "4.4") && this.budTekst()) recap.push({ label: RECAP.formulering, value: this.budTekst() });
        return recap;
    }

    overlapRecap() {
        const s = this.svar;
        if (!s.overlap) return [];
        return [{ label: s.overlapSvar === "hverSinRetning" ? RECAP.overlapHverSin : RECAP.overlap, value: s.overlap }];
    }

    menneskerRecap() {
        const m = this.svar.mennesker || {};
        return ["livet", "hverdag", "oensker", "soeger"]
            .filter((id) => String(m[id] ?? "").trim())
            .map((id) => ({ label: RECAP[id], value: m[id] }));
    }

    /*---- Svar-håndtering + flow ----*/

    /*---- Lægger svaret ind i `this.svar` (det, der gemmes) og `this.husk` (det, felterne udfyldes med). Navnene i `this.svar` er manuskriptets ("Det, rummet husker") ----*/
    gemSvar(boble, raw) {
        const key = boble.answerKey;

        switch (boble.id) {
            /*---- 1E.1: `maalgruppeEftersyn.beskrivelse` ----*/
            case "1E.1":
                this.svar.maalgruppeEftersyn = { ...(this.svar.maalgruppeEftersyn || {}), beskrivelse: raw.felter.beskrivelse };
                this.husk.maalgruppeEftersyn = { ...raw.felter };
                return;

            /*---- 1E.2: svarene samles i `maalgruppeEftersyn` (se applySideEffects()) ----*/
            case "1E.2":
                this.husk.eftersynSvar = { ...raw.svar };
                return;

            /*---- 1.7: `bangeForAtAfvise` - en type menneske eller situation, ikke en person (hjælpelinjen siger det) ----*/
            case "1.7":
                this.svar.bangeForAtAfvise = raw.ingen ? "" : raw.tekst;
                this.husk.bange = { tekst: raw.tekst, ingen: raw.ingen };
                return;

            /*---- 2.2: `moenstre[]`, `ingenMoenster` og `oenske`. Kun det, der går igen hos flere - der findes ingen felter pr. person ----*/
            case "2.2":
                this.svar.moenstre = raw.kort;
                this.svar.ingenMoenster = Boolean(raw.ingenMoenster);
                this.svar.oenske = raw.ingenMoenster ? raw.oenske : "";
                this.husk.moenstreFelter = { kort: raw.kort, ingenMoenster: raw.ingenMoenster, oenske: raw.oenske };
                return;

            /*---- 3.1 efter "skriv det om": huskes, så 3.2 kan gemme "omskrevet". Felterne gemmes som almindelige tekstfelter nedenfor ----*/
            case "3.1":
                if (this.aktivRetur("3.1")) this.svar.omskrevet = true;
                break;

            /*---- 3.2: `situationFremforDiagnose` (ok / omskrevet). "skrivOm" huskes ikke som valg, så intet er valgt, når hun kommer tilbage fra felterne ----*/
            case "3.2":
                this.svar.situationValg = raw.optionId;
                if (raw.optionId === "skrivOm") {
                    delete this.husk.situationValg;
                } else {
                    this.husk.situationValg = raw.optionId;
                    this.svar.situationFremforDiagnose = this.svar.omskrevet ? "omskrevet" : "ok";
                }
                return;

            /*---- 3.3: `maalgruppeOrd[]` ({ ord, kilde, dato }). Har klienter: kilde "hoert"; nystartet: "foreloebigt" (et første bud, indtil hun har hørt dem). "Spring over" gemmer ingen ord, men det, hun skrev, huskes. Læses af Sådan lyder din praksis (3.2) ----*/
            case "3.3": {
                const kilde = this.erNystartet() ? "foreloebigt" : "hoert";
                const dato = new Date().toISOString();
                this.husk.ordFelter = { kort: raw.kort };
                this.svar.maalgruppeOrd = raw.sprungetOver ? [] : unikke(raw.kort).map((ord) => ({ ord, kilde, dato }));
                this.svar.ordSprunget = Boolean(raw.sprungetOver);
                return;
            }

            /*---- 4.1: `formulering`. Ændrer hun den (fx efter "Justér" i 4.2), lægges den tidligere i `formuleringHistorik[]`, som aldrig tømmes. På eftersynet, der arbejder videre, tæller beskrivelsen som den tidligere ----*/
            case "4.1": {
                const ny = raw.felter.formulering;
                const tidligere = this.svar.formulering ?? (this.svar.fraEftersyn ? this.svar.maalgruppeEftersyn?.beskrivelse : "");
                if (tidligere && tidligere.trim() !== ny.trim()) {
                    this.svar.formuleringHistorik = [...(this.svar.formuleringHistorik || []), { tekst: tidligere, dato: new Date().toISOString() }];
                }
                this.svar.formulering = ny;
                this.husk.formulering = ny;
                return;
            }

            /*---- 4.2: `formuleringTjek` ({ konkret, fagligt }: true = "Ja", false = "Ikke helt"). "Jeg noterer det" lægger et punkt i `vendeTilbage[]` (kilde "4.2-fagligt"), hvis det ikke allerede findes ----*/
            case "4.2": {
                const b = BOBLER["4.2"];
                this.svar.formuleringTjek = { ...raw.svar };
                this.husk.formuleringTjek = { ...raw.svar };
                const liste = this.svar.vendeTilbage || [];
                if (raw.handling === "noter" && !liste.some((p) => p.kilde === "4.2-fagligt")) {
                    this.svar.vendeTilbage = [...liste, { id: "4.2-fagligt", tekst: b.vendeTilbageTekst, kilde: "4.2-fagligt", dato: new Date().toISOString() }];
                }
                return;
            }

            /*---- 4.4: `saetningTilDem` ----*/
            case "4.4":
                this.svar.saetningTilDem = raw.tekst;
                this.husk.saetningTilDem = raw.tekst;
                return;

            /*---- 2.4: `overlap` (feltet) og `overlapSvar` (overlap / hverSinRetning) ----*/
            case "2.4":
                this.svar.overlap = raw.overlap;
                this.svar.overlapSvar = raw.optionId;
                this.husk.overlap = raw.overlap;
                this.husk.overlapSvar = raw.optionId;
                return;

            default:
                break;
        }

        switch (boble.type) {
            case "choice":
                this.svar[key] = raw.optionId;
                this.husk[key] = raw.optionId;
                break;
            case "skriv":
                this.svar[key] = { ...(this.svar[key] || {}), ...raw.felter };
                this.husk[key] = { ...(this.husk[key] || {}), ...raw.felter };
                break;
            default:
                break;
        }
    }

    applySideEffects(boble, raw) {
        switch (boble.id) {
            /*---- Svaret gemmes også fælles for Branding, så de andre rum ikke spørger igen ----*/
            case "1.3":
                gemErfaring(raw.optionId, MAALGRUPPE_ID);
                break;

            case "1E.2":
                this.efterEftersyn(boble, raw);
                break;

            /*---- "Ja, jeg vil skrive det om": felterne i 3.1, og så tilbage hertil ----*/
            case "3.2":
                if (raw.optionId === "skrivOm") this.hopMedRetur("3.2", "3.1");
                break;

            /*---- "Justér": 4.1, og så tilbage hertil ----*/
            case "4.2":
                if (raw.handling === "juster") this.hopMedRetur("4.2", "4.1");
                break;

            default:
                break;
        }
    }

    /*---- 1E.2, jf. manuskriptets tabel "Eftersynets udfald":
     *   - "arbejd" (Ja, lad os arbejde med den): videre i Modul 2-3 med "Dit bud" øverst. `formulering` skrives først i 4.1 (feltet udfyldes med beskrivelsen).
     *   - Alle andre udfald: `formulering` = beskrivelsen.
     *   - "godtNok" (Den er god nok for nu): ét punkt i `vendeTilbage[]` pr. nej-svar.
     * `vendeTilbage[]`-punkter fra 1E.2 bygges forfra hver gang (hun kan gå tilbage og svare om). Punkter fra andre steder (4.2) røres ikke ----*/
    efterEftersyn(boble, raw) {
        const s = this.svar;
        const arbejd = raw.valg === "arbejd";
        s.maalgruppeEftersyn = { ...(s.maalgruppeEftersyn || {}), svar: { ...raw.svar }, arbejderVidere: arbejd };
        s.fraEftersyn = arbejd;

        if (arbejd) delete s.formulering;
        else s.formulering = s.maalgruppeEftersyn.beskrivelse || "";

        const dato = new Date().toISOString();
        const andre = (s.vendeTilbage || []).filter((p) => !String(p.kilde).startsWith("1E.2-"));
        const nye = raw.valg === "godtNok"
            ? boble.spoergsmaal
                .filter((sp) => raw.svar[sp.id] === false)
                .map((sp) => {
                    const tekst = sp.id === "hoert" && this.erNystartet() ? VENDE_TILBAGE_TEKSTER.hoertNystartet : VENDE_TILBAGE_TEKSTER[sp.id];
                    return { id: `1E.2-${sp.id}`, tekst, kilde: `1E.2-${sp.id}`, dato };
                })
            : [];
        s.vendeTilbage = [...andre, ...nye];
    }

    /*---- Hvor eftersynet eller hele vejen begynder efter 1.2/1.2a/1.3 ----*/
    efterErfaring() {
        return this.erEftersyn() ? "1E.1" : "1.4";
    }

    /*---- Hvor flowet går hen, når det afhænger af svarene. Returnerer et boble-id - eller { sekvens, efter }, når en række bobler skal vises efter hinanden ----*/
    customNext(boble, raw) {
        const erfaringKendt = this.svar.erfaringKendtVedStart;
        switch (boble.id) {
            /*---- "Kan ikke se pointen" → 1.2a først. Ellers 1.3, hvis erfaring ikke er kendt ----*/
            case "1.2":
                if (raw.optionId === "spildAfTid") return "1.2a";
                return erfaringKendt ? this.efterErfaring() : "1.3";

            case "1.2a":
                return erfaringKendt ? "1.4" : "1.3";

            case "1.3":
                return this.efterErfaring();

            /*---- "Arbejd med den" → 2.1. Alle andre udfald → 4.4 ----*/
            case "1E.2":
                return raw.valg === "arbejd" ? "2.1" : "4.4";

            /*---- Eftersynet, der arbejder videre, går fra 2.1 direkte til 2.4 (manuskriptets tabel) ----*/
            case "2.1":
                return this.svar.fraEftersyn ? "2.4" : "2.2";

            case "3.2":
                return raw.optionId === "skrivOm" ? "3.1" : "3.3";

            case "4.2":
                return raw.handling === "juster" ? "4.1" : "4.3";

            default:
                return null;
        }
    }

    async advance(boble, raw) {
        this.gemSvar(boble, raw);
        this.applySideEffects(boble, raw);

        if (this.sequenceQueue) {
            this.advanceSequence();
            return;
        }

        /*---- Hop med retur: er hun sendt hertil for at rette noget, går hun tilbage dertil i stedet for videre ----*/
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
        return oeverst && oeverst.fra === id ? oeverst : null;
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

        const after = this.sequenceQueue.afterId;
        this.sequenceQueue = null;
        this.showBoble(after);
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

export { MAALGRUPPE_ID };
