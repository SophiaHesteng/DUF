import { activateFocusTrap } from "./accessibility.js";
import { maalskiveHtml } from "../components/maalskive.js";
import { treCirklerHtml, opdaterMidte } from "../components/treCirkler.js";
import { renderTjekliste } from "../components/tjekliste.js";
import { aabnPostIt } from "../components/postIt.js";
import { hentIdeer } from "../storage/ideBank.js";
import { SMAA_TEKSTER, KORT_MAKS } from "../data/maalgruppe.js";
/*---- Fælles med Hvem er du og Sådan lyder: rammen, de fælles skærme (tekst, valg, eftersyn, tekstfelter) og små hjælpere. De ligger i hvemErDuUi.js, så Branding-rummene ikke har den samme kode flere gange. Ret i dem dér, og tjek alle tre rum ----*/
import {
    showExitConfirmation,
    setRumNavigation,
    setRumNavn,
    escapeHtml,
    brugerTekstHtml,
    formatDato,
    nextButtonHtml,
    showMultiChoiceBoble,
    startsaetningTilFelt,
    headerHtml,
    footerHtml,
    renderScreen,
    kortHtml,
    laasKnap,
    forklaringHtml,
    showTextBoble,
    showChoiceBoble,
    showEftersynBoble,
    showSkrivBoble
} from "./hvemErDuUi.js";

/*----------------------------------------------------------------------------
 * Skærmene i "Hvem kan du bedst hjælpe?" (Branding, BRA-MAALGRUPPE-001).
 *
 * Én funktion pr. boble-type (RENDERERS nederst), samme opbygning som
 * js/engine/saadanLyderUi.js. Hver funktion får boblen (tekst fra
 * js/data/maalgruppe.js, tilpasset af motoren), `ctx` (tidligere svar,
 * udfyldte felter, data fra andre rum) og `onNext`, som den kalder med svaret.
 *
 * De fælles typer (text, choice, eftersyn, skriv) er Hvem er du's egne
 * skærme. Her står kun det, der er nyt i dette rum, plus to små "indpakninger"
 * af de fælles skærme (målskiven over teksten i 1.5 og værdi-boksen i 2.3).
 *
 * Brugerens egen tekst går altid gennem escapeHtml(), så fx et "<" i et svar
 * ikke bliver læst som kode. Tekster fra datafilen må gerne indeholde <em>,
 * <strong> og <span class="maal-fiktiv"> og sættes ind, som de er.
 * ----------------------------------------------------------------------------
 */

const app = document.querySelector("#app");

/*---- Velkomstskærmen (Boble 1.1) og "Velkommen tilbage", før rammen. Som Sådan lyder's, med pause-linjen nederst ----*/
function showWelcome({ heading, tekst, linje, knapper }) {
    app.innerHTML = `
        <section class="section welcome-card">
            <h1 class="section-heading">${heading}</h1>
            <div class="section-body">
                <p>${tekst}</p>
                ${linje ? `<p class="hvem-hjaelpelinje">${linje}</p>` : ""}
            </div>
            <div class="section-cta section-cta--column">
                ${knapper.map((k) => `<button type="button" class="btn btn--regular ${k.sekundaer ? "btn--outline-green" : "btn--solid-green"}" data-velkomst-knap="${k.id}">${k.text}</button>`).join("")}
            </div>
        </section>`;

    activateFocusTrap(app);
    knapper.forEach((k) => {
        document.querySelector(`[data-velkomst-knap="${k.id}"]`).addEventListener("click", k.onClick);
    });
}

/*---- En "Videre"-knap, der kan være grå (aria-disabled, så skærmlæsere stadig kan nå den og høre hvorfor - samme greb som i Hvem er du) ----*/
function videreKnapHtml(tekst, forklaringId, forklaring) {
    return `<button id="next-button" type="button" class="btn btn--regular btn--solid-omraade">${tekst}</button>${forklaringHtml(forklaringId, forklaring)}`;
}

function erLaast(knap) {
    return knap.getAttribute("aria-disabled") === "true";
}

/*---- Den lille linje øverst (1.4, når hun kom via "kan ikke se pointen") ----*/
function foerLinjeHtml(boble) {
    return boble.foerLinje ? `<p class="hvem-hjaelpelinje maal-foer-linje">${boble.foerLinje}</p>` : "";
}

/*---- type: "text" - den fælles læseskærm, med målskiven over teksten, når boblen har `maalskive` (1.5, 4.3). I 4.3 giver motoren hendes formulering og mærkaterne (ctx.maalskive) ----*/
function showMaalTextBoble(boble, ctx, onNext, onExit) {
    const skive = boble.maalskive
        ? maalskiveHtml({ ...boble.maalskive, ...(ctx.maalskive || {}), beskrivelse: SMAA_TEKSTER.maalskiveBeskrivelse })
        : "";
    showTextBoble(boble, { ...ctx, foerTekst: foerLinjeHtml(boble) + skive }, onNext, onExit);
}

/*---- type: "skriv" - de fælles tekstfelter, med den lille linje øverst, når boblen har `foerLinje` (3.1 efter "skriv det om"). I 2.3 står hendes værdier fra Hvem er du i en lille boks, når de findes (ctx.vaerdier fra motoren). Værdierne er hendes egne ord, så de escapes ----*/
function showMaalSkrivBoble(boble, ctx, onNext, onExit) {
    const vist = { ...boble };
    if (boble.vaerdiBoks && ctx.vaerdier?.length) {
        vist.boks = { paragraphs: [boble.vaerdiBoks.replace("{vaerdier}", escapeHtml(ctx.vaerdier.join(", ")))] };
    }
    showSkrivBoble(vist, { ...ctx, foerTekst: foerLinjeHtml(boble) }, onNext, onExit);
}

/*---- type: "bange" - 1.7. Ét felt og knappen "Der er ingen". Svaret under skifter med det, hun gør: skriver hun noget, takker vi; trykker hun "Der er ingen", tømmes feltet. "Videre" er grå, til hun har gjort det ene eller det andet.
 * Svaret: { tekst, ingen } ----*/
