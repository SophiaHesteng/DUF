import { activateFocusTrap } from "./accessibility.js";
import { guideHtml } from "../components/guide.js";
import { ideBankHintHtml } from "../components/ideBank.js";
import { SMAA_TEKSTER } from "../data/saadanLyder.js";
/*---- Fælles med Hvem er du: rammen, de fælles skærme (tekst, valg, eftersyn, tekstfelter) og små hjælpere. De ligger i hvemErDuUi.js, så de to Branding-rum ikke har den samme kode to gange. Ret i dem dér, og tjek begge rum ----*/
import {
    showExitConfirmation,
    setRumNavigation,
    setRumNavn,
    escapeHtml,
    brugerTekstHtml,
    headerHtml,
    footerHtml,
    renderScreen,
    nextButtonHtml,
    kortHtml,
    chipHtml,
    eksempelHtml,
    faerreHtml,
    laasKnap,
    forklaringHtml,
    showTextBoble,
    showChoiceBoble,
    showMultiChoiceBoble,
    showEftersynBoble,
    showSkrivBoble
} from "./hvemErDuUi.js";

/*----------------------------------------------------------------------------
 * Skærmene i "Sådan lyder din praksis" (Branding, BRA-TONE-001).
 *
 * Én funktion pr. boble-type (RENDERERS nederst), samme opbygning som
 * js/engine/hvemErDuUi.js. Hver funktion får boblen (tekst fra
 * js/data/saadanLyder.js, tilpasset af motoren), `ctx` (tidligere svar,
 * udfyldte felter, data fra andre rum) og `onNext`, som den kalder med svaret.
 *
 * De fælles typer (text, choice, multiChoice, eftersyn, skriv) er Hvem er
 * du's egne skærme. Her står kun de svarmåder, der er nye i dette rum.
 *
 * Brugerens egen tekst går altid gennem escapeHtml(), så fx et "<" i et svar
 * ikke bliver læst som kode. Tekster fra datafilen må gerne indeholde <em> og
 * <strong> og sættes ind, som de er.
 * ----------------------------------------------------------------------------
 */

const app = document.querySelector("#app");

/*---- Velkomstskærmen (Boble 1.1) og "Velkommen tilbage", før rammen. Som Hvem er du's, men med den lille linje under titlen ("det, man også kalder tone of voice") og pause-linjen nederst ----*/
function showWelcome({ heading, undertitel, tekst, linje, knapper }) {
    app.innerHTML = `
        <section class="section welcome-card">
            <h1 class="section-heading">${heading}</h1>
            ${undertitel ? `<p class="lyder-undertitel">${undertitel}</p>` : ""}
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

/*---- En knap, der kan være grå (aria-disabled, så skærmlæsere stadig kan nå den og høre hvorfor - samme greb som i Hvem er du) ----*/
function videreKnapHtml(tekst, forklaringId, forklaring) {
    return `<button id="next-button" type="button" class="btn btn--regular btn--solid-omraade">${tekst}</button>${forklaringHtml(forklaringId, forklaring)}`;
}

function erLaast(knap) {
    return knap.getAttribute("aria-disabled") === "true";
}

/*---- type: "sigDet" - 1.6. Hun vælger én situation og skriver et par sætninger. "Det er sådan, jeg lyder" folder refleksionen ud under feltet (på samme skærm, så det stadig er én boble i historikken), flytter fokus derhen og skifter knappen til "Hvad skal klienten høre?". Kommer hun tilbage med tekst i feltet, står refleksionen allerede fremme.
 * Svaret: { situation, tekst } ----*/
function showSigDetBoble(boble, ctx, onNext, onExit) {
    let situation = boble.situationer.find((s) => s.id === ctx.prefill?.situation)?.id ?? null;
    const tekstFoer = ctx.prefill?.tekst || "";
    let refleksionVist = Boolean(tekstFoer.trim());

    const refleksion = `
        <div class="lyder-refleksion" id="refleksion" tabindex="-1"${refleksionVist ? "" : " hidden"}>
            <div class="section-body">${boble.refleksion.map((p) => `<p>${p}</p>`).join("")}</div>
            ${boble.refleksionGuide ? guideHtml(boble.refleksionGuide) : ""}
            ${boble.refleksionIdeBank ? ideBankHintHtml(boble.refleksionIdeBank.tekst) : ""}
        </div>`;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="choice-list" role="group" aria-label="Situationer">${boble.situationer.map((s) => kortHtml(s, s.id === situation)).join("")}</div>
        <p class="hvem-hjaelpelinje lyder-tip">${boble.tip}</p>
        <label class="section-subheading hvem-felt-label" for="sig-det-felt">${boble.feltLabel}</label>
        <textarea id="sig-det-felt" class="text-input" rows="5">${escapeHtml(tekstFoer)}</textarea>
        ${refleksion}
        ${footerHtml(boble)}
    `;
    const knapTekst = refleksionVist ? boble.nextButtonText : boble.visKnap;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(knapTekst, "sig-det-forklaring", SMAA_TEKSTER.sigDetKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const felt = document.querySelector("#sig-det-felt");
    const kort = [...document.querySelectorAll("[data-option-id]")];
    const opdater = () => laasKnap(next, !(situation && felt.value.trim()), "sig-det-forklaring");

    kort.forEach((knap) => {
        knap.addEventListener("click", () => {
            situation = knap.dataset.optionId;
            kort.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
            opdater();
        });
    });
    felt.addEventListener("input", opdater);
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        if (!refleksionVist) {
            refleksionVist = true;
            const blok = document.querySelector("#refleksion");
            blok.hidden = false;
            blok.focus();
            next.textContent = boble.nextButtonText;
            return;
        }
        onNext({ situation, tekst: felt.value.trim() });
    });
}

