import { activateFocusTrap } from "./accessibility.js";
import { maalskiveHtml } from "../components/maalskive.js";
import { treCirklerHtml, opdaterMidte } from "../components/treCirkler.js";
import { SMAA_TEKSTER, KORT_MAKS } from "../data/maalgruppe.js";
/*---- Fælles med Hvem er du og Sådan lyder: rammen, de fælles skærme (tekst, valg, eftersyn, tekstfelter) og små hjælpere. De ligger i hvemErDuUi.js, så Branding-rummene ikke har den samme kode flere gange. Ret i dem dér, og tjek alle tre rum ----*/
import {
    showExitConfirmation,
    setRumNavigation,
    setRumNavn,
    escapeHtml,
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

/*---- type: "text" - den fælles læseskærm, med målskiven over teksten, når boblen har `maalskive` (1.5) ----*/
function showMaalTextBoble(boble, ctx, onNext, onExit) {
    const skive = boble.maalskive
        ? maalskiveHtml({ ...boble.maalskive, beskrivelse: SMAA_TEKSTER.maalskiveBeskrivelse })
        : "";
    showTextBoble(boble, { ...ctx, foerTekst: foerLinjeHtml(boble) + skive }, onNext, onExit);
}

/*---- type: "skriv" - de fælles tekstfelter. I 2.3 står hendes værdier fra Hvem er du i en lille boks, når de findes (ctx.vaerdier fra motoren). Værdierne er hendes egne ord, så de escapes ----*/
function showMaalSkrivBoble(boble, ctx, onNext, onExit) {
    const vist = { ...boble };
    if (boble.vaerdiBoks && ctx.vaerdier?.length) {
        vist.boks = { paragraphs: [boble.vaerdiBoks.replace("{vaerdier}", escapeHtml(ctx.vaerdier.join(", ")))] };
    }
    showSkrivBoble(vist, ctx, onNext, onExit);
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

/*---- type: "kortFelter" - 2.2 (senere også 3.3 og V.1). Korte felter som små kort, der kan slettes igen, højst `max`. Hvert felt er højst KORT_MAKS tegn: rummet gemmer kun det, der går igen hos flere - ikke historier om én person (DUF's juridiske retningslinjer, afsnit 4; se toppen af js/data/maalgruppe.js).
 * `ingenMoenster` (2.2): et lille link under felterne; for nystartede viser det også et felt til hendes ønske (`oenskeFelt`).
 * Svaret: { kort: [tekst], ingenMoenster, oenske } ----*/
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
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "kort-forklaring", SMAA_TEKSTER.kortFelterKraever) }, onExit);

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
        const tekst = ingenMoenster ? im?.respons : (kort.length ? boble.responsMoenstre : "");
        respons.innerHTML = tekst ? `<div class="panel"><p>${tekst}</p></div>` : "";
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

/*---- MIDLERTIDIG - kun mens rummet bygges i faser. Vises, når flowet når en boble, der ikke er bygget endnu, så alle veje kan afprøves. `ctx.manuskriptId` er den boble, der kommer næste gang (ses med ?test=1). SKAL FJERNES, før rummet merges til branding-setup (aftalt med Heidi 2026-12-04) ----*/
function showIkkeByggetBoble(boble, ctx, onNext, onExit) {
    const bodyHtml = `
        <h2 class="section-heading">${SMAA_TEKSTER.ikkeByggetOverskrift}</h2>
        <div class="section-body"><p>${SMAA_TEKSTER.ikkeByggetTekst}</p></div>
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: "" }, onExit);
}

export const RENDERERS = {
    text: showMaalTextBoble,
    choice: showChoiceBoble,
    eftersyn: showEftersynBoble,
    skriv: showMaalSkrivBoble,
    bange: showBangeBoble,
    kortFelter: showKortFelterBoble,
    overlap: showOverlapBoble,
    ikkeBygget: showIkkeByggetBoble
};

export { showWelcome, showExitConfirmation, setRumNavigation, setRumNavn };