function showBangeBoble(boble, ctx, onNext, onExit) {
    let ingen = Boolean(ctx.prefill?.ingen);

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <label class="section-subheading hvem-felt-label" for="bange-felt">${boble.feltLabel}</label>
        <textarea id="bange-felt" class="text-input" rows="3" aria-describedby="bange-hjaelp">${escapeHtml(ctx.prefill?.tekst || "")}</textarea>
        <p class="hvem-hjaelpelinje" id="bange-hjaelp">${boble.hjaelpelinje}</p>
        <p><button type="button" class="btn btn--slim btn--outline-green" data-ingen aria-pressed="${ingen}">${boble.ingenKnap}</button></p>
        <div id="bange-respons" role="status"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "bange-forklaring", SMAA_TEKSTER.bangeKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const felt = document.querySelector("#bange-felt");
    const ingenKnap = document.querySelector("[data-ingen]");
    const respons = document.querySelector("#bange-respons");

    const opdater = () => {
        const harTekst = Boolean(felt.value.trim());
        ingenKnap.setAttribute("aria-pressed", String(ingen && !harTekst));
        const tekst = harTekst ? boble.responser.skrevet : (ingen ? boble.responser.ingen : "");
        respons.innerHTML = tekst ? `<div class="panel"><p>${tekst}</p></div>` : "";
        laasKnap(next, !harTekst && !ingen, "bange-forklaring");
    };

    felt.addEventListener("input", () => {
        if (felt.value.trim()) ingen = false;
        opdater();
    });
    ingenKnap.addEventListener("click", () => {
        felt.value = "";
        ingen = true;
        opdater();
    });
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        const tekst = felt.value.trim();
        onNext({ tekst, ingen: !tekst && ingen });
    });
}

/*---- Et kort, hun selv har skrevet. Knappen sletter det (skærmlæsere hører "Slet: <tekst>") ----*/
function egetKortHtml(tekst) {
    return `
        <li class="maal-kort">
            <span class="maal-kort-tekst">${escapeHtml(tekst)}</span>
            <button type="button" class="maal-kort-slet" data-slet-kort="${escapeHtml(tekst)}" aria-label="${escapeHtml(`${SMAA_TEKSTER.slet}: ${tekst}`)}"><span aria-hidden="true">×</span></button>
        </li>`;
}

/*---- type: "kortFelter" - 2.2 og 3.3 (senere også V.1). Korte felter som små kort, der kan slettes igen, højst `max`. Hvert felt er højst KORT_MAKS tegn: rummet gemmer kun det, der går igen hos flere - ikke historier om én person (DUF's juridiske retningslinjer, afsnit 4; se toppen af js/data/maalgruppe.js).
 * `ingenMoenster` (2.2): et lille link under felterne; for nystartede viser det også et felt til hendes ønske (`oenskeFelt`).
 * `springOver` (3.3): en knap ved siden af "Videre", der går videre uden kort ({ sprungetOver: true }); det, hun skrev, huskes.
 * `responsKort` står under kortene, når der er mindst ét; `responsTillaeg` (nystartet) tilføjes under.
 * `forklaring`: nøglen i SMAA_TEKSTER til skærmlæser-forklaringen, når "Videre" er grå.
 * Svaret: { kort: [tekst], ingenMoenster, oenske, sprungetOver } ----*/
