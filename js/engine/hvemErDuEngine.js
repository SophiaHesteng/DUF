import { RENDERERS, showWelcome, showExitConfirmation, setRumNavigation } from "./hvemErDuUi.js";
import { velkomst, udgang, moduler, BOBLER, RECAP, RUM_NAVN, VAERDI_EKSEMPLER, TRAEK_EKSEMPLER, SMAA_TEKSTER } from "../data/hvemErDu.js";
import { getSidePosition, saveSidePosition, clearSidePosition, isStorageOptedOut, saveSideOutput, getSideOutput } from "../storage/storage.js";
import { gemBrandguideDel } from "../storage/brandingBrandguide.js";
import { hentBrandingUdgangspunkt, gemErfaring, ERFARING, VELKOMMEN_BRANDING_ID } from "../storage/brandingUdgangspunkt.js";
import { BRANDING_HUB } from "./brandingExit.js";
import { RumHistorik } from "./rumHistorik.js";

const HVEM_ER_DU_ID = "hvem-er-du";

/*---- Side-id'et på "Sådan lyder din praksis" (kommer). Hvem er du læser hendes ord (`toneOrd`) fra det rums endelige resultat - se hentToneOrd() ----*/
const SAADAN_LYDER_ID = "saadan-lyder-din-praksis";

/*---- Hendes ord fra "Sådan lyder din praksis", hvis hun har været der først: [{ ord, saadan, ikkeSaadan }]. Læses fra det rums endelige resultat (getSideOutput(SAADAN_LYDER_ID).data.toneOrd). Rummet findes ikke endnu, så som regel er listen tom - og så ser 4.2 og 4.4 ud som før. Alt, der ikke ligner et ord, sorteres fra, så forkerte data aldrig får rummet til at fejle ----*/
async function hentToneOrd() {
    try {
        const liste = (await getSideOutput(SAADAN_LYDER_ID))?.data?.toneOrd;
        if (!Array.isArray(liste)) return [];
        return liste
            .map((t) => (typeof t === "string" ? { ord: t } : t))
            .filter((t) => t && typeof t.ord === "string" && t.ord.trim())
            .map((t) => ({ ord: t.ord.trim(), saadan: String(t.saadan ?? "").trim(), ikkeSaadan: String(t.ikkeSaadan ?? "").trim() }));
    } catch {
        return [];
    }
}

/*---- Ord sammenlignes uden forskel på store og små bogstaver ----*/
function sammeOrd(a, b) {
    return String(a ?? "").trim().toLowerCase() === String(b ?? "").trim().toLowerCase();
}

/*---- Den boble, hun sendes til, når hun vil rette en del (6.4b "Der mangler noget" og "Ret" i 7.1). 6.3 kalder brandpersonligheden "traek", 7.1 kalder den "personlighed" ----*/
const DEL_BOBLE = { why: "2.5", vaerdier: "3.6", traek: "4.6", personlighed: "4.6" };

/*---- Gentagne bobler (3.4, 4.4) har id'er som "3.4-2": grund-boblen + nummeret på værdien/trækket. Andre id'er med bindestreg ("1.3-etRigtigt") findes direkte i BOBLER ----*/
function grundId(id) {
    return BOBLER[id] ? id : String(id).replace(/-\d+$/, "");
}

function nummerI(id) {
    return Number(String(id).match(/-(\d+)$/)?.[1]);
}