/*---- type: "retning" - 2.1. Højst `max` valg i alt, og et eget svar tæller med. Prøver hun at vælge for mange, vises `maxBesked`, og valget sker ikke. Skriver hun et eget svar, mens to kort er valgt, er "Videre" grå, til hun har fravalgt et.
 * Svaret: { valgte: [option-id], eget } ----*/
function showRetningBoble(boble, ctx, onNext, onExit) {
    const valgte = new Set(ctx.prefill?.valgte || []);
    const nystartetLinje = ctx.nystartet && boble.linje ? `<p class="hvem-hjaelpelinje">${boble.linje}</p>` : "";

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="choice-list">${boble.options.map((o) => kortHtml(o, valgte.has(o.id))).join("")}</div>
        <label class="section-subheading hvem-felt-label" for="eget-svar">${boble.egetSvarLabel}</label>
        <input type="text" id="eget-svar" class="text-input" value="${escapeHtml(ctx.prefill?.eget || "")}">
        <p class="hvem-hjaelpelinje lyder-besked" id="retning-besked" role="status"></p>
        ${nystartetLinje}
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "retning-forklaring", SMAA_TEKSTER.retningKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const eget = document.querySelector("#eget-svar");
    const besked = document.querySelector("#retning-besked");
    const antal = () => valgte.size + (eget.value.trim() ? 1 : 0);

    const opdater = () => {
        const n = antal();
        laasKnap(next, n === 0 || n > boble.max, "retning-forklaring");
        if (n > boble.max) besked.textContent = boble.maxBesked;
    };

    document.querySelectorAll("[data-option-id]").forEach((knap) => {
        knap.addEventListener("click", () => {
            const id = knap.dataset.optionId;
            if (valgte.has(id)) {
                valgte.delete(id);
            } else if (antal() >= boble.max) {
                besked.textContent = boble.maxBesked;
                return;
            } else {
                valgte.add(id);
            }
            besked.textContent = "";
            knap.setAttribute("aria-pressed", String(valgte.has(id)));
            opdater();
        });
    });
    eget.addEventListener("input", () => {
        besked.textContent = "";
        opdater();
    });
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        onNext({ valgte: boble.options.filter((o) => valgte.has(o.id)).map((o) => o.id), eget: eget.value.trim() });
    });
}