function showKortFelterBoble(boble, ctx, onNext, onExit) {
    const kort = [...(ctx.prefill?.kort || [])];
    let ingenMoenster = Boolean(ctx.prefill?.ingenMoenster);
    const max = boble.max || 5;
    const im = boble.ingenMoenster;

    const oenskeHtml = im?.oenskeFelt
        ? `<div id="oenske-blok" hidden>
                <label class="section-subheading hvem-felt-label" for="oenske-felt">${im.oenskeFelt}</label>
                <input type="text" id="oenske-felt" class="text-input" maxlength="${KORT_MAKS}" value="${escapeHtml(ctx.prefill?.oenske || "")}">
           </div>`
        : "";

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <ul class="maal-kortliste" data-kortliste>${kort.map(egetKortHtml).join("")}</ul>
        <div class="maal-nyt-kort" data-nyt-kort>
            <label class="section-subheading hvem-felt-label" for="nyt-kort">${boble.feltLabel}</label>
            <div class="idebank-raekke">
                <input type="text" id="nyt-kort" class="text-input" maxlength="${KORT_MAKS}" aria-describedby="kort-hjaelp kort-hjaelp-under">
                <button type="button" class="btn btn--slim btn--outline-green" data-tilfoej>${SMAA_TEKSTER.tilfoej}</button>
            </div>
        </div>
        <p class="hvem-hjaelpelinje" data-max-naaet hidden>${SMAA_TEKSTER.maxNaaet}</p>
        ${boble.hjaelpelinje ? `<p class="hvem-hjaelpelinje" id="kort-hjaelp">${boble.hjaelpelinje}</p>` : ""}
        ${boble.hjaelpelinjeUnder ? `<p class="hvem-hjaelpelinje" id="kort-hjaelp-under">${boble.hjaelpelinjeUnder}</p>` : ""}
        ${im ? `<p><button type="button" class="hvem-spring-over" data-ingen-moenster aria-pressed="${ingenMoenster}">${im.link}</button></p>` : ""}
        ${oenskeHtml}
        <div id="kort-respons" role="status"></div>
        ${footerHtml(boble)}
    `;
    const springKnap = boble.springOver
        ? `<button type="button" class="btn btn--regular btn--outline-green" data-spring-over>${boble.springOver.tekst}</button>`
        : "";
    const forklaring = SMAA_TEKSTER[boble.forklaring] || SMAA_TEKSTER.kortFelterKraever;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: springKnap + videreKnapHtml(boble.nextButtonText, "kort-forklaring", forklaring) }, onExit);

    const next = document.querySelector("#next-button");
    const liste = document.querySelector("[data-kortliste]");
    const felt = document.querySelector("#nyt-kort");
    const nytKort = document.querySelector("[data-nyt-kort]");
    const maxNaaet = document.querySelector("[data-max-naaet]");
    const linkKnap = document.querySelector("[data-ingen-moenster]");
    const oenskeBlok = document.querySelector("#oenske-blok");
    const respons = document.querySelector("#kort-respons");

    const opdater = () => {
        const fuld = kort.length >= max;
        nytKort.hidden = fuld;
        maxNaaet.hidden = !fuld;
        if (linkKnap) linkKnap.setAttribute("aria-pressed", String(ingenMoenster));
        if (oenskeBlok) oenskeBlok.hidden = !ingenMoenster;
        const tekster = ingenMoenster ? [im?.respons] : (kort.length ? [boble.responsKort, boble.responsTillaeg] : []);
        const vist = tekster.filter(Boolean);
        respons.innerHTML = vist.length ? `<div class="panel">${vist.map((p) => `<p>${p}</p>`).join("")}</div>` : "";
        /*---- Tekst i feltet, hun ikke har trykket "Tilføj" ved, tæller også (den kommer med, når hun trykker "Videre") ----*/
        laasKnap(next, !kort.length && !ingenMoenster && !felt.value.trim(), "kort-forklaring");
    };

    const bindSlet = (knap) => knap.addEventListener("click", () => {
        const i = kort.indexOf(knap.dataset.sletKort);
        if (i !== -1) kort.splice(i, 1);
        knap.closest("li").remove();
        opdater();
        /*---- Fokus flyttes til feltet, så tastatur-brugere ikke mister deres plads, når kortet forsvinder ----*/
        felt.focus();
    });
    liste.querySelectorAll("[data-slet-kort]").forEach(bindSlet);

    const tilfoej = () => {
        const nyt = felt.value.trim().slice(0, KORT_MAKS);
        if (!nyt || kort.length >= max) return;
        if (!kort.some((k) => k.toLowerCase() === nyt.toLowerCase())) {
            kort.push(nyt);
            /*---- Har hun skrevet noget, der går igen, er "intet mønster" ikke længere hendes svar ----*/
            ingenMoenster = false;
            liste.insertAdjacentHTML("beforeend", egetKortHtml(nyt));
            bindSlet(liste.lastElementChild.querySelector("[data-slet-kort]"));
        }
        felt.value = "";
        opdater();
        if (!nytKort.hidden) felt.focus();
    };
    document.querySelector("[data-tilfoej]").addEventListener("click", tilfoej);
    felt.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            tilfoej();
        }
    });

    /*---- Linket slår "intet mønster" til og fra. De kort, hun allerede har skrevet, bliver stående ----*/
    linkKnap?.addEventListener("click", () => {
        ingenMoenster = !ingenMoenster;
        opdater();
        if (ingenMoenster && oenskeBlok) document.querySelector("#oenske-felt").focus();
    });
    felt.addEventListener("input", opdater);
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        /*---- Det, hun har skrevet i feltet uden at trykke "Tilføj", kommer også med ----*/
        const rest = felt.value.trim().slice(0, KORT_MAKS);
        if (rest && kort.length < max && !kort.some((k) => k.toLowerCase() === rest.toLowerCase())) kort.push(rest);
        const oenske = ingenMoenster ? (document.querySelector("#oenske-felt")?.value.trim() || "") : "";
        onNext({ kort: [...kort], ingenMoenster, oenske });
    });
    document.querySelector("[data-spring-over]")?.addEventListener("click", () => {
        const rest = felt.value.trim().slice(0, KORT_MAKS);
        onNext({ kort: rest && !kort.includes(rest) ? [...kort, rest] : [...kort], ingenMoenster: false, oenske: "", sprungetOver: true });
    });
}

/*---- type: "overlap" - 2.4. Hendes tre svar som tre cirkler (js/components/treCirkler.js, pladsholder), feltet "Det, der går igen" og ét valg. Vælger hun "De peger i hver sin retning", skifter feltets overskrift (også i cirklernes midte). Cirklerne vises kun, hvis hun har svaret på mindst ét af de tre spørgsmål (eftersynet, der arbejder videre, springer dem over).
 * ctx.treSvar = { lyst, forstaar, styrker } fra motoren.
 * Svaret: { optionId, overlap } ----*/
function showOverlapBoble(boble, ctx, onNext, onExit) {
    let valgt = boble.options.find((o) => o.id === ctx.prefill?.valgt) || null;
    const overlapFoer = ctx.prefill?.overlap || "";
    const t = ctx.treSvar || {};
    const harSvar = Boolean(t.lyst || t.forstaar || t.styrker);
    const labelFor = (v) => (v?.id === "hverSinRetning" ? boble.feltLabelHverSin : boble.feltLabel);

    const cirkler = harSvar
        ? treCirklerHtml({
            beskrivelse: SMAA_TEKSTER.cirklerBeskrivelse,
            cirkler: [
                { titel: SMAA_TEKSTER.cirkelLyst, tekst: t.lyst },
                { titel: SMAA_TEKSTER.cirkelForstaar, tekst: t.forstaar },
                { titel: SMAA_TEKSTER.cirkelStyrker, tekst: t.styrker }
            ],
            midte: { titel: labelFor(valgt), tekst: overlapFoer }
        })
        : "";

    const bodyHtml = `
        ${headerHtml(boble, { ...ctx, foerTekst: cirkler })}
        <label class="section-subheading hvem-felt-label" for="overlap-felt" data-overlap-label>${labelFor(valgt)}</label>
        <textarea id="overlap-felt" class="text-input" rows="2">${escapeHtml(overlapFoer)}</textarea>
        <div class="choice-list">${boble.options.map((o) => kortHtml(o, o === valgt)).join("")}</div>
        <div id="overlap-respons" role="status"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "overlap-forklaring", SMAA_TEKSTER.overlapKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const felt = document.querySelector("#overlap-felt");
    const label = document.querySelector("[data-overlap-label]");
    const figur = document.querySelector(".tre-cirkler");
    const knapper = [...document.querySelectorAll("[data-option-id]")];
    const respons = document.querySelector("#overlap-respons");

    const visValg = (knap) => {
        valgt = boble.options.find((o) => o.id === knap.dataset.optionId);
        knapper.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
        knap.after(respons);
        respons.innerHTML = `<div class="panel">${valgt.response.map((p) => `<p>${p}</p>`).join("")}</div>`;
        label.textContent = labelFor(valgt);
        opdaterMidte(figur, { titel: labelFor(valgt) });
        laasKnap(next, false);
    };

    knapper.forEach((knap) => knap.addEventListener("click", () => visValg(knap)));
    felt.addEventListener("input", () => opdaterMidte(figur, { tekst: felt.value.trim() }));
    laasKnap(next, !valgt, "overlap-forklaring");
    if (valgt) visValg(knapper.find((k) => k.dataset.optionId === valgt.id));

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        onNext({ optionId: valgt.id, overlap: felt.value.trim() });
    });
}

/*---- type: "tjek" - 4.2. To spørgsmål med "Ja" / "Ikke helt". Når begge er besvaret, giver motoren (ctx.tjekRespons) svaret og knapperne (fx "Justér" / "Jeg noterer det"). Retter hun et svar, skifter svaret med. Samme greb som eftersynet, men med andre knap-tekster.
 * Svaret: { svar: { <id>: true | false }, handling: "juster" | "noter" | "videre" } ----*/