/*---- Navne, brugeren selv har skrevet (fx en egen værdi), sættes ind i overskrifter. De må ikke kunne læses som kode ----*/
function escapeHtml(tekst) {
    return String(tekst ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

/*----------------------------------------------------------------------------
 * Motor for det uddybende rum "Hvem er du som behandler?" (Branding).
 *
 * Bygget efter Logos mønster (js/engine/logoEngine.js), så teamet kan læse
 * den ene ud fra den anden:
 *   - BOBLER i js/data/hvemErDu.js er keyet på boble-id. Næste boble er et
 *     fast `next` på boblen, ellers afgør customNext() det ud fra svarene.
 *   - "Vis kun de valgte" (myte-bobler 1.3-*, spørgsmålsbobler 2.3-*) kører
 *     som en lille kø: runSequence() / advanceSequence().
 *   - Historikken (js/engine/rumHistorik.js) giver modul- og boblelinjen og
 *     "Tilbage". Hver post gemmer svarene, som de var, da boblen blev vist,
 *     så et hop tilbage ikke tager svar fra en forladt gren med.
 *
 * Det, der er nyt i forhold til Logo:
 *   1. TO VEJE PR. BYGGESTEN. For why, værdier og brandpersonlighed afgør
 *      svaret i 1.5 (`harAllerede`), om hun får eftersyn eller hele vejen:
 *      vejFor("why") → "eftersyn" | "heleVejen".
 *   2. NYSTARTEDE. Er `erfaring` "nystartet", lægger resolveContent() bobles
 *      `nystartet`-felter oven på de almindelige (to udgaver af samme boble).
 *   3. GEMMER UNDERVEJS. Efter hver boble gemmes svar og rute med
 *      saveSidePosition(), så hun kan gå ud, genindlæse eller holde pause og
 *      fortsætte samme sted. Logo gemmer kun ved spor D's pause.
 *   4. HUSKEDE FELTER (`this.husk`). Svarene i `this.svar` rulles tilbage ved
 *      et hop (som i Logo), men det, hun har skrevet, huskes stadig i
 *      `this.husk`, så felterne er udfyldt, når hun går frem igen. Ellers
 *      ville "Tilbage" fra 2.4 til 2.3 slette den tekst, hun lige skrev.
 *   5. HOP MED RETUR. `this.svar.retur` er en lille stak (en liste, hvor
 *      det sidst lagte tages først) af { til, fra }: "når hun er færdig med
 *      boblen `fra`, skal hun tilbage til `til`". Det bruges, når hun retter
 *      én del: "Ret" på en værdi i 3.6 (→ 3.4-x → 3.6), "Beskriv det igen" i
 *      4.5 (→ 4.4-x → 4.5), "Der mangler noget" i 6.4b (→ 2.5/3.6/4.6 → 6.5)
 *      og "Ret" i 7.1 (→ 2.5/3.6/4.6 → 7.1). Det er en stak, fordi hop kan
 *      ligge inden i hinanden: fra 7.1 til 3.6, og derfra "Ret" på én værdi.
 *      Se hopMedRetur() og advance().
 *   6. GENTAGNE BOBLER. 3.4 og 4.4 vises én gang pr. værdi/træk ("3.4-0",
 *      "3.4-1" ...). De kører som en kø, ligesom de valgte spørgsmål i 2.3.
 *      Det, hun skriver, huskes pr. navn (`husk.vaerdiTekster`,
 *      `husk.traekTekster`), så teksten følger værdien, også hvis hun
 *      vælger om og rækkefølgen ændrer sig.
 *
 * Værdier og træk gemmes som lister i `this.svar`:
 *   vaerdier:     [{ navn, betydning, handling, valg, markering }]
 *   personlighed: [{ traek, saadan, ikkeSaadan }]
 * ----------------------------------------------------------------------------
 */

export class HvemErDuEngine {

    svar = {};
    husk = {};
    sequenceQueue = null;
    historik = new RumHistorik();
    fraBranding = false;
    /*---- true, når `erfaring` er besvaret i Brandings åbningsrum. Kun så springes 1.6 over. Er svaret givet her i rummet før, vises 1.6 igen med svaret forvalgt, så hun kan ændre det (Heidi 2026-11-29: rummet spørger selv, indtil åbningsrummet findes) ----*/
    erfaringKendtFoer = false;
    /*---- Hendes ord fra "Sådan lyder din praksis" (kun som forslag i 4.2 og 4.4). Læses frisk ved start, ikke gemt i svarene ----*/
    toneOrd = [];

    async start() {
        setRumNavigation(() => this.historik.navigation(RUM_NAVN, moduler));

        const params = new URLSearchParams(window.location.search);
        this.fraBranding = params.get("fra") === "velkommen-branding";
        this.toneOrd = await hentToneOrd();

        let gemt = null;
        try {
            gemt = await getSidePosition(HVEM_ER_DU_ID);
        } catch {
            gemt = null;
        }

        if (gemt?.position?.bobleId && BOBLER[grundId(gemt.position.bobleId)]) {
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
        const udgangspunkt = await hentBrandingUdgangspunkt();
        const erfaring = udgangspunkt?.erfaring;
        this.svar = erfaring ? { erfaring } : {};
        this.husk = erfaring ? { erfaring } : {};
        this.erfaringKendtFoer = udgangspunkt?.kilde === VELKOMMEN_BRANDING_ID;

        /*---- Velkomstskærmen ER manuskriptets Boble 1.1 (som i Logo), så flowet fortsætter direkte til 1.2 ----*/
        showWelcome({
            heading: velkomst.heading,
            tekst: this.fraBranding ? velkomst.fraBranding : velkomst.standard,
            knapper: [{ id: "start", text: velkomst.startKnap, onClick: () => this.gaaIndIFlow("1.2") }]
        });
    }

    async startForfra() {
        try {
            await clearSidePosition(HVEM_ER_DU_ID);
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
        /*---- Pladser gemt før Modul 5-7 blev bygget huskede kun ét hop i `returTil`. Det laves om til den nye stak ----*/
        if (typeof this.svar.returTil === "string") {
            this.svar.retur = [{ til: this.svar.returTil, fra: this.svar.returTil === "3.6" ? "3.4" : "4.4" }];
            delete this.svar.returTil;
        }
        /*---- Læses frisk, ikke fra den gemte plads, så et svar fra Brandings åbningsrum (eller en ændret regel) altid gælder ----*/
        this.erfaringKendtFoer = (await hentBrandingUdgangspunkt())?.kilde === VELKOMMEN_BRANDING_ID;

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

    /*---- Modulet er tallet foran boble-id'et ("2E.1" og "2.3-skabe" ligger i Modul 2) ----*/
    async showBoble(id) {
        const tilstand = { svar: structuredClone(this.svar), sequenceQueue: structuredClone(this.sequenceQueue), bobleId: id };
        /*---- Hopper hun ind for at rette noget (fra 3.6, 4.5, 6.4b eller 7.1), ligger boblen allerede tidligere i ruten. Historikken ville så se det som et hop tilbage og skære resten af ruten væk. Derfor får besøget sit eget navn i ruten ("3.4-1-ret-3.6"); det rigtige id står i `tilstand.bobleId`. Når hun kommer tilbage, står ruten som før ----*/
        const retur = this.aktivRetur(id);
        const ruteId = retur ? `${id}-ret-${retur.til}` : id;
        this.historik.besoeg(parseInt(id, 10), ruteId, () => {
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

    /*---- Gemmer pladsen efter hver boble, så svarene overlever en genindlæsning eller en pause. Fejler stille (fx ved fravalgt browserlagring) - rummet virker stadig, svarene huskes bare ikke ----*/
    async gemPosition(bobleId) {
        try {
            await saveSidePosition(HVEM_ER_DU_ID, {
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

    /*---- Eftersyn eller hele vejen for én byggesten (why / vaerdier / personlighed), ud fra hvad hun valgte i 1.5 ----*/
    vejFor(byggesten) {
        return (this.svar.harAllerede || []).includes(byggesten) ? "eftersyn" : "heleVejen";
    }

    /*---- Indholdet, som det skal vises lige nu: nystartet-udgaver lagt oven på, og bobler, hvis tekst afhænger af tidligere svar ----*/
    resolveContent(id) {
        const base = BOBLER[grundId(id)];
        const boble = structuredClone(base);
        boble.id = id;
        const nystartet = this.erNystartet();

        if (nystartet && base.nystartet) Object.assign(boble, structuredClone(base.nystartet));

        /*---- Spørgsmål, valg og felter kan hver have deres egen nystartet-tekst ----*/
        if (nystartet) {
            boble.spoergsmaal = boble.spoergsmaal?.map((s) => (s.nystartet ? { ...s, tekst: s.nystartet } : s));
            boble.options = boble.options?.map((o) => (o.nystartet ? { ...o, text: o.nystartet } : o));
            boble.fields = boble.fields?.map((f) => (f.nystartet ? { ...f, ...f.nystartet } : f));
        }

        switch (id) {
            case "2.2":
                if (this.svar.whyFraEftersyn) boble.paragraphs = [...base.paragraphsEftersyn];
                break;

            case "3.3":
                if (this.vejFor("vaerdier") === "eftersyn") boble.paragraphs = [...base.paragraphsEftersyn];
                break;

            /*---- 5.2: "Jeg har ikke fået ret meget endnu" står øverst for nystartede ----*/
            case "5.2":
                if (nystartet) {
                    const foerst = boble.options.find((o) => o.id === base.foersteForNystartet);
                    boble.options = [foerst, ...boble.options.filter((o) => o !== foerst)];
                }
                break;

            /*---- 6.4b: den bløde indledning, når kun ét kort ikke passede, og resten passede ----*/
            case "6.4-passerIkke": {
                const svar = this.afproevningsSvar();
                const ikke = svar.filter((s) => s === "passerIkke").length;
                const bloed = ikke === 1 && svar.every((s) => s === "passer" || s === "passerIkke");
                boble.paragraphs = [`${bloed ? base.indledningEn : base.indledning} ${base.paragraphs[0]}`, ...base.paragraphs.slice(1)];
                break;
            }

            default:
                break;
        }

        if (base.gentages) this.tilpasGentaget(boble, nummerI(id));

        return boble;
    }

    /*---- Værdierne (3.4) eller trækkene (4.4), som de gentagne bobler hører til - altid med `navn`, så skærmene kan behandle dem ens ----*/
    listeFor(gentages) {
        if (gentages === "vaerdier") return (this.svar.vaerdier || []).map((v) => ({ ...v, navn: v.navn }));
        return (this.svar.personlighed || []).map((p) => ({ ...p, navn: p.traek }));
    }

    /*---- Sætter navnet ind i én gentaget boble. Eksemplet står kun i den første, idé-bank-hintet (`kunSidste`) kun i den sidste. Hopper hun ind for at rette én (hop med retur), er hun hverken på første eller sidste plads i en kø ----*/
    tilpasGentaget(boble, nummer) {
        const liste = this.listeFor(boble.gentages);
        const navn = liste[nummer]?.navn ?? "";
        const iKoe = Boolean(this.sequenceQueue);
        const erFoerste = iKoe && nummer === 0;
        const erSidste = iKoe && nummer === liste.length - 1;

        boble.heading = boble.heading.replace(/\{navn\}/g, escapeHtml(navn));
        boble.paragraphs = boble.paragraphs.map((p) => p.replace(/\{navn\}/g, escapeHtml(navn)));
        /*---- Startsætningen vises som placeholder, og skærmen escaper den selv - derfor rå tekst her ----*/
        boble.fields = boble.fields.map((f) => (f.startsaetning ? { ...f, startsaetning: f.startsaetning.replace(/\{navn\}/g, navn) } : f));

        if (boble.eksempel?.kunFoerste && !erFoerste) delete boble.eksempel;
        if (boble.ideBank?.kunSidste && !erSidste) delete boble.ideBank;

        /*---- Den lange tekst om at tage sig tid står kun i den første værdi-boble. I de næste (og når hun hopper ind for at rette én) er det nok med én linje ----*/
        if (boble.tidTilAtTaenke) {
            boble.paragraphs = [erFoerste ? boble.tidTilAtTaenke.foerste : boble.tidTilAtTaenke.naeste, ...boble.paragraphs];
            delete boble.tidTilAtTaenke;
        }

        if (boble.eksempelPrVaerdi) {
            boble.eksempel = this.eksempelTilVaerdi(navn, boble.eksempelPrVaerdi);
            delete boble.eksempelPrVaerdi;
        }

        if (boble.eksempelPrTraek) {
            boble.eksempel = this.eksempelTilTraek(navn, boble.eksempelPrTraek);
            delete boble.eksempelPrTraek;
        }
    }

    /*---- Eksemplet til ét træk (4.4), samme mønster som værdierne: hvert træk fra 4.2 har sit eget; et træk, hun selv har skrevet, får Ahmeds "ligetil" med en linje om, at det er en anden behandlers. Teksten kommer fra datafilen (ikke fra brugeren), så den må indeholde <strong> og <em> ----*/
    eksempelTilTraek(navn, { egetOrd, egetOrdLinje, harValgt, saadan, ikkeSaadan }) {
        const noegle = String(navn).trim().toLowerCase();
        const eget = TRAEK_EKSEMPLER[noegle];
        const traek = eget ? noegle : egetOrd;
        const e = eget || TRAEK_EKSEMPLER[egetOrd];
        return {
            tekst: `${e.hvem}, ${harValgt} <strong>${traek}</strong>. <em>${saadan}</em> "${e.saadan}" <em>${ikkeSaadan}</em> "${e.ikkeSaadan}"`,
            linje: eget ? "" : egetOrdLinje
        };
    }

    /*---- Eksemplet til én værdi (3.4). Ordene fra 3.2 har hvert sit eksempel; et ord, hun selv har skrevet, får Lises "ro" med en linje om, at det er en anden behandlers værdi. Store og små bogstaver er ligegyldige, så "Ro" skrevet i eftersynet også finder Lise ----*/
    eksempelTilVaerdi(navn, { egetOrd, egetOrdLinje }) {
        const eget = VAERDI_EKSEMPLER[String(navn).trim().toLowerCase()];
        if (eget) return { ...eget };
        return { ...VAERDI_EKSEMPLER[egetOrd], linje: egetOrdLinje };
    }

    /*---- Boblens nummer, som det står i manuskriptet, til testtilstanden (?test=1). Gentagne bobler får et bogstav: "3.4-0" → "3.4a" ----*/
    manuskriptIdFor(id) {
        const grund = grundId(id);
        if (BOBLER[grund]?.manuskriptId) return BOBLER[grund].manuskriptId;
        const nummer = nummerI(id);
        if (BOBLER[grund]?.gentages && Number.isInteger(nummer)) return grund + String.fromCharCode(97 + nummer);
        return grund;
    }

    /*---- Det, skærmen skal bruge ud over selve teksten: opsamlinger af tidligere svar, udfyldte felter og små hjælpere. Al tekst fra brugeren sendes som ren tekst - hvemErDuUi.js oversætter den sikkert til HTML ----*/
    gatherContext(boble) {
        const ctx = {
            prefill: this.prefillFor(boble),
            recap: this.recapFor(boble.id),
            nystartet: this.erNystartet()
        };

        /*---- Hvor en idé kommer fra, gemmes med idéen (js/components/ideBank.js). Sættes på alle skærme, fordi idé-bankens link står i rammen ----*/
        ctx.ideBankKilde = `${HVEM_ER_DU_ID} ${boble.id}`;
        ctx.manuskriptId = this.manuskriptIdFor(boble.id);

        if (boble.id === "1.5") {
            ctx.multiRespons = (valgteIds) => {
                const r = boble.responser;
                const byggesten = valgteIds.filter((valg) => valg !== "ingen");
                if (!byggesten.length) return r.ingen;
                return byggesten.length === 3 ? r.alle : r.nogle;
            };
        }

        if (boble.type === "eftersyn") {
            ctx.eftersynRespons = (svar) => this.eftersynRespons(boble, svar);
        }

        /*---- 3.3 og 4.3: de ord, hun vælger imellem. På eftersyns-vejen er det dem, hun selv skrev ind ----*/
        if (boble.id === "3.3") {
            ctx.kort = this.vejFor("vaerdier") === "eftersyn" ? (this.svar.vaerdiNavne || []) : (this.svar.vaerdiKort || []);
        }
        if (boble.id === "4.3") ctx.kort = this.svar.personlighedTraek || [];

        /*---- 3.6, 4.5 og 4.6: hendes værdier eller træk som kort ----*/
        if (boble.type === "samling" || boble.type === "rolleTjek") {
            ctx.kort = this.samlingsKort(boble.samler || "personlighed");
        }
        if (boble.type === "rolleTjek") ctx.faerre = BOBLER["4.2"].faerre;

        /*---- 4.2 og 4.4: hendes ord fra "Sådan lyder din praksis", hvis hun har været der først ----*/
        if (boble.id === "4.2" && this.toneOrd.length) {
            ctx.fraStemme = {
                intro: boble.fraStemme.intro,
                linje: boble.fraStemme.linje.replace("{ord}", this.toneOrd.map((t) => t.ord).join(" · ")),
                forslag: this.toneOrd.map((t) => t.ord.toLowerCase())
            };
        }
        if (grundId(boble.id) === "4.4") {
            const traek = this.listeFor("personlighed")[nummerI(boble.id)]?.navn;
            const tone = this.toneOrd.find((t) => sammeOrd(t.ord, traek));
            if (tone && (tone.saadan || tone.ikkeSaadan)) {
                ctx.fraStemme = [
                    tone.saadan ? `${boble.fraStemme.saadan} ${tone.saadan}` : "",
                    tone.ikkeSaadan ? `${boble.fraStemme.ikkeSaadan} ${tone.ikkeSaadan}` : ""
                ].filter(Boolean);
            }
        }

        /*---- Modul 5-7 ----*/
        if (boble.postIt) ctx.postItLinjer = this.arenaLinjer();
        if (boble.type === "afproevning") ctx.kort = this.afproevningsKort();
        if (boble.id === "6.4-passerIkke") {
            const ikke = this.afproevningsKort().filter((k) => this.husk.afproevningSvar?.[k.id] === "passerIkke");
            ctx.kort = ikke;
            ctx.dele = [...new Set(ikke.map((k) => k.gruppe))].map((gruppe) => ({ id: gruppe, navn: BOBLER["6.3"].grupper[gruppe] }));
        }
        if (boble.type === "oversigt" || boble.type === "status") ctx.dele = this.identitetsDele();
        if (boble.type === "brandguide") {
            ctx.dele = this.identitetsDele();
            ctx.dato = this.svar.brandguideGemt || null;
            ctx.arenaTillaeg = this.svar.arenaIBrandguide === "ja" ? this.arenaLinjer() : null;
            ctx.gemBrandguide = () => this.gemBrandguide();
        }
        if (boble.type === "biografi") ctx.harIkkeForbindes = (this.svar.ikkeForbindes || []).length > 0;

        return ctx;
    }

    /*---- Kortene i 3.6, 4.5 og 4.6. Hvert kort: navn, de linjer, hun har skrevet, og hvor "Ret" fører hen ----*/
    samlingsKort(samler) {
        if (samler === "vaerdier") {
            return (this.svar.vaerdier || []).map((v, i) => ({
                navn: v.navn,
                linjer: [v.betydning, v.handling, v.valg].filter(Boolean).map((tekst) => ({ tekst })),
                retId: `3.4-${i}`
            }));
        }
        const [saadan, ikkeSaadan] = BOBLER["4.4"].fields;
        return (this.svar.personlighed || []).map((p, i) => ({
            navn: p.traek,
            linjer: [
                p.saadan ? { label: saadan.label, tekst: p.saadan } : null,
                p.ikkeSaadan ? { label: ikkeSaadan.label, tekst: p.ikkeSaadan } : null
            ].filter(Boolean),
            retId: `4.4-${i}`
        }));
    }

    /*---- Svaret efter et eftersyn. 2E.2 har to udfald, 3E.2 og 4E.2 tre ----*/
    eftersynRespons(boble, svar) {
        const r = boble.responser;
        const alleJa = boble.spoergsmaal.every((s) => svar[s.id] === true);

        if (boble.id === "3E.2") {
            if (!alleJa) return r.nogleNej;
            return (this.svar.vaerdier || []).length > 5 ? r.alleJaMange : r.alleJa;
        }
        if (boble.id === "4E.2") {
            if (alleJa) return r.alleJa;
            return svar.passer === false ? r.passerIkke : r.fyldUd;
        }
        return alleJa ? r.alleJa : r.nogleNej;
    }

    /*---- Det, hun tidligere har skrevet eller valgt i boblen. Kommer fra `this.husk`, så det også er der efter et hop tilbage ----*/
    prefillFor(boble) {
        /*---- 3.4 og 4.4: teksten huskes pr. navn. Ellers det, der allerede står i svaret (fx efter "Gem bare navnene") ----*/
        if (boble.gentages) {
            const emne = this.listeFor(boble.gentages)[nummerI(boble.id)] || {};
            const husket = this.huskedeTekster(boble.gentages)[emne.navn] || emne;
            const felter = {};
            boble.fields.forEach((f) => { felter[f.id] = husket[f.id] ?? ""; });
            return { felter };
        }

        /*---- Status-valget i 3.6 og 4.6 (fx "Det er et første bud" forvalgt efter "Det er godt nok for nu") ----*/
        if (boble.type === "samling") return { markering: this.husk[boble.markering.answerKey] ?? this.svar[boble.markering.answerKey] ?? null };

        /*---- Modul 5-7 ----*/
        if (boble.type === "oevelse") return { svar: this.husk.feedbackOevelse || {} };
        if (boble.type === "beslutning") return { valgt: this.husk.beslutning?.type ?? null, tekst: this.husk.beslutning?.tekst ?? "" };
        if (boble.type === "afproevning") return { svar: this.husk.afproevningSvar || {} };
        if (boble.type === "status") {
            return { markeringer: { why: this.svar.whyMarkering, vaerdier: this.svar.vaerdiMarkering, personlighed: this.svar.personlighedMarkering } };
        }
        if (boble.type === "biografi") return this.biografiPrefill(boble);

        const key = boble.answerKey;
        if (!key) return {};
        const gemt = this.husk[key];

        if (boble.type === "skriv") {
            const felter = {};
            if (boble.flet) {
                boble.fields.forEach((f) => { felter[f.id] = gemt?.[f.id] ?? ""; });
            } else if (boble.liste) {
                boble.fields.forEach((f, i) => { felter[f.id] = gemt?.[i] ?? ""; });
            } else {
                felter[boble.fields[0].id] = gemt ?? "";
            }
            /*---- Status kan også være sat af motoren (fx afklaret efter tre ja i 2E.2), så svaret bruges, hvis intet er husket - ellers ville "Videre" være grå, når hun kommer tilbage til 2.5 for at rette ----*/
            const markering = boble.markering ? (this.husk[boble.markering.answerKey] ?? this.svar[boble.markering.answerKey] ?? null) : null;
            return { felter, markering };
        }

        if (boble.type === "multiChoice" || boble.type === "ordKort" || boble.type === "udvalg") return { valgte: Array.isArray(gemt) ? gemt : [] };
        if (boble.type === "choice") return { valgt: gemt ?? null };
        if (boble.type === "eftersyn") return { svar: gemt || {} };
        return {};
    }

    recapFor(id) {
        const s = this.svar;
        const why = s.why ? [{ label: RECAP.why, value: s.why }] : [];

        switch (id) {
            case "2E.2":
            case "2.6":
                return why;

            case "2.2":
                return s.whyFraEftersyn ? why : [];

            /*---- Kommer hun fra eftersynet, står hendes oprindelige why og svarene på de tre spørgsmål øverst ----*/
            case "2.4": {
                const recap = [];
                if (s.whyFraEftersyn) {
                    recap.push(...why);
                    BOBLER["2E.2"].spoergsmaal.forEach((sp) => {
                        const tekst = this.erNystartet() && sp.nystartet ? sp.nystartet : sp.tekst;
                        if (s.whyEftersyn?.[sp.id] !== undefined) recap.push({ label: tekst, value: s.whyEftersyn[sp.id] ? RECAP.ja : RECAP.nej });
                    });
                }
                const spoergsmaal = this.resolveContent("2.2").options;
                (s.whySpoergsmaal || []).forEach((valgId) => {
                    const tekst = s.whySvar?.[valgId]?.trim();
                    const label = spoergsmaal.find((o) => o.id === valgId)?.text;
                    if (tekst && label) recap.push({ label, value: tekst });
                });
                return recap;
            }

            case "2.5":
                return s.drivkraefter?.length ? [{ label: RECAP.drivkraefter, values: s.drivkraefter }] : [];

            case "3E.2":
                return s.vaerdier?.length ? [{ label: RECAP.vaerdier, values: s.vaerdier.map((v) => v.navn) }] : [];

            case "4E.2":
                return s.personlighed?.length ? [{ label: RECAP.traek, values: s.personlighed.map((p) => p.traek) }] : [];

            /*---- 5.5: hendes hvorfor og værdier i en lille boks ----*/
            case "5.5":
                return [...why, ...(s.vaerdier?.length ? [{ label: RECAP.vaerdier, values: s.vaerdier.map((v) => v.navn) }] : [])];

            /*---- 6.3: beslutningen øverst. Er det en kommentar eller kritik, står arena-notatet med ----*/
            case "6.3": {
                const recap = s.beslutning?.tekst ? [{ label: RECAP.beslutning, value: s.beslutning.tekst }] : [];
                if (s.beslutning?.type === "kritik") recap.push(...this.arenaLinjer().filter((l) => l.tekst).map((l) => ({ label: l.label, value: l.tekst })));
                return recap;
            }

            /*---- 7.3: arena-notatet ----*/
            case "7.3":
                return this.arenaLinjer().filter((l) => l.tekst).map((l) => ({ label: l.label, value: l.tekst }));

            default:
                return [];
        }
    }

    /*---- Svar-håndtering + flow ----*/

    /*---- Lægger svaret ind i `this.svar` (det, der gemmes) og `this.husk` (det, felterne udfyldes med) ----*/
    gemSvar(boble, rawAnswer) {
        if (boble.gentages) {
            this.gemGentaget(boble, rawAnswer);
            return;
        }

        /*---- 3.6 og 4.6 gemmer kun status-valget. Det huskes også, når hun trykker "Ret" og kommer tilbage ----*/
        if (boble.type === "samling") {
            if (rawAnswer.markering) {
                this.svar[boble.markering.answerKey] = rawAnswer.markering;
                this.husk[boble.markering.answerKey] = rawAnswer.markering;
            }
            return;
        }

        /*---- 6.3: svarene huskes pr. kort-id ("why", "vaerdi-0", "traek-1"); i `afproevning` gemmes de med navn, så de kan læses uden at kende kortenes rækkefølge ----*/
        if (boble.type === "afproevning") {
            this.husk.afproevningSvar = { ...rawAnswer.svar };
            const kort = this.afproevningsKort();
            const med = (gruppe) => kort.filter((k) => k.gruppe === gruppe).map((k) => ({ navn: k.navn, svar: rawAnswer.svar[k.id] }));
            this.svar.afproevning = { why: rawAnswer.svar.why, vaerdier: med("vaerdier"), traek: med("traek") };
            return;
        }

        /*---- 7.2 gemmer status for de tre dele ----*/
        if (boble.type === "status") {
            const keys = { why: "whyMarkering", vaerdier: "vaerdiMarkering", personlighed: "personlighedMarkering" };
            Object.entries(rawAnswer.markeringer).forEach(([del, markering]) => this.saetMarkering(keys[del], markering));
            return;
        }

        const key = boble.answerKey;
        if (!key) return;
        let vaerdi;

        switch (boble.type) {
            case "multiChoice":
            case "ordKort":
            case "udvalg":
                vaerdi = rawAnswer.valgte;
                break;
            case "choice":
                vaerdi = rawAnswer.optionId;
                break;
            case "eftersyn":
                vaerdi = rawAnswer.svar;
                break;
            /*---- 5.5: "Spring over" gemmer intet i svaret, men det, hun nåede at skrive, huskes ----*/
            case "oevelse":
                this.husk[key] = rawAnswer.svar;
                this.svar[key] = rawAnswer.sprungetOver ? null : rawAnswer.svar;
                return;
            case "beslutning":
                vaerdi = { type: rawAnswer.optionId, tekst: rawAnswer.tekst };
                break;
            case "biografi":
                vaerdi = { ...rawAnswer.felter, medIBiografi: rawAnswer.medIBiografi };
                break;
            case "skriv": {
                const felter = rawAnswer.felter;
                if (boble.flet) vaerdi = { ...(this.svar[key] || {}), ...felter };
                else if (boble.liste) vaerdi = boble.fields.map((f) => felter[f.id]?.trim()).filter(Boolean);
                else vaerdi = felter[boble.fields[0].id]?.trim() ?? "";

                if (boble.markering && rawAnswer.markering) {
                    this.svar[boble.markering.answerKey] = rawAnswer.markering;
                    this.husk[boble.markering.answerKey] = rawAnswer.markering;
                }
                /*---- I `husk` gemmes felterne, som de stod (også tomme pladser), så en liste kommer tilbage i de samme felter ----*/
                this.husk[key] = boble.liste ? boble.fields.map((f) => felter[f.id] ?? "") : (boble.flet ? { ...(this.husk[key] || {}), ...felter } : vaerdi);
                /*---- "Spring over" (3.5): intet gemmes i svaret, men det, hun nåede at skrive, huskes i felterne ----*/
                if (rawAnswer.sprungetOver) vaerdi = boble.liste ? [] : "";
                this.svar[key] = vaerdi;
                return;
            }
            default:
                vaerdi = rawAnswer;
        }

        this.svar[key] = vaerdi;
        this.husk[key] = vaerdi;
    }

    huskedeTekster(gentages) {
        return (gentages === "vaerdier" ? this.husk.vaerdiTekster : this.husk.traekTekster) || {};
    }

    /*---- Én værdi (3.4) eller ét træk (4.4). Teksten huskes pr. navn i `husk`, og værdien/trækket i listen i `svar` får sine felter. "Jeg springer denne over for nu" gemmer værdien som hypotese uden udfyldning ----*/
    gemGentaget(boble, rawAnswer) {
        const nummer = nummerI(boble.id);
        const erVaerdier = boble.gentages === "vaerdier";
        const listeKey = erVaerdier ? "vaerdier" : "personlighed";
        const liste = [...(this.svar[listeKey] || [])];
        const emne = liste[nummer];
        if (!emne) return;

        const navn = erVaerdier ? emne.navn : emne.traek;
        const tekster = {};
        boble.fields.forEach((f) => { tekster[f.id] = rawAnswer.felter?.[f.id] ?? ""; });

        const huskKey = erVaerdier ? "vaerdiTekster" : "traekTekster";
        this.husk[huskKey] = { ...(this.husk[huskKey] || {}), [navn]: tekster };

        const nyt = erVaerdier ? { navn } : { traek: navn };
        boble.fields.forEach((f) => { nyt[f.id] = rawAnswer.sprungetOver ? "" : tekster[f.id]; });
        if (erVaerdier && rawAnswer.sprungetOver) nyt.markering = "hypotese";

        liste[nummer] = nyt;
        this.svar[listeKey] = liste;
    }

    /*---- Navnene fra 3E.1, 3.2 eller 3.3 bliver til listen af værdier. Har hun skrevet noget om en værdi før, kommer det frem igen i 3.4 (via `husk`) ----*/
    saetVaerdier(navne) {
        this.svar.vaerdier = (navne || []).map((navn) => ({ navn }));
    }

    saetTraek(navne) {
        this.svar.personlighed = (navne || []).map((traek) => ({ traek }));
    }

    saetFaerre(hvad, faerre) {
        this.svar.faerreEndAnbefalet = { ...(this.svar.faerreEndAnbefalet || {}), [hvad]: faerre };
    }

    applySideEffects(boble, rawAnswer) {
        switch (boble.id) {
            /*---- Svaret gemmes også fælles for Branding, så de andre rum ikke spørger igen ----*/
            case "1.6":
                gemErfaring(rawAnswer.optionId, HVEM_ER_DU_ID);
                break;

            case "2E.2":
                if (rawAnswer.valg === "videre") this.svar.whyMarkering = "afklaret";
                if (rawAnswer.valg === "godtNok") this.svar.whyMarkering = "hypotese";
                /*---- "Arbejd med det" sender til 2.2 i eftersyns-udgaven. Svarene fra 2E.2 vises igen i 2.4 ----*/
                this.svar.whyFraEftersyn = rawAnswer.valg === "arbejd";
                break;

            /*---- Modul 3 ----*/
            case "3E.1":
                this.saetVaerdier(this.svar.vaerdiNavne);
                delete this.svar.vaerdiPrioriteret;
                break;

            case "3E.2":
                if (rawAnswer.valg === "godtNok") this.saetMarkering("vaerdiMarkering", "hypotese");
                /*---- Hun beholder flere end fem. Ikke som hypotese - hun vælger selv status i 3.6 ----*/
                if (rawAnswer.valg === "beholdAlle") this.svar.vaerdiPrioriteret = false;
                break;

            case "3.2":
                this.saetFaerre("vaerdier", rawAnswer.valgte.length < 3);
                if (rawAnswer.valgte.length <= 5) this.saetVaerdier(rawAnswer.valgte);
                break;

            case "3.3":
                this.saetVaerdier(rawAnswer.valgte);
                this.svar.vaerdiPrioriteret = true;
                break;

            /*---- "Ret" på en værdi: hun kommer tilbage til 3.6 bagefter ----*/
            case "3.6":
                if (rawAnswer.ret) this.hopMedRetur("3.6", "3.4");
                break;

            /*---- Modul 4 ----*/
            case "4E.1":
                this.saetTraek(this.svar.traekNavne);
                break;

            case "4E.2":
                if (rawAnswer.valg === "godtNok") this.saetMarkering("personlighedMarkering", "hypotese");
                /*---- Til de fem måder (4.2) med hendes egne træk valgt på forhånd ----*/
                if (rawAnswer.valg === "andre") this.husk.personlighedTraek = [...(this.svar.traekNavne || [])];
                break;

            case "4.2":
                this.saetFaerre("traek", rawAnswer.valgte.length < 3);
                if (rawAnswer.valgte.length <= 4) this.saetTraek(rawAnswer.valgte);
                break;

            case "4.3":
                this.saetTraek(rawAnswer.valgte);
                break;

            case "4.5":
                if (rawAnswer.valg === "beskriv") this.hopMedRetur("4.5", "4.4");
                if (rawAnswer.valg === "fjern") {
                    const tilbage = (this.svar.personlighed || []).filter((_, i) => i !== rawAnswer.nummer);
                    this.svar.personlighed = tilbage;
                    if (rawAnswer.derefter === "fortsaet") this.saetFaerre("traek", true);
                    /*---- Kigger hun efter flere, står de træk, hun har tilbage, valgt i 4.2 ----*/
                    if (rawAnswer.derefter === "kigMere") this.husk.personlighedTraek = tilbage.map((p) => p.traek);
                }
                break;

            /*---- Modul 5 ----*/
            case "5.4":
                this.fyldArenaNotat();
                break;

            /*---- Modul 6: "Der mangler noget" sender til den del, kortet hører til, og tilbage til 6.5 ----*/
            case "6.4-passerIkke":
                if (rawAnswer.valg === "mangler") this.hopMedRetur("6.5", DEL_BOBLE[rawAnswer.del]);
                break;

            /*---- Modul 7 ----*/
            case "7.1":
                if (rawAnswer.ret) this.hopMedRetur("7.1", DEL_BOBLE[rawAnswer.ret]);
                break;

            /*---- Biografiens byggesten gemmes i brandguiden med det samme (js/storage/brandingBrandguide.js) ----*/
            case "7.5":
                gemBrandguideDel("biografi.hvemErDu", { ...this.svar.biografi, dato: new Date().toISOString() });
                break;

            default:
                break;
        }
    }

    /*---- Status sat af motoren (fx "Det er godt nok for nu" → hypotese). Gemmes også i `husk`, så den står forvalgt i 3.6/4.6 ----*/
    saetMarkering(key, markering) {
        this.svar[key] = markering;
        this.husk[key] = markering;
    }

    /*---- Køen med én boble pr. værdi (3.4) eller pr. træk (4.4) ----*/
    vaerdiKoe() {
        const ids = (this.svar.vaerdier || []).map((_, i) => `3.4-${i}`);
        return ids.length ? { sekvens: ids, efter: "3.5" } : "3.5";
    }

    traekKoe() {
        const ids = (this.svar.personlighed || []).map((_, i) => `4.4-${i}`);
        return ids.length ? { sekvens: ids, efter: "4.5" } : "4.2";
    }

    /*---- Hvor flowet går hen, når det afhænger af svarene. Returnerer et boble-id - eller { sekvens, efter }, når en række bobler skal vises efter hinanden (fx én 3.4 pr. værdi) ----*/
    customNext(boble, rawAnswer) {
        switch (boble.id) {
            case "1.5":
                if (!this.erfaringKendtFoer) return "1.6";
                return this.vejFor("why") === "eftersyn" ? "2E.1" : "2.1";

            case "1.6":
                return this.vejFor("why") === "eftersyn" ? "2E.1" : "2.1";

            case "2E.2":
                return rawAnswer.valg === "arbejd" ? "2.2" : "2.6";

            case "2.6":
                return this.vejFor("vaerdier") === "eftersyn" ? "3E.1" : "3.1";

            /*---- Modul 3 ----*/
            case "3E.2":
                if (rawAnswer.valg === "skrivInd") return this.vaerdiKoe();
                if (rawAnswer.valg === "prioriter") return "3.3";
                if (rawAnswer.valg === "fyldUd") return (this.svar.vaerdier || []).length > 5 ? "3.3" : this.vaerdiKoe();
                return "3.5"; /* gemNavne, beholdAlle, godtNok */

            case "3.2":
                return rawAnswer.valgte.length > 5 ? "3.3" : this.vaerdiKoe();

            case "3.3":
                return this.vaerdiKoe();

            case "3.6":
                if (rawAnswer.ret) return rawAnswer.ret;
                return this.vejFor("personlighed") === "eftersyn" ? "4E.1" : "4.1";

            /*---- Modul 4 ----*/
            case "4E.2":
                if (rawAnswer.valg === "skrivInd" || rawAnswer.valg === "fyldUd") return this.traekKoe();
                if (rawAnswer.valg === "andre") return "4.2";
                return "4.6"; /* gemTraek, godtNok */

            case "4.2":
                return rawAnswer.valgte.length > 4 ? "4.3" : this.traekKoe();

            case "4.3":
                return this.traekKoe();

            /*---- Modul 5-7 ----*/
            case "5.2":
                return `5.3-${rawAnswer.optionId}`;

            case "6.3":
                return `6.4-${this.afproevningsUdfald()}`;

            case "6.4-passerIkke":
                return rawAnswer.valg === "mangler" ? DEL_BOBLE[rawAnswer.del] : "6.5";

            case "6.4-vedIkke":
                return rawAnswer.valg === "anden" ? "6.2" : "6.5";

            case "7.1":
                return rawAnswer.ret ? DEL_BOBLE[rawAnswer.ret] : "7.2";

            case "4.5":
                if (rawAnswer.valg === "ja") return "4.6";
                if (rawAnswer.valg === "beskriv") return `4.4-${rawAnswer.nummer}`;
                /*---- "Fjern det": tilbage til tjekket med de træk, der er tilbage - eller til 4.2, hvis hun vil kigge efter flere (eller der ikke er flere tilbage) ----*/
                if (rawAnswer.derefter === "kigMere" || !(this.svar.personlighed || []).length) return "4.2";
                return "4.5";

            default:
                return null;
        }
    }

    async advance(boble, rawAnswer) {
        this.gemSvar(boble, rawAnswer);
        this.applySideEffects(boble, rawAnswer);

        if (boble.id === "1.2") {
            this.runSequence(rawAnswer.valgte.filter((id) => id !== "ingen").map((id) => `1.3-${id}`), "1.4");
            return;
        }

        if (boble.id === "2.2") {
            this.runSequence(rawAnswer.valgte.map((id) => `2.3-${id}`), "2.4");
            return;
        }

        if (boble.id === "7.6") {
            await this.saveAndFinish();
            return;
        }

        if (this.sequenceQueue) {
            this.advanceSequence();
            return;
        }

        /*---- Hop med retur: er hun sendt hertil for at rette én del, går hun tilbage dertil i stedet for videre i rækken (se hopMedRetur()) ----*/
        const retur = this.aktivRetur(boble.id);
        if (retur) {
            this.svar.retur = this.svar.retur.slice(0, -1);
            this.showBoble(retur.til);
            return;
        }

        const naeste = boble.next || this.customNext(boble, rawAnswer);
        if (naeste?.sekvens) {
            this.runSequence(naeste.sekvens, naeste.efter);
            return;
        }
        this.showBoble(naeste);
    }

    /*---- Lægger et hop på stakken: når hun er færdig med boblen `fra` (fx "3.4" = enhver værdi-boble), sendes hun tilbage til `til` ----*/
    hopMedRetur(til, fra) {
        this.svar.retur = [...(this.svar.retur || []), { til, fra }];
    }

    /*---- Det øverste hop på stakken, hvis det hører til netop denne boble - ellers null ----*/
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

        const after = this.sequenceQueue.afterId;
        this.sequenceQueue = null;
        this.showBoble(after);
    }

    /*---- Modul 5-7: hjælpere ----*/

    /*---- 5.6: arena-notatet udfyldes ud fra 5.4. Det fyldes kun igen, hvis hun har ændret 5.4 siden sidst - ellers bevares det, hun selv har rettet i notatet ----*/
    fyldArenaNotat() {
        const lyt = this.svar.lytTil || {};
        const kilde = JSON.stringify(lyt);
        if (this.husk.arenaKilde === kilde) return;

        const notat = {
            lytterTil: [lyt.udvikle, lyt.klientOplevelse].filter(Boolean).join(", "),
            ikkeStyre: lyt.ikkeBetydning || "",
            spoergerMig: BOBLER["5.6"].standardSpoergsmaal
        };
        this.husk.arenaKilde = kilde;
        this.husk.arenaNotat = { ...notat };
        this.svar.arenaNotat = { ...notat };
    }

    /*---- Arena-notatet som linjer med overskrifterne fra 5.6 - til post-it'en, opsamlinger og brandguiden ----*/
    arenaLinjer() {
        const notat = this.svar.arenaNotat || {};
        return BOBLER["5.6"].fields.map((f) => ({ label: f.label, tekst: notat[f.id] || "" }));
    }

    /*---- Kortene i 6.3: hendes hvorfor, hver værdi og hvert træk. `gruppe` afgør, hvilken del et kort hører til ----*/
    afproevningsKort() {
        const kort = [];
        if (this.svar.why) kort.push({ id: "why", gruppe: "why", navn: this.svar.why });
        (this.svar.vaerdier || []).forEach((v, i) => kort.push({ id: `vaerdi-${i}`, gruppe: "vaerdier", navn: v.navn }));
        (this.svar.personlighed || []).forEach((p, i) => kort.push({ id: `traek-${i}`, gruppe: "traek", navn: p.traek }));
        return kort;
    }

    afproevningsSvar() {
        return this.afproevningsKort().map((k) => this.husk.afproevningSvar?.[k.id]).filter(Boolean);
    }

    /*---- Hvilken 6.4 hun får (Heidi 2026-12-01): mindst ét "passer ikke" → b. Ellers flere "ved ikke" end "passer" → c. Ellers a (også ved lige mange) ----*/
    afproevningsUdfald() {
        const svar = this.afproevningsSvar();
        if (svar.includes("passerIkke")) return "passerIkke";
        const antal = (hvad) => svar.filter((s) => s === hvad).length;
        return antal("vedIkke") > antal("passer") ? "vedIkke" : "meste";
    }

    /*---- Holdt delen i afprøvningen? Alle dens kort fik "Passer" (Heidi 2026-12-01) ----*/
    holdtIAfproevning(del) {
        const a = this.svar.afproevning;
        if (!a) return false;
        if (del === "why") return a.why === "passer";
        const liste = del === "vaerdier" ? a.vaerdier : a.traek;
        return Boolean(liste?.length) && liste.every((k) => k.svar === "passer");
    }

    /*---- De tre dele (hvorfor, værdier, brandpersonlighed) til 7.1, 7.2 og 7.4. Hver del: navn, status, linjer ({ label, tekst, egenStatus }), om den holdt i afprøvningen, og rolige noter ----*/
    identitetsDele() {
        const s = this.svar;
        const r = BOBLER["7.2"];
        const d = BOBLER["7.4"].del;
        const status = (m) => (m ? SMAA_TEKSTER.status[m] : "");
        const manglerVaerdi = (s.vaerdier || []).some((v) => !v.betydning && !v.handling && !v.valg);
        const manglerTraek = (s.personlighed || []).some((p) => !p.saadan && !p.ikkeSaadan);
        const faerreVaerdier = s.faerreEndAnbefalet?.vaerdier || s.vaerdiPrioriteret === false;

        return [
            {
                id: "why", navn: d.why, markering: s.whyMarkering, status: status(s.whyMarkering),
                linjer: [
                    { tekst: s.why || "" },
                    ...((s.drivkraefter || []).length ? [{ label: d.drivkraefter, tekst: s.drivkraefter.join(" · ") }] : [])
                ],
                holdt: this.holdtIAfproevning("why"),
                noter: []
            },
            {
                id: "vaerdier", navn: d.vaerdier, markering: s.vaerdiMarkering, status: status(s.vaerdiMarkering),
                linjer: (s.vaerdier || []).map((v) => {
                    const uddybning = [v.betydning, v.handling, v.valg].filter(Boolean).join("\n");
                    return {
                        label: v.navn,
                        tekst: uddybning || d.manglerVaerdi,
                        mangler: !uddybning,
                        /*---- En enkelt værdi kan være et første bud (fx sprunget over), uden at hele afsnittet er det ----*/
                        egenStatus: v.markering === "hypotese" && s.vaerdiMarkering !== "hypotese" ? status("hypotese") : ""
                    };
                }),
                holdt: this.holdtIAfproevning("vaerdier"),
                noter: [
                    faerreVaerdier ? r.faerre.replace("{antal}", (s.vaerdier || []).length) : "",
                    manglerVaerdi ? r.manglerVaerdier : ""
                ].filter(Boolean)
            },
            {
                id: "personlighed", navn: d.personlighed, markering: s.personlighedMarkering, status: status(s.personlighedMarkering),
                linjer: (s.personlighed || []).map((p) => {
                    const uddybning = [p.saadan && `${d.saadan}: ${p.saadan}`, p.ikkeSaadan && `${d.ikkeSaadan}: ${p.ikkeSaadan}`].filter(Boolean).join("\n");
                    return { label: p.traek, tekst: uddybning || d.manglerTraek, mangler: !uddybning };
                }),
                holdt: this.holdtIAfproevning("traek"),
                noter: [
                    s.faerreEndAnbefalet?.traek ? r.faerre.replace("{antal}", (s.personlighed || []).length) : "",
                    manglerTraek ? r.manglerTraek : ""
                ].filter(Boolean)
            }
        ];
    }

    /*---- Brandguidens del 01 · Identitet, som den gemmes. Manglende uddybninger gemmes som tomme felter - brandguide-siden skal vise dem som "kan skrives ind senere" ----*/
    del01(dato) {
        const s = this.svar;
        return {
            why: s.why || "",
            drivkraefter: s.drivkraefter || [],
            vaerdier: (s.vaerdier || []).map((v) => ({ navn: v.navn, betydning: v.betydning || "", handling: v.handling || "", valg: v.valg || "", markering: v.markering || s.vaerdiMarkering || null })),
            personlighed: (s.personlighed || []).map((p) => ({ traek: p.traek, saadan: p.saadan || "", ikkeSaadan: p.ikkeSaadan || "" })),
            markeringer: { why: s.whyMarkering || null, vaerdier: s.vaerdiMarkering || null, personlighed: s.personlighedMarkering || null },
            faerreEndAnbefalet: s.faerreEndAnbefalet || {},
            vaerdiPrioriteret: s.vaerdiPrioriteret ?? null,
            dato
        };
    }

    /*---- 7.4 "Gem i min brandguide": del 01 og arena-tillægget (kun hvis hun valgte det i 7.3 - ellers fjernes et gammelt tillæg). Returnerer { ok, dato } ----*/
    async gemBrandguide() {
        const dato = new Date().toISOString();
        const okDel = await gemBrandguideDel("del01", this.del01(dato));
        const tillaeg = this.svar.arenaIBrandguide === "ja" ? { ...(this.svar.arenaNotat || {}), dato } : null;
        const okTillaeg = await gemBrandguideDel("arenaTillaeg", tillaeg);
        if (okDel) {
            this.svar.brandguideGemt = dato;
            await this.gemPosition("7.4");
        }
        return { ok: okDel && okTillaeg, dato };
    }

    /*---- 7.5: felterne og "Med i biografien". Første gang foreslås "Hvorfor jeg begyndte" (fra "Hvad fik dig i gang?") og "Hvad jeg står for" (hvorfor + værdier) ----*/
    biografiPrefill(boble) {
        const gemt = this.husk.biografi;
        if (gemt) {
            const { medIBiografi, ...felter } = gemt;
            return { felter, med: medIBiografi || {} };
        }

        const navne = (this.svar.vaerdier || []).map((v) => v.navn);
        const liste = navne.length > 1 ? `${navne.slice(0, -1).join(", ")} og ${navne.at(-1)}` : (navne[0] || "");
        const staarFor = [this.svar.why, liste ? boble.staarForVaerdier.replace("{liste}", liste) : ""].filter(Boolean).join("\n\n");

        const felter = { begyndte: this.svar.whySvar?.startede || "", staarFor, erfaringer: "", klienterSkalVide: "" };
        const med = {};
        boble.fields.forEach((f) => { med[f.id] = f.med; });
        return { felter, med };
    }

    /*---- 7.6 "Tilbage til Branding": gemmer rummets endelige resultat (det giver "✓ Gennemført" på vælg rum-siden), rydder den gemte plads (som Logo) og sender til Brandings vælg rum-side.
     *
     * HVAD ANDRE RUM KAN LÆSE FRA HVEM ER DU (fx "Sådan lyder din praksis"):
     *   const resultat = (await getSideOutput("hvem-er-du"))?.data;
     *   resultat.personlighed  - [{ traek, saadan, ikkeSaadan }] (brandpersonligheden)
     *   resultat.arenaNotat    - { lytterTil, ikkeStyre, spoergerMig } (kun til hende selv)
     *   + why, drivkraefter, vaerdier, markeringer, ikkeForbindes m.fl.
     * Resultatet findes først, når rummet er gennemført. RESERVE: har hun holdt
     * pause efter Modul 4 og er ikke færdig, kan et andet rum læse den gemte
     * plads i stedet: (await getSidePosition("hvem-er-du"))?.svar.personlighed
     * og ?.svar.arenaNotat. Det gøres i det andet rum, ikke her.
     * Brandguidens del 01 ligger desuden i js/storage/brandingBrandguide.js. ----*/
    async saveAndFinish() {
        const s = this.svar;
        const resultat = {
            erfaring: s.erfaring ?? null,
            why: s.why || "",
            drivkraefter: s.drivkraefter || [],
            vaerdier: s.vaerdier || [],
            personlighed: s.personlighed || [],
            markeringer: { why: s.whyMarkering || null, vaerdier: s.vaerdiMarkering || null, personlighed: s.personlighedMarkering || null },
            ikkeForbindes: s.ikkeForbindes || [],
            kritikForhold: s.kritikForhold ?? null,
            lytTil: s.lytTil || {},
            arenaNotat: s.arenaNotat || {},
            arenaIBrandguide: s.arenaIBrandguide ?? null,
            beslutning: s.beslutning ?? null,
            afproevning: s.afproevning ?? null,
            hjalpDet: s.hjalpDet ?? null,
            biografi: s.biografi ?? null,
            rumFaerdigt: new Date().toISOString()
        };
        const dokumentation = [
            s.why ? `Hvorfor: ${s.why}` : "",
            (s.vaerdier || []).length ? `Værdier: ${s.vaerdier.map((v) => v.navn).join(", ")}` : "",
            (s.personlighed || []).length ? `Brandpersonlighed: ${s.personlighed.map((p) => p.traek).join(", ")}` : ""
        ].filter(Boolean).join("\n");

        try {
            await saveSideOutput(HVEM_ER_DU_ID, resultat, dokumentation);
            await clearSidePosition(HVEM_ER_DU_ID);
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

export { HVEM_ER_DU_ID };
