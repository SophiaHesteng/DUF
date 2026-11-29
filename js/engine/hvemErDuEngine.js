import { RENDERERS, showWelcome, showExitConfirmation, setRumNavigation } from "./hvemErDuUi.js";
import { velkomst, udgang, moduler, BOBLER, RECAP, RUM_NAVN } from "../data/hvemErDu.js";
import { getSidePosition, saveSidePosition, clearSidePosition, isStorageOptedOut } from "../storage/storage.js";
import { hentBrandingUdgangspunkt, gemErfaring, ERFARING, VELKOMMEN_BRANDING_ID } from "../storage/brandingUdgangspunkt.js";
import { BRANDING_HUB } from "./brandingExit.js";
import { RumHistorik } from "./rumHistorik.js";

const HVEM_ER_DU_ID = "hvem-er-du";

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
 *   5. HOP MED RETUR (bruges fra Modul 3). `this.svar.returTil` husker, hvor
 *      hun skal vende tilbage til, når hun retter én del (fx en værdi fra
 *      oversigten). Se advance().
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

    async start() {
        setRumNavigation(() => this.historik.navigation(RUM_NAVN, moduler));

        const params = new URLSearchParams(window.location.search);
        this.fraBranding = params.get("fra") === "velkommen-branding";

        let gemt = null;
        try {
            gemt = await getSidePosition(HVEM_ER_DU_ID);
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
        /*---- Læses frisk, ikke fra den gemte plads, så et svar fra Brandings åbningsrum (eller en ændret regel) altid gælder ----*/
        this.erfaringKendtFoer = (await hentBrandingUdgangspunkt())?.kilde === VELKOMMEN_BRANDING_ID;

        const rute = (position.rute || []).slice();
        if (rute.at(-1)?.boble === position.bobleId) rute.pop();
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
        this.showBoble(trin.boble);
    }

    /*---- Modulet er tallet foran boble-id'et ("2E.1" og "2.3-skabe" ligger i Modul 2) ----*/
    async showBoble(id) {
        /*---- MIDLERTIDIG (fase 1-2 af kort 109): Modul 3-7 er ikke bygget endnu. Fjernes, når hele rummet er bygget ----*/
        if (!BOBLER[id]) {
            this.visIkkeBygget();
            return;
        }

        const tilstand = { svar: structuredClone(this.svar), sequenceQueue: structuredClone(this.sequenceQueue) };
        this.historik.besoeg(parseInt(id, 10), id, () => {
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

    /*---- MIDLERTIDIG (fase 1-2): en rolig slutskærm, hvor den byggede del af rummet slutter ----*/
    visIkkeBygget() {
        RENDERERS.text(
            { id: "ikke-bygget", heading: "Her slutter den del, der er bygget indtil nu", paragraphs: ["Resten af rummet kommer snart. Dine svar er gemt."], nextButtonText: "Tilbage til Branding" },
            {},
            () => { window.location.href = BRANDING_HUB; },
            () => this.exitRoom()
        );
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
        const base = BOBLER[id];
        const boble = structuredClone(base);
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

            default:
                break;
        }

        return boble;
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

        return ctx;
    }

    /*---- Svaret efter et eftersyn. Modul 2 (why) har to udfald; Modul 3 og 4 får deres egne regler her, når de bygges ----*/
    eftersynRespons(boble, svar) {
        const alleJa = boble.spoergsmaal.every((s) => svar[s.id] === true);
        return alleJa ? boble.responser.alleJa : boble.responser.nogleNej;
    }

    /*---- Det, hun tidligere har skrevet eller valgt i boblen. Kommer fra `this.husk`, så det også er der efter et hop tilbage ----*/
    prefillFor(boble) {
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
            return { felter, markering: boble.markering ? this.husk[boble.markering.answerKey] : null };
        }

        if (boble.type === "multiChoice") return { valgte: Array.isArray(gemt) ? gemt : [] };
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

            default:
                return [];
        }
    }

    /*---- Svar-håndtering + flow ----*/

    /*---- Lægger svaret ind i `this.svar` (det, der gemmes) og `this.husk` (det, felterne udfyldes med) ----*/
    gemSvar(boble, rawAnswer) {
        const key = boble.answerKey;
        if (!key) return;
        let vaerdi;

        switch (boble.type) {
            case "multiChoice":
                vaerdi = rawAnswer.valgte;
                break;
            case "choice":
                vaerdi = rawAnswer.optionId;
                break;
            case "eftersyn":
                vaerdi = rawAnswer.svar;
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
                this.svar[key] = vaerdi;
                return;
            }
            default:
                vaerdi = rawAnswer;
        }

        this.svar[key] = vaerdi;
        this.husk[key] = vaerdi;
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

            default:
                break;
        }
    }

    /*---- Hvor flowet går hen, når det afhænger af svarene. Indgangen til Modul 3 og 4 følger samme mønster som Modul 2 ----*/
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

        if (this.sequenceQueue) {
            this.advanceSequence();
            return;
        }

        /*---- Hop med retur: er hun sendt hertil for at rette én del, går hun tilbage dertil i stedet for videre i rækken. Hvilke bobler der sender hende tilbage, afgør erReturPunkt() ----*/
        if (this.svar.returTil && this.erReturPunkt(boble.id)) {
            const tilbage = this.svar.returTil;
            delete this.svar.returTil;
            this.showBoble(tilbage);
            return;
        }

        const nextId = boble.next || this.customNext(boble, rawAnswer);
        this.showBoble(nextId);
    }

    /*---- Udfyldes fra Modul 3, hvor de første hop med retur kommer ----*/
    erReturPunkt() {
        return false;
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

export { HVEM_ER_DU_ID };