function showTjekBoble(boble, ctx, onNext, onExit) {
    const svar = { ...(ctx.prefill?.svar || {}) };

    const spoergsmaalHtml = boble.spoergsmaal.map((s) => `
        <fieldset class="eftersyn-spoergsmaal">
            <legend>${s.tekst}</legend>
            <div class="eftersyn-knapper">
                <button type="button" class="keyword-chip ord-chip" data-sp="${s.id}" data-vaerdi="ja" aria-pressed="${svar[s.id] === true}">${boble.jaTekst}</button>
                <button type="button" class="keyword-chip ord-chip" data-sp="${s.id}" data-vaerdi="nej" aria-pressed="${svar[s.id] === false}">${boble.ikkeHeltTekst}</button>
            </div>
        </fieldset>`).join("");

    const bodyHtml = `${headerHtml(boble, ctx)}${spoergsmaalHtml}<div id="tjek-respons"></div>${footerHtml(boble)}`;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: "" }, onExit);

    const slot = document.querySelector("#tjek-respons");
    const visRespons = () => {
        if (!boble.spoergsmaal.every((s) => typeof svar[s.id] === "boolean")) {
            slot.innerHTML = "";
            return;
        }
        const r = ctx.tjekRespons(svar);
        slot.innerHTML = `
            <div class="panel" role="status">${r.tekster.map((p) => `<p>${p}</p>`).join("")}</div>
            <div class="section-cta section-cta--column">
                ${r.knapper.map((k, i) => `<button type="button" class="btn btn--regular ${i === 0 ? "btn--solid-omraade" : "btn--outline-green"}" data-tjek-handling="${k.id}">${k.text}</button>`).join("")}
            </div>`;
        slot.querySelectorAll("[data-tjek-handling]").forEach((knap) => {
            knap.addEventListener("click", () => onNext({ svar: { ...svar }, handling: knap.dataset.tjekHandling }));
        });
    };

    document.querySelectorAll("[data-sp]").forEach((knap) => {
        knap.addEventListener("click", () => {
            svar[knap.dataset.sp] = knap.dataset.vaerdi === "ja";
            document.querySelectorAll(`[data-sp="${knap.dataset.sp}"]`).forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
            visRespons();
        });
    });
    visRespons();
}

/*---- type: "skrivTilDem" - 4.4. Lises sætning som eksempel (med mærkatet "Fiktivt eksempel"), ét felt med startsætningen "Kender du det, når …". "Sådan vil jeg sige det" folder svaret ud under feltet (på samme skærm, så det stadig er én boble i historikken), flytter fokus derhen og skifter knappen til nextButtonText. Kommer hun tilbage med tekst i feltet, står svaret allerede fremme. Samme greb som 1.6 i Sådan lyder.
 * Svaret: { tekst } ----*/
function showSkrivTilDemBoble(boble, ctx, onNext, onExit) {
    const foer = ctx.prefill?.tekst || "";
    let vist = Boolean(foer.trim());
    const start = startsaetningTilFelt(boble.startsaetning);

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="maal-lise">
            <span class="maal-fiktiv">${boble.eksempelLise.maerkat}</span>
            <p>${boble.eksempelLise.tekst}</p>
        </div>
        <label class="section-subheading hvem-felt-label" for="saetning-felt">${boble.feltLabel}</label>
        <textarea id="saetning-felt" class="text-input" rows="2" placeholder="${escapeHtml(boble.startsaetning)}" aria-describedby="saetning-hjaelp">${escapeHtml(foer)}</textarea>
        <p class="hvem-hjaelpelinje" id="saetning-hjaelp">${boble.hjaelpelinje}</p>
        <div class="maal-fold" id="saetning-respons" tabindex="-1"${vist ? "" : " hidden"}>
            <div class="section-body">${boble.respons.map((p) => `<p>${p}</p>`).join("")}</div>
        </div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(vist ? boble.nextButtonText : boble.visKnap, "saetning-forklaring", SMAA_TEKSTER.skrivTilDemKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const felt = document.querySelector("#saetning-felt");
    /*---- En startsætning, hun ikke har skrevet videre på, tæller som tom ----*/
    const tekst = () => (felt.value.trim() === start.trim() ? "" : felt.value.trim());
    const opdater = () => laasKnap(next, !tekst(), "saetning-forklaring");

    felt.addEventListener("focus", () => {
        if (felt.value.trim()) return;
        felt.value = start;
        felt.setSelectionRange(felt.value.length, felt.value.length);
    });
    felt.addEventListener("input", opdater);
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        if (!vist) {
            vist = true;
            const blok = document.querySelector("#saetning-respons");
            blok.hidden = false;
            blok.focus();
            next.textContent = boble.nextButtonText;
            return;
        }
        onNext({ tekst: tekst() });
    });
}

/*---- Modul 5-6 og V.1 ----*/

/*---- Kopierer en tekst til udklipsholderen. Returnerer true, hvis det lykkedes (samme som i Sådan lyder) ----*/
async function kopier(tekst) {
    try {
        await navigator.clipboard.writeText(tekst);
        return true;
    } catch {
        return false;
    }
}

/*---- type: "lytteNotat" - 5.2. Hun vælger 2-3 spørgsmål (højst `maxValg`, "Mit eget" tæller med) og kan printe dem som post-it (js/components/postIt.js), kopiere dem eller gemme dem i rummet. Kun SPØRGSMÅLENE gemmes - aldrig svar fra samtaler. Den rolige boks under valgene siger, hvad notatet er til.
 * ctx.gemNotat(raw) gemmer uden at gå videre ("Gem i rummet").
 * Svaret: { valgte: [spørgsmål], eget } ----*/