/*---- Hendes "sådan / ikke sådan" fra Hvem er du som små linjer (2.2 og 2.3). Tomme linjer udelades ----*/
function traekLinjerHtml(traek) {
    return [
        traek.saadan ? `<p class="hvem-hjaelpelinje lyder-traek-linje"><strong>${SMAA_TEKSTER.saadan}:</strong> ${brugerTekstHtml(traek.saadan)}</p>` : "",
        traek.ikkeSaadan ? `<p class="hvem-hjaelpelinje lyder-traek-linje"><strong>${SMAA_TEKSTER.ikkeSaadan}:</strong> ${brugerTekstHtml(traek.ikkeSaadan)}</p>` : ""
    ].join("");
}

/*---- type: "traekOversigt" - 2.2. Hendes træk fra Hvem er du som kort, hver med sit "sådan / ikke sådan" i lille skrift, og så teksten ----*/
function showTraekOversigtBoble(boble, ctx, onNext, onExit) {
    const kort = `<div class="hvem-samling">${(ctx.traek || []).map((t) => `
        <article class="hvem-samlingskort">
            <h3 class="section-subheading">${escapeHtml(t.traek)}</h3>
            ${traekLinjerHtml(t)}
        </article>`).join("")}</div>`;

    renderScreen(boble, ctx, { bodyHtml: headerHtml(boble, { ...ctx, foerTekst: kort }) + footerHtml(boble), ctaHtml: nextButtonHtml(boble) }, onExit);
    document.querySelector("#next-button").addEventListener("click", () => onNext({}));
}

/*---- type: "oversaet" - 2.3 (én pr. træk). Først ét valg: samme ord / et andet ord på skrift / udeladt. "Andet ord" viser feltet "Mit ord på skrift". Er trækket beholdt, kommer felterne "Sådan lyder det" og "Sådan lyder det ikke". Billeders ord står som en lille linje nederst, hvis de findes.
 * Svaret: { valg, ord, saadan, ikkeSaadan } ----*/
function showOversaetBoble(boble, ctx, onNext, onExit) {
    const foer = ctx.prefill || {};
    let valg = boble.options.find((o) => o.id === foer.valg)?.id ?? null;
    const traekLinjer = ctx.traek ? traekLinjerHtml(ctx.traek) : "";

    const feltHtml = (field) => `
        <label class="section-subheading hvem-felt-label" for="felt-${field.id}">${field.label}</label>
        <textarea id="felt-${field.id}" class="text-input" rows="3">${escapeHtml(foer[field.id] || "")}</textarea>`;

    const billeder = ctx.billederLinje
        ? `<p class="hvem-hjaelpelinje lyder-billeder-linje"><em>${boble.billederLinje.replace("{billeder}", escapeHtml(ctx.billederLinje))}</em></p>`
        : "";

    const bodyHtml = `
        ${headerHtml(boble, { ...ctx, foerTekst: traekLinjer })}
        <div class="choice-list">${boble.options.map((o) => kortHtml(o, o.id === valg)).join("")}</div>
        <div id="andet-ord" class="lyder-andet-ord" hidden>
            <label class="section-subheading hvem-felt-label" for="felt-ord">${boble.andetOrd.label}</label>
            <p class="hvem-hjaelpelinje hvem-felt-hjaelp" id="felt-ord-hjaelp">${boble.andetOrd.hjaelp}</p>
            <input type="text" id="felt-ord" class="text-input" aria-describedby="felt-ord-hjaelp" value="${escapeHtml(foer.ord || "")}">
        </div>
        <div id="lyd-felter" hidden>
            ${eksempelHtml(boble)}
            <div class="hvem-felter">${boble.fields.map(feltHtml).join("")}</div>
            <p class="hvem-hjaelpelinje">${boble.hjaelpelinje}</p>
        </div>
        ${billeder}
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "oversaet-forklaring", SMAA_TEKSTER.oversaetKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const ordFelt = document.querySelector("#felt-ord");
    const andetOrd = document.querySelector("#andet-ord");
    const lydFelter = document.querySelector("#lyd-felter");
    const kort = [...document.querySelectorAll("[data-option-id]")];

    const opdater = () => {
        andetOrd.hidden = valg !== "andetOrd";
        lydFelter.hidden = !valg || valg === "udeladt";
        laasKnap(next, !valg || (valg === "andetOrd" && !ordFelt.value.trim()), "oversaet-forklaring");
    };

    kort.forEach((knap) => {
        knap.addEventListener("click", () => {
            valg = knap.dataset.optionId;
            kort.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
            opdater();
        });
    });
    ordFelt.addEventListener("input", opdater);
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        const tekst = (id) => document.querySelector(`#felt-${id}`).value.trim();
        onNext({ valg, ord: valg === "andetOrd" ? tekst("ord") : "", saadan: tekst("saadan"), ikkeSaadan: tekst("ikkeSaadan") });
    });
}