function showLytteNotatBoble(boble, ctx, onNext, onExit) {
    const foer = ctx.prefill || {};
    const valgte = new Set(foer.valgte || []);
    const p = boble.privatBoks;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="choice-list" role="group" aria-label="${escapeHtml(boble.heading)}">
            ${boble.spoergsmaalValg.map((s, i) => kortHtml({ id: String(i), text: s }, valgte.has(s))).join("")}
        </div>
        <p class="hvem-hjaelpelinje" id="notat-max" role="status"></p>
        <label class="section-subheading hvem-felt-label" for="notat-eget">${boble.egetLabel}</label>
        <input type="text" id="notat-eget" class="text-input" maxlength="${KORT_MAKS}" value="${escapeHtml(foer.eget || "")}">
        <div class="panel maal-privat">
            <p><strong>${p.overskrift}</strong></p>
            <ul>${p.punkter.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
        <div class="maal-notat-knapper">
            <button type="button" class="btn btn--slim btn--outline-green" data-notat="print">${boble.postIt.knap}</button>
            <button type="button" class="btn btn--slim btn--outline-green" data-notat="kopier">${boble.kopierKnap}</button>
            <button type="button" class="btn btn--slim btn--outline-green" data-notat="gem">${boble.gemKnap}</button>
        </div>
        <div id="notat-status" role="status"></div>
        ${footerHtml({ ...boble, postIt: null })}
    `;
    renderScreen({ ...boble, postIt: null }, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "notat-forklaring", SMAA_TEKSTER.lytteNotatKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const eget = document.querySelector("#notat-eget");
    const kort = [...document.querySelectorAll("[data-option-id]")];
    const maxLinje = document.querySelector("#notat-max");
    const status = document.querySelector("#notat-status");

    const svar = () => ({
        valgte: kort.filter((k) => k.getAttribute("aria-pressed") === "true").map((k) => boble.spoergsmaalValg[Number(k.dataset.optionId)]),
        eget: eget.value.trim()
    });
    const alle = () => {
        const s = svar();
        return s.eget ? [...s.valgte, s.eget] : s.valgte;
    };
    const opdater = () => laasKnap(next, !alle().length, "notat-forklaring");

    kort.forEach((k) => k.addEventListener("click", () => {
        const valgt = k.getAttribute("aria-pressed") === "true";
        if (!valgt && alle().length >= boble.maxValg) {
            maxLinje.textContent = boble.maxBesked;
            return;
        }
        maxLinje.textContent = "";
        k.setAttribute("aria-pressed", String(!valgt));
        opdater();
    }));
    eget.addEventListener("input", opdater);
    opdater();

    const visEfterPrint = (linje) => {
        status.innerHTML = `<div class="panel">${linje ? `<p>${linje}</p>` : ""}<p>${boble.efterPrint}</p></div>`;
    };
    document.querySelector('[data-notat="print"]').addEventListener("click", (e) => {
        aabnPostIt({ overskrift: boble.postIt.overskrift, linjer: alle().map((tekst) => ({ label: "", tekst })) }, e.currentTarget);
        visEfterPrint("");
    });
    document.querySelector('[data-notat="kopier"]').addEventListener("click", async () => {
        const ok = await kopier([boble.postIt.overskrift, ...alle().map((s) => `- ${s}`)].join("\n"));
        visEfterPrint(ok ? boble.kopieret : boble.ikkeKopieret);
    });
    document.querySelector('[data-notat="gem"]').addEventListener("click", async () => {
        await ctx.gemNotat(svar());
        status.innerHTML = `<div class="panel"><p>${boble.gemt}</p></div>`;
    });

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        onNext(svar());
    });
}

/*---- type: "afstemning" - 5.3. Valgfrit: ét spørgsmål og op til `antalSvar` svarmuligheder. Svaret under kommer frem, når hun har skrevet et spørgsmål. "Videre" virker altid.
 * Svaret: { spoergsmaal, svarmuligheder: [tekst] } ----*/
function showAfstemningBoble(boble, ctx, onNext, onExit) {
    const foer = ctx.prefill || {};
    const svarFoer = foer.svarmuligheder || [];
    const efterBoks = boble.afterBoks
        ? `<div class="section-body"><p>${boble.afterBoks.intro}</p><ul>${boble.afterBoks.punkter.map((x) => `<li>${x}</li>`).join("")}</ul></div>`
        : "";

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        ${efterBoks}
        <div class="hvem-felter">
            <label class="section-subheading hvem-felt-label" for="afst-spoergsmaal">${boble.feltLabel}</label>
            <input type="text" id="afst-spoergsmaal" class="text-input" aria-describedby="afst-hjaelp" value="${escapeHtml(foer.spoergsmaal || "")}">
            <p class="hvem-hjaelpelinje" id="afst-hjaelp">${boble.hjaelpelinje}</p>
            ${Array.from({ length: boble.antalSvar }, (_, i) => `
                <label class="hvem-skjult" for="afst-svar-${i}">${boble.svarLabel} ${i + 1}</label>
                <input type="text" id="afst-svar-${i}" class="text-input maal-svarmulighed" placeholder="${escapeHtml(`${boble.svarLabel} ${i + 1}`)}" value="${escapeHtml(svarFoer[i] || "")}">`).join("")}
        </div>
        <div id="afst-respons" role="status"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    const felt = document.querySelector("#afst-spoergsmaal");
    const respons = document.querySelector("#afst-respons");
    const opdater = () => {
        respons.innerHTML = felt.value.trim() ? `<div class="panel"><p>${boble.respons}</p></div>` : "";
    };
    felt.addEventListener("input", opdater);
    opdater();

    document.querySelector("#next-button").addEventListener("click", () => onNext({
        spoergsmaal: felt.value.trim(),
        svarmuligheder: [...document.querySelectorAll(".maal-svarmulighed")].map((f) => f.value.trim()).filter(Boolean)
    }));
}

/*---- type: "spoergeskema" - 5.4. Gode råd, tjeklisten "Før du sender det ud" (js/components/tjekliste.js, uden mail-knap - ren selvvurdering) og op til `antalSpoergsmaal` korte spørgsmål. Kun hendes spørgsmål gemmes - aldrig svar. Alt er valgfrit.
 * Svaret: { spoergsmaal: [tekst], tjekliste: [punkt-id] } ----*/
function showSpoergeskemaBoble(boble, ctx, onNext, onExit) {
    const foer = ctx.prefill?.spoergsmaal || [];
    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div id="tjekliste-container" class="lyder-tjekliste"></div>
        <div class="hvem-felter">
            <p class="section-subheading hvem-felt-label" id="skema-label">${boble.feltLabel}</p>
            <p class="hvem-hjaelpelinje" id="skema-hjaelp">${boble.hjaelpelinje}</p>
            ${Array.from({ length: boble.antalSpoergsmaal }, (_, i) => `
                <input type="text" class="text-input maal-skema-felt" aria-labelledby="skema-label" aria-describedby="skema-hjaelp" value="${escapeHtml(foer[i] || "")}">`).join("")}
        </div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    const liste = renderTjekliste(document.querySelector("#tjekliste-container"), {
        gemNoegle: "maalgruppe-spoergeskema",
        punkter: boble.tjeklistePunkter,
        titel: boble.tjeklisteTitel,
        mailKnap: false
    });

    document.querySelector("#next-button").addEventListener("click", () => onNext({
        spoergsmaal: [...document.querySelectorAll(".maal-skema-felt")].map((f) => f.value.trim()).filter(Boolean),
        tjekliste: liste.afkrydsede()
    }));
}

/*---- Forhåndsvisning af del 03 · Målgruppe. Bruges i 6.1. Tomme dele står som "Kan skrives ind senere" (ikke som en fejl). Al tekst er hendes egen og escapes.
 * del = { formulering, mennesker: [{ label, tekst }], hoert: [ord], foreloebige: [ord], saetning, vendeTilbage: [tekst] } ----*/
function del03Html(boble, del, dato) {
    const d = boble.del;
    const tom = `<span class="hvem-daempet">${boble.tom}</span>`;
    /*---- "Skriv det ind nu": et lille link ved en tom del (del.skrivInd giver boblen) ----*/
    const skrivInd = (bobleId) => (bobleId ? `<p><button type="button" class="hvem-spring-over" data-skriv-ind="${bobleId}">${boble.skrivInd}</button></p>` : "");
    const tekst = (t) => (t ? brugerTekstHtml(t) : tom);
    const ord = (liste) => (liste.length ? `<div class="keyword-list">${liste.map((o) => `<span class="keyword-chip maal-ord">${escapeHtml(o)}</span>`).join("")}</div>` : `<p>${tom}</p>`);
    return `
        <section class="hvem-brandguide" aria-label="${d.titel}">
            <h3 class="section-subheading hvem-brandguide-titel">${d.titel}</h3>
            <article class="hvem-samlingskort"><h3 class="section-subheading">${d.formulering}</h3><p>${tekst(del.formulering)}</p></article>
            <article class="hvem-samlingskort">
                <h3 class="section-subheading">${d.mennesker}</h3>
                ${del.mennesker.map((m) => `<p><strong>${m.label}:</strong> ${tekst(m.tekst)}</p>`).join("")}
                ${skrivInd(del.skrivInd?.mennesker)}
            </article>
            <article class="hvem-samlingskort"><h3 class="section-subheading">${d.hoert}</h3>${ord(del.hoert)}${skrivInd(del.skrivInd?.ord)}</article>
            ${del.foreloebige.length ? `<article class="hvem-samlingskort"><h3 class="section-subheading">${d.foreloebige}</h3>${ord(del.foreloebige)}</article>` : ""}
            <article class="hvem-samlingskort"><h3 class="section-subheading">${d.saetning}</h3><p>${tekst(del.saetning)}</p>${skrivInd(del.skrivInd?.saetning)}</article>
            ${del.vendeTilbage.length ? `<div class="lyder-markering"><p class="hvem-status">${d.vendeTilbage}</p><ul class="maal-punkter">${del.vendeTilbage.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul></div>` : ""}
            <p class="hvem-hjaelpelinje" id="brandguide-dato">${d.dato}: ${formatDato(dato || new Date().toISOString())}</p>
        </section>`;
}

/*---- Markerings-valget (6.1 og V.1): to kort. `forslag` giver "afklaret" et lille mærke "Forslag" - det er IKKE valgt. Hun vælger selv ----*/
function markeringValgHtml(markeringer, valgt, forslag, forslagMaerke) {
    return `<div class="choice-list maal-markering" role="group">${markeringer.map((m) => `
        <button type="button" class="choice-card choice-card--poll" aria-pressed="${m.id === valgt}" data-markering="${m.id}">
            <span class="choice-card-body">
                <span class="choice-card-title choice-card-title--plain">${m.text}${forslag && m.id === "afklaret" ? ` <span class="maal-forslag">${forslagMaerke}</span>` : ""}</span>
            </span>
        </button>`).join("")}</div>`;
}

/*---- type: "del03" - 6.1. Forhåndsvisning af del 03, hvordan den bruges, markeringen og "Gem i min brandguide". Gem-knappen er grå, til hun har valgt en markering. "Videre" kommer frem, når hun har gemt (eller hvis den er gemt før) - som i Sådan lyder.
 * MARKERINGEN vælger hun selv: intet er valgt på forhånd (kun hendes eget tidligere valg). ctx.forslag giver "afklaret" mærket "Forslag".
 * ctx.gemBrandguide(markering) gemmer og returnerer { ok, dato }.
 * "Skriv det ind nu" (ved tomme dele) går til boblen, hvor delen laves, og tilbage hertil - en markering, hun har nået at vælge, huskes.
 * Svaret: { markering, skrivInd } ----*/
function showDel03Boble(boble, ctx, onNext, onExit) {
    let markering = ctx.prefill?.markering ?? null;
    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        ${del03Html(boble, ctx.del03, ctx.dato)}
        <div class="section-body">
            <p>${boble.brug.intro}</p>
            <ul>${boble.brug.punkter.map((x) => `<li>${x}</li>`).join("")}</ul>
            <p>${boble.markeringSpoergsmaal}</p>
        </div>
        ${markeringValgHtml(boble.markeringer, markering, ctx.forslag, boble.forslagMaerke)}
        <div id="markering-respons" role="status"></div>
        <p><button type="button" id="gem-brandguide" class="btn btn--regular btn--solid-omraade">${boble.gemKnap}</button>${forklaringHtml("gem-forklaring", SMAA_TEKSTER.markeringKraever)}</p>
        <div id="brandguide-status" role="status"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    const next = document.querySelector("#next-button");
    const gemKnap = document.querySelector("#gem-brandguide");
    next.hidden = !ctx.dato;

    const knapper = [...document.querySelectorAll("[data-markering]")];
    const vis = () => {
        knapper.forEach((k) => k.setAttribute("aria-pressed", String(k.dataset.markering === markering)));
        const m = boble.markeringer.find((x) => x.id === markering);
        document.querySelector("#markering-respons").innerHTML = m ? `<div class="panel"><p>${m.response}</p></div>` : "";
        laasKnap(gemKnap, !markering, "gem-forklaring");
    };
    knapper.forEach((k) => k.addEventListener("click", () => {
        markering = k.dataset.markering;
        vis();
    }));
    vis();

    gemKnap.addEventListener("click", async () => {
        if (erLaast(gemKnap)) return;
        gemKnap.disabled = true;
        const { ok, dato } = await ctx.gemBrandguide(markering);
        document.querySelector("#brandguide-status").innerHTML = `<div class="panel"><p>${ok ? boble.gemt : boble.ikkeGemt}</p></div>`;
        document.querySelector("#brandguide-dato").textContent = `${boble.del.dato}: ${formatDato(dato)}`;
        gemKnap.disabled = false;
        next.hidden = false;
        next.focus();
    });

    next.addEventListener("click", () => onNext({ markering }));
    document.querySelectorAll("[data-skriv-ind]").forEach((k) => k.addEventListener("click", () => onNext({ markering, skrivInd: k.dataset.skrivInd })));
}

/*---- type: "biografiMaal" - 6.2. Et lille felt med startsætningen "Jeg arbejder især med …". "Med i min biografi" slås til, første gang hun skriver noget (medmindre hun selv har slået den fra). Hendes bud står i lille skrift. Hele øvelsen er valgfri ("Spring over").
 * Svaret: { toLinjer, medIBiografi, sprungetOver } ----*/
function showBiografiMaalBoble(boble, ctx, onNext, onExit) {
    const foer = ctx.prefill || {};
    let med = foer.medIBiografi ?? null;
    const start = startsaetningTilFelt(boble.startsaetning);

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        ${ctx.bud ? `<p class="hvem-hjaelpelinje"><strong>${boble.formuleringLabel}:</strong> ${brugerTekstHtml(ctx.bud)}</p>` : ""}
        <label class="section-subheading hvem-felt-label" for="bio-felt">${boble.feltLabel}</label>
        <textarea id="bio-felt" class="text-input" rows="2" placeholder="${escapeHtml(boble.startsaetning)}">${escapeHtml(foer.toLinjer || "")}</textarea>
        <p><button type="button" class="keyword-chip ord-chip" id="med-knap" aria-pressed="${Boolean(med)}">${boble.medKnap}</button></p>
        ${footerHtml(boble)}
    `;
    const spring = `<button type="button" class="btn btn--regular btn--outline-green" data-spring-over>${boble.springOver.tekst}</button>`;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: spring + nextButtonHtml(boble) }, onExit);

    const felt = document.querySelector("#bio-felt");
    const medKnap = document.querySelector("#med-knap");
    const tekst = () => (felt.value.trim() === start.trim() ? "" : felt.value.trim());

    felt.addEventListener("focus", () => {
        if (felt.value.trim()) return;
        felt.value = start;
        felt.setSelectionRange(felt.value.length, felt.value.length);
    });
    felt.addEventListener("input", () => {
        if (med === null && tekst()) {
            med = true;
            medKnap.setAttribute("aria-pressed", "true");
        }
    });
    medKnap.addEventListener("click", () => {
        med = medKnap.getAttribute("aria-pressed") !== "true";
        medKnap.setAttribute("aria-pressed", String(med));
    });

    const svar = (sprungetOver) => ({ toLinjer: tekst(), medIBiografi: Boolean(med), sprungetOver });
    document.querySelector("#next-button").addEventListener("click", () => onNext(svar(false)));
    document.querySelector("[data-spring-over]").addEventListener("click", () => onNext(svar(true)));
}