/*---- type: "tekstproever" - 2.4. Fem tekstprøver, hver med "Det lyder som mig / Lidt / Ikke mig". Kommer hun fra 2.3 med få træk, står en lille forklaring øverst. "Videre" kræver mindst ét svar.
 * Svaret: { svar: { <prøve-id>: vurdering-id } } ----*/
function showTekstproeverBoble(boble, ctx, onNext, onExit) {
    const proever = ctx.proever || [];
    const svar = { ...(ctx.prefill?.svar || {}) };
    const faaTraek = ctx.faaTraek ? `<div class="panel"><p>${boble.faaTraekTekst}</p></div>` : "";

    const proeveHtml = (p) => `
        <fieldset class="lyder-proeve">
            <legend class="lyder-proeve-tekst">"${p.tekst}"</legend>
            <div class="eftersyn-knapper lyder-vurdering">${boble.vurderinger.map((v) => `<button type="button" class="keyword-chip ord-chip" data-proeve="${p.id}" data-vaerdi="${v.id}" aria-pressed="${svar[p.id] === v.id}">${v.text}</button>`).join("")}</div>
        </fieldset>`;

    const bodyHtml = `
        ${faaTraek}
        ${headerHtml(boble, ctx)}
        <div class="lyder-proever">${proever.map(proeveHtml).join("")}</div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "proever-forklaring", SMAA_TEKSTER.tekstproeverKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const opdater = () => laasKnap(next, Object.keys(svar).length === 0, "proever-forklaring");

    document.querySelectorAll("[data-proeve]").forEach((knap) => {
        knap.addEventListener("click", () => {
            svar[knap.dataset.proeve] = knap.dataset.vaerdi;
            document.querySelectorAll(`[data-proeve="${knap.dataset.proeve}"]`).forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
            opdater();
        });
    });
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        onNext({ svar: { ...svar } });
    });
}

/*---- type: "treOrd" - 2.5. Ord-chips: forslagene (fra tekstprøverne og Billeder) står først med stiplet kant, så resten af ordlisten, så hendes egne ord. Hun kan højst vælge `ctx.maks` (tre minus det ord, hun evt. har med fra 2.3); prøver hun et ord mere, vises `maxBesked`. Færre end tre i alt giver valget "kig mere / fortsæt".
 * Svaret: { valgte: [ord], faerre } ----*/
function showTreOrdBoble(boble, ctx, onNext, onExit) {
    const forslag = ctx.forslag || [];
    const liste = [...forslag, ...(ctx.ordliste || []).filter((ord) => !forslag.includes(ord))];
    const valgteFoer = new Set(ctx.prefill?.valgte || []);
    const egne = [...valgteFoer].filter((ord) => !liste.includes(ord));
    const maks = ctx.maks ?? boble.max;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="keyword-list">${liste.map((ord) => chipHtml(ord, valgteFoer.has(ord), forslag.includes(ord))).join("")}</div>
        <div class="keyword-list" id="egne-ord">${egne.map((ord) => chipHtml(ord, true)).join("")}</div>
        <label class="section-subheading hvem-felt-label" for="eget-ord">${boble.egetOrd}</label>
        <div class="idebank-raekke">
            <input type="text" id="eget-ord" class="text-input">
            <button type="button" id="eget-ord-knap" class="btn btn--slim btn--outline-green">${SMAA_TEKSTER.tilfoejOrd}</button>
        </div>
        <p class="hvem-hjaelpelinje">${boble.hjaelpelinje}</p>
        <p class="hvem-hjaelpelinje lyder-besked" id="treord-besked" role="status"></p>
        <div id="treord-respons"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "treord-forklaring", SMAA_TEKSTER.treOrdKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const besked = document.querySelector("#treord-besked");
    const respons = document.querySelector("#treord-respons");
    const chips = () => [...document.querySelectorAll("[data-ord]")];
    const valgteNu = () => chips().filter((c) => c.getAttribute("aria-pressed") === "true").map((c) => c.dataset.ord);

    const opdater = () => {
        respons.innerHTML = "";
        laasKnap(next, valgteNu().length + (ctx.antalFoer || 0) === 0, "treord-forklaring");
    };

    const bindChip = (chip) => chip.addEventListener("click", () => {
        const erValgt = chip.getAttribute("aria-pressed") === "true";
        if (!erValgt && valgteNu().length >= maks) {
            besked.textContent = boble.maxBesked;
            return;
        }
        besked.textContent = "";
        chip.setAttribute("aria-pressed", String(!erValgt));
        opdater();
    });
    chips().forEach(bindChip);

    /*---- "Mit eget ord": tilføjes som en valgt chip, hvis der er plads. Findes ordet allerede, vælges det bare ----*/
    const egetFelt = document.querySelector("#eget-ord");
    const tilfoej = () => {
        const ord = egetFelt.value.trim();
        if (!ord) return;
        const findes = chips().find((c) => c.dataset.ord.toLowerCase() === ord.toLowerCase());
        if (findes?.getAttribute("aria-pressed") === "true") {
            egetFelt.value = "";
            return;
        }
        if (valgteNu().length >= maks) {
            besked.textContent = boble.maxBesked;
            return;
        }
        besked.textContent = "";
        if (findes) {
            findes.setAttribute("aria-pressed", "true");
        } else {
            const egneListe = document.querySelector("#egne-ord");
            egneListe.insertAdjacentHTML("beforeend", chipHtml(ord, true));
            bindChip(egneListe.lastElementChild);
        }
        egetFelt.value = "";
        opdater();
    };
    document.querySelector("#eget-ord-knap").addEventListener("click", tilfoej);
    egetFelt.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            tilfoej();
        }
    });
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        const nu = valgteNu();
        const iAlt = nu.length + (ctx.antalFoer || 0);
        if (iAlt >= boble.max) {
            onNext({ valgte: nu, faerre: false });
            return;
        }
        respons.innerHTML = faerreHtml(boble.faerre, iAlt);
        respons.querySelector('[data-faerre="kigMere"]').addEventListener("click", () => {
            respons.innerHTML = "";
            document.querySelector("[data-ord]")?.focus();
        });
        respons.querySelector('[data-faerre="fortsaet"]').addEventListener("click", () => onNext({ valgte: valgteNu(), faerre: true }));
        respons.querySelector('[data-faerre="kigMere"]').focus();
    });
}

/*---- type: "haengerSammen" - 2.7. Retningen og ordene side om side (under hinanden på smal skærm), så ét valg. "Ja" → Videre. "Trækker i hver sin retning" → svaret og to knapper: "Justér et ord" (hun vælger ordet og sendes til dets boble og tilbage hertil) og "Jeg beholder det".
 * Svaret: { valg, juster } - `juster` er boble-id'et på ordet, hun vil justere ----*/
function showHaengerSammenBoble(boble, ctx, onNext, onExit) {
    let valgt = boble.options.find((o) => o.id === ctx.prefill?.valgt)?.id ?? null;
    const liste = (items) => items.length ? `<ul>${items.map((t) => `<li>${brugerTekstHtml(t)}</li>`).join("")}</ul>` : "";

    const sideOmSide = `
        <div class="lyder-side-om-side">
            <article class="hvem-samlingskort">
                <h3 class="section-subheading">${boble.retningLabel}</h3>
                ${liste(ctx.retning || [])}
            </article>
            <article class="hvem-samlingskort">
                <h3 class="section-subheading">${boble.ordLabel}</h3>
                ${liste((ctx.ord || []).map((o) => o.ord))}
            </article>
        </div>`;

    const bodyHtml = `
        ${headerHtml(boble, { ...ctx, foerTekst: sideOmSide })}
        <div class="choice-list">${boble.options.map((o) => kortHtml(o, o.id === valgt)).join("")}</div>
        <div id="sammen-respons"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble, { disabled: valgt !== "passer" }) }, onExit);

    const next = document.querySelector("#next-button");
    const respons = document.querySelector("#sammen-respons");
    const kort = [...document.querySelectorAll("[data-option-id]")];

    const visValg = (knap) => {
        valgt = knap.dataset.optionId;
        const option = boble.options.find((o) => o.id === valgt);
        kort.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
        knap.after(respons);

        if (valgt === "passer") {
            respons.innerHTML = `<div class="panel" role="status"><p>${option.response}</p></div>`;
            next.hidden = false;
            next.disabled = false;
            return;
        }

        /*---- "Trækker i hver sin retning": de to valg står i svaret, så hovedknappen skjules ----*/
        next.hidden = true;
        respons.innerHTML = `
            <div class="panel" role="status"><p>${option.response}</p></div>
            <div class="section-cta section-cta--column">
                <button type="button" class="btn btn--regular btn--outline-green" data-sammen="juster">${boble.justerKnap}</button>
                <button type="button" class="btn btn--regular btn--solid-omraade" data-sammen="behold">${boble.beholdKnap}</button>
            </div>
            <div id="juster-valg"></div>`;

        respons.querySelector('[data-sammen="behold"]').addEventListener("click", () => onNext({ valg: "traekker" }));
        respons.querySelector('[data-sammen="juster"]').addEventListener("click", () => {
            const slot = respons.querySelector("#juster-valg");
            slot.innerHTML = `
                <p>${boble.justerSpoergsmaal}</p>
                <div class="keyword-list">${(ctx.ord || []).map((o, i) => `<button type="button" class="keyword-chip ord-chip" data-juster="${i}">${escapeHtml(o.ord)}</button>`).join("")}</div>`;
            slot.querySelectorAll("[data-juster]").forEach((chip) => {
                chip.addEventListener("click", () => onNext({ valg: "traekker", juster: ctx.ord[Number(chip.dataset.juster)].retId }));
            });
            slot.querySelector("[data-juster]")?.focus();
        });
    };

    kort.forEach((knap) => knap.addEventListener("click", () => visValg(knap)));
    if (valgt) visValg(kort.find((k) => k.dataset.optionId === valgt));

    next.addEventListener("click", () => {
        if (valgt === "passer") onNext({ valg: "passer" });
    });
}

export const RENDERERS = {
    text: showTextBoble,
    choice: showChoiceBoble,
    multiChoice: showMultiChoiceBoble,
    eftersyn: showEftersynBoble,
    skriv: showSkrivBoble,
    sigDet: showSigDetBoble,
    retning: showRetningBoble,
    traekOversigt: showTraekOversigtBoble,
    oversaet: showOversaetBoble,
    tekstproever: showTekstproeverBoble,
    treOrd: showTreOrdBoble,
    haengerSammen: showHaengerSammenBoble
};

export { showWelcome, showExitConfirmation, setRumNavigation, setRumNavn };