/*---- type: "videre" - 6.3. Den lille målskive med hendes bud, de andre rum om branding (ctx.rum - Hvem er du kun, hvis hun ikke har været der), hvor meget der ligger i idé-banken (kun når der ligger noget), nystartet-linjen og "Tilbage til Branding" ----*/
function showVidereBoble(boble, ctx, onNext, onExit) {
    const bodyHtml = `
        <h2 class="section-heading">${boble.heading}</h2>
        ${maalskiveHtml({ midte: ctx.bud, lille: true, beskrivelse: SMAA_TEKSTER.maalskiveBeskrivelse })}
        <div class="section-body"><p>${boble.foerRum}</p></div>
        <ul class="lyder-videre">${(ctx.rum || []).map((r) => `<li><strong>${r.navn}</strong> – ${r.tekst}</li>`).join("")}</ul>
        <div class="section-body">
            ${boble.efterRum.map((p) => `<p>${p}</p>`).join("")}
            <p id="videre-idebank" hidden></p>
            ${ctx.nystartet ? `<p>${boble.nystartetLinje}</p>` : ""}
        </div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    hentIdeer().then((ideer) => {
        if (!ideer.length) return;
        const linje = document.querySelector("#videre-idebank");
        linje.textContent = boble.ideBankLinje.replace("{antal}", ideer.length);
        linje.hidden = false;
    }).catch(() => {});

    document.querySelector("#next-button").addEventListener("click", () => onNext({}));
}

/*---- To lister med korte kort i V.1 (samme kort som i kortFelter). Returnerer en funktion, der giver kortene lige nu ----*/
function bindKortListe(rod, max) {
    const kort = [];
    const liste = rod.querySelector("[data-kortliste]");
    const felt = rod.querySelector("input");
    const raekke = rod.querySelector("[data-nyt-kort]");
    const fuld = rod.querySelector("[data-max-naaet]");
    const opdater = () => {
        raekke.hidden = kort.length >= max;
        fuld.hidden = kort.length < max;
    };
    const tilfoej = () => {
        const nyt = felt.value.trim().slice(0, KORT_MAKS);
        if (!nyt || kort.length >= max) return;
        if (!kort.some((k) => k.toLowerCase() === nyt.toLowerCase())) {
            kort.push(nyt);
            liste.insertAdjacentHTML("beforeend", egetKortHtml(nyt));
            const knap = liste.lastElementChild.querySelector("[data-slet-kort]");
            knap.addEventListener("click", () => {
                kort.splice(kort.indexOf(knap.dataset.sletKort), 1);
                knap.closest("li").remove();
                opdater();
                felt.focus();
            });
        }
        felt.value = "";
        opdater();
        if (!raekke.hidden) felt.focus();
    };
    rod.querySelector("[data-tilfoej]").addEventListener("click", tilfoej);
    felt.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            tilfoej();
        }
    });
    opdater();
    /*---- Tekst i feltet, hun ikke har trykket "Tilføj" ved, kommer også med ----*/
    return () => {
        const rest = felt.value.trim().slice(0, KORT_MAKS);
        return rest && kort.length < max && !kort.some((k) => k.toLowerCase() === rest.toLowerCase()) ? [...kort, rest] : [...kort];
    };
}

/*---- type: "vendTilbage" - V.1 "Det har jeg hørt". Øverst: hendes bud, markering, lytte-notatets spørgsmål og punkterne i vendeTilbage[] (med "Fjern"). Tidligere besøg står i en sammenfoldet liste med dato (en post kan slettes, men ikke rettes). Derefter to lister med korte kort, valget "Mit bud holder" / "Jeg vil justere mit bud" (justér viser feltet med buddet) og til sidst markeringen - forvalgt med HENDES nuværende markering, som kun ændres, hvis hun selv vælger en anden.
 * ctx.v = { formulering, markering, lytteNotat: [spm], vendeTilbage: [{ id, tekst }], hoert: [{ dato, moenstre, ord }] }
 * ctx.markeringer = de to markeringer fra 6.1 (teksterne står ét sted, ved 6.1 i datafilen)
 * Svaret: { moenstre, ord, valg, formulering, markering, fjernet: [id], slettet: [index] } ----*/
function showVendTilbageBoble(boble, ctx, onNext, onExit) {
    const v = ctx.v;
    const o = boble.oversigt;
    const fjernet = new Set();
    const slettet = new Set();
    let valg = null;
    let markering = v.markering ?? null;

    const listeHtml = (l) => `
        <section class="maal-v-liste" data-liste="${l.id}">
            <h3 class="section-subheading">${l.titel}</h3>
            <ul class="maal-kortliste" data-kortliste></ul>
            <div class="idebank-raekke" data-nyt-kort>
                <label class="hvem-skjult" for="v-${l.id}">${l.titel}</label>
                <input type="text" id="v-${l.id}" class="text-input" maxlength="${KORT_MAKS}" aria-describedby="v-hjaelp">
                <button type="button" class="btn btn--slim btn--outline-green" data-tilfoej>${SMAA_TEKSTER.tilfoej}</button>
            </div>
            <p class="hvem-hjaelpelinje" data-max-naaet hidden>${SMAA_TEKSTER.maxNaaet}</p>
        </section>`;

    const tidligere = v.hoert.length ? `
        <details class="hvem-eksempel maal-tidligere">
            <summary>${o.tidligere} (${v.hoert.length})</summary>
            <ul class="hvem-eksempel-indhold">${v.hoert.map((h, i) => `
                <li data-hoert="${i}">
                    <strong>${formatDato(h.dato)}</strong>
                    ${[...(h.moenstre || []), ...(h.ord || [])].map((x) => escapeHtml(x)).join(" · ")}
                    <button type="button" class="hvem-spring-over" data-slet-hoert="${i}" aria-label="${escapeHtml(`${o.slet}: ${formatDato(h.dato)}`)}">${o.slet}</button>
                </li>`).join("")}</ul>
        </details>` : "";

    const bodyHtml = `
        <h2 class="section-heading">${boble.heading}</h2>
        <dl class="compass-summary">
            <dt>${o.formulering}</dt><dd>${v.formulering ? brugerTekstHtml(v.formulering) : `<span class="hvem-daempet">${boble.tom}</span>`}</dd>
            ${v.markering ? `<dt>${o.markering}</dt><dd>${boble.markeringTekster[v.markering]}</dd>` : ""}
            ${v.lytteNotat.length ? `<dt>${o.lytteNotat}</dt><dd><ul>${v.lytteNotat.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul></dd>` : ""}
            ${v.vendeTilbage.length ? `<dt>${o.vendeTilbage}</dt><dd><ul class="maal-vende-tilbage">${v.vendeTilbage.map((p) => `
                <li data-punkt="${escapeHtml(p.id)}">${escapeHtml(p.tekst)} <button type="button" class="hvem-spring-over" data-fjern="${escapeHtml(p.id)}" aria-label="${escapeHtml(`${o.fjern}: ${p.tekst}`)}">${o.fjern}</button></li>`).join("")}</ul></dd>` : ""}
        </dl>
        ${tidligere}
        <div class="section-body">${boble.paragraphs.map((p) => `<p>${p}</p>`).join("")}</div>
        ${boble.lister.map(listeHtml).join("")}
        <p class="hvem-hjaelpelinje" id="v-hjaelp">${boble.hjaelpelinje}</p>
        <div class="choice-list">${boble.valg.map((x) => kortHtml(x, false)).join("")}</div>
        <div id="v-respons" role="status"></div>
        <div id="v-juster" hidden>
            <label class="section-subheading hvem-felt-label" for="v-formulering">${boble.formuleringLabel}</label>
            <textarea id="v-formulering" class="text-input" rows="3">${escapeHtml(v.formulering || "")}</textarea>
        </div>
        <p class="hvem-hjaelpelinje maal-markering-linje">${boble.markeringLinje}</p>
        ${markeringValgHtml(ctx.markeringer || [], markering, false, "")}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: `<button id="next-button" type="button" class="btn btn--regular btn--solid-omraade">${boble.gemKnap}</button>` }, onExit);

    const hent = boble.lister.map((l) => bindKortListe(document.querySelector(`[data-liste="${l.id}"]`), boble.maxPrListe));

    document.querySelectorAll("[data-fjern]").forEach((k) => k.addEventListener("click", () => {
        fjernet.add(k.dataset.fjern);
        k.closest("li").remove();
    }));
    document.querySelectorAll("[data-slet-hoert]").forEach((k) => k.addEventListener("click", () => {
        slettet.add(Number(k.dataset.sletHoert));
        k.closest("li").remove();
    }));

    const valgKnapper = [...document.querySelectorAll("[data-option-id]")];
    const respons = document.querySelector("#v-respons");
    valgKnapper.forEach((k) => k.addEventListener("click", () => {
        valg = k.dataset.optionId;
        valgKnapper.forEach((x) => x.setAttribute("aria-pressed", String(x === k)));
        const x = boble.valg.find((y) => y.id === valg);
        k.after(respons);
        respons.innerHTML = `<div class="panel"><p>${x.response}</p></div>`;
        document.querySelector("#v-juster").hidden = valg !== "juster";
        if (valg === "juster") respons.after(document.querySelector("#v-juster"));
    }));

    const markKnapper = [...document.querySelectorAll("[data-markering]")];
    markKnapper.forEach((k) => k.addEventListener("click", () => {
        markering = k.dataset.markering;
        markKnapper.forEach((x) => x.setAttribute("aria-pressed", String(x === k)));
    }));

    const next = document.querySelector("#next-button");
    next.addEventListener("click", async () => {
        next.disabled = true;
        const [moenstre, ord] = hent.map((f) => f());
        const ok = await onNext({
            moenstre,
            ord,
            valg,
            formulering: valg === "juster" ? document.querySelector("#v-formulering").value.trim() : null,
            markering,
            fjernet: [...fjernet],
            slettet: [...slettet]
        });
        if (ok === false) {
            next.disabled = false;
            respons.innerHTML = `<div class="panel"><p>${boble.ikkeGemt}</p></div>`;
        }
    });
}

export const RENDERERS = {
    text: showMaalTextBoble,
    choice: showChoiceBoble,
    multiChoice: showMultiChoiceBoble,
    eftersyn: showEftersynBoble,
    skriv: showMaalSkrivBoble,
    bange: showBangeBoble,
    kortFelter: showKortFelterBoble,
    overlap: showOverlapBoble,
    tjek: showTjekBoble,
    skrivTilDem: showSkrivTilDemBoble,
    lytteNotat: showLytteNotatBoble,
    afstemning: showAfstemningBoble,
    spoergeskema: showSpoergeskemaBoble,
    del03: showDel03Boble,
    biografiMaal: showBiografiMaalBoble,
    videre: showVidereBoble,
    vendTilbage: showVendTilbageBoble
};

export { showWelcome, showExitConfirmation, setRumNavigation, setRumNavn };
