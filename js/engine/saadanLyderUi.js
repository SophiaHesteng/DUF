import { activateFocusTrap } from "./accessibility.js";
import { guideHtml } from "../components/guide.js";
import { ideBankHintHtml } from "../components/ideBank.js";
import { renderTjekliste } from "../components/tjekliste.js";
import { hentIdeer } from "../storage/ideBank.js";
import { SMAA_TEKSTER } from "../data/saadanLyder.js";
/*---- Fælles med Hvem er du: rammen, de fælles skærme (tekst, valg, eftersyn, tekstfelter) og små hjælpere. De ligger i hvemErDuUi.js, så de to Branding-rum ikke har den samme kode to gange. Ret i dem dér, og tjek begge rum ----*/
import {
    showExitConfirmation,
    setRumNavigation,
    setRumNavn,
    escapeHtml,
    brugerTekstHtml,
    startsaetningTilFelt,
    recapHtml,
    formatDato,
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

/*---- Modul 3 ----*/

/*---- Et ord-kort, hun selv har skrevet. Et tryk sletter det (skærmlæsere hører "Slet: <ord>") ----*/
function egetOrdKortHtml(ord) {
    return `<button type="button" class="keyword-chip ord-chip lyder-ord-kort" data-slet-ord="${escapeHtml(ord)}" aria-label="${escapeHtml(`${SMAA_TEKSTER.sletOrd}: ${ord}`)}">${escapeHtml(ord)} <span aria-hidden="true">×</span></button>`;
}

/*---- type: "ordLister" - 3.1 og 3.6. To lister med egne ord-kort (`boble.lister`), hver med et felt og "Tilføj". Et tryk på et kort sletter det. `fold` på en liste giver et lille link, der kan foldes ud (<details>, samme stil som "Se et eksempel"). `toKolonner` (3.6) stiller listerne side om side. `kraeverOrd` (3.1): mindst ét ord i én af listerne. ctx.ekstraLinjer (3.6): invitation og fagsprog som linjer under.
 * Svaret: { lister: { <liste.id>: [ord] } } ----*/
function showOrdListerBoble(boble, ctx, onNext, onExit) {
    const ord = {};
    boble.lister.forEach((l) => { ord[l.id] = [...(ctx.prefill?.[l.id] || [])]; });

    const listeHtml = (l) => `
        <section class="lyder-ordliste" data-liste="${l.id}">
            <h3 class="section-subheading">${l.titel}</h3>
            ${l.hjaelp ? `<p class="hvem-hjaelpelinje">${l.hjaelp}</p>` : ""}
            <div class="keyword-list" data-kort-for="${l.id}">${ord[l.id].map(egetOrdKortHtml).join("")}</div>
            <label class="hvem-skjult" for="nyt-ord-${l.id}">${boble.feltLabel}: ${l.titel}</label>
            <div class="idebank-raekke">
                <input type="text" id="nyt-ord-${l.id}" class="text-input" placeholder="${escapeHtml(boble.feltLabel)}">
                <button type="button" class="btn btn--slim btn--outline-green" data-tilfoej="${l.id}">${SMAA_TEKSTER.tilfoejOrd}</button>
            </div>
            ${l.fold ? `
                <details class="hvem-eksempel">
                    <summary>${l.fold.link}</summary>
                    <div class="hvem-eksempel-indhold"><p>${l.fold.tekst}</p></div>
                </details>` : ""}
        </section>`;

    const ekstra = (ctx.ekstraLinjer || []).map((l) => `<p><strong>${l.label}:</strong> ${brugerTekstHtml(l.tekst)}</p>`).join("");
    const lister = boble.lister.map(listeHtml).join("");

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        ${boble.toKolonner ? `<div class="lyder-side-om-side">${lister}</div>` : lister}
        ${ekstra ? `<div class="lyder-ekstra-linjer">${ekstra}</div>` : ""}
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "ordlister-forklaring", SMAA_TEKSTER.ordListerKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const opdater = () => laasKnap(next, Boolean(boble.kraeverOrd) && !boble.lister.some((l) => ord[l.id].length), "ordlister-forklaring");

    const bindSlet = (kort, listeId) => kort.addEventListener("click", () => {
        const liste = kort.closest("[data-kort-for]");
        ord[listeId] = ord[listeId].filter((o) => o !== kort.dataset.sletOrd);
        kort.remove();
        /*---- Fokus flyttes til feltet, så tastatur-brugere ikke mister deres plads, når kortet forsvinder ----*/
        (liste.querySelector("[data-slet-ord]") || document.querySelector(`#nyt-ord-${listeId}`)).focus();
        opdater();
    });

    boble.lister.forEach((l) => {
        const felt = document.querySelector(`#nyt-ord-${l.id}`);
        const kortListe = document.querySelector(`[data-kort-for="${l.id}"]`);
        kortListe.querySelectorAll("[data-slet-ord]").forEach((k) => bindSlet(k, l.id));

        const tilfoej = () => {
            const nyt = felt.value.trim();
            if (!nyt) return;
            if (!ord[l.id].some((o) => o.toLowerCase() === nyt.toLowerCase())) {
                ord[l.id].push(nyt);
                kortListe.insertAdjacentHTML("beforeend", egetOrdKortHtml(nyt));
                bindSlet(kortListe.lastElementChild, l.id);
            }
            felt.value = "";
            felt.focus();
            opdater();
        };
        document.querySelector(`[data-tilfoej="${l.id}"]`).addEventListener("click", tilfoej);
        felt.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                tilfoej();
            }
        });
    });
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        /*---- Et ord, hun har skrevet i feltet uden at trykke "Tilføj", kommer også med ----*/
        boble.lister.forEach((l) => {
            const rest = document.querySelector(`#nyt-ord-${l.id}`).value.trim();
            if (rest && !ord[l.id].some((o) => o.toLowerCase() === rest.toLowerCase())) ord[l.id].push(rest);
        });
        onNext({ lister: { ...ord } });
    });
}

/*---- type: "ordValg" - 3.2, når målgruppens egne ord findes (fra "Hvem kan du bedst hjælpe?"). Ordene står i to grupper: dem, hun har hørt, og de foreløbige bud (nystartede). En gruppe uden ord vises ikke. Hun trykker på de ord, hun vil bruge. "Spring over" går videre uden ord.
 * ctx.kort = [{ ord, kilde: "hoert" | "foreloebigt" }]
 * Svaret: { valgte: [ord], sprungetOver } ----*/
function showOrdValgBoble(boble, ctx, onNext, onExit) {
    const foer = new Set(ctx.prefill?.valgte || []);
    const kort = ctx.kort || [];
    const gruppe = (titel, liste) => (liste.length
        ? `<h3 class="section-subheading hvem-felt-label">${titel}</h3><div class="keyword-list">${liste.map((o) => chipHtml(o.ord, foer.has(o.ord))).join("")}</div>`
        : "");
    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        ${gruppe(boble.gruppeHoert, kort.filter((o) => o.kilde !== "foreloebigt"))}
        ${gruppe(boble.gruppeForeloebige, kort.filter((o) => o.kilde === "foreloebigt"))}
        ${boble.hjaelpelinje ? `<p class="hvem-hjaelpelinje">${boble.hjaelpelinje}</p>` : ""}
        ${footerHtml(boble)}
    `;
    const spring = `<button type="button" class="btn btn--regular btn--outline-green" data-spring-over>${boble.springOver.tekst}</button>`;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: spring + nextButtonHtml(boble) }, onExit);

    const chips = [...document.querySelectorAll("[data-ord]")];
    const valgte = () => chips.filter((c) => c.getAttribute("aria-pressed") === "true").map((c) => c.dataset.ord);
    const next = document.querySelector("#next-button");
    const opdater = () => { next.disabled = valgte().length === 0; };
    chips.forEach((c) => c.addEventListener("click", () => {
        c.setAttribute("aria-pressed", String(c.getAttribute("aria-pressed") !== "true"));
        opdater();
    }));
    opdater();

    next.addEventListener("click", () => onNext({ valgte: valgte() }));
    document.querySelector("[data-spring-over]").addEventListener("click", () => onNext({ valgte: valgte(), sprungetOver: true }));
}

/*---- type: "fagsprog" - 3.3. Ét valg; svaret står lige under det kort, hun trykkede på. Under valgene et valgfrit felt. "Videre" kræver et valg; "Spring over" går videre uden at gemme noget.
 * Svaret: { optionId, forklaring, sprungetOver } ----*/
function showFagsprogBoble(boble, ctx, onNext, onExit) {
    let valgt = boble.options.find((o) => o.id === ctx.prefill?.valgt) || null;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="choice-list">${boble.options.map((o) => kortHtml(o, o === valgt)).join("")}</div>
        <div id="fagsprog-respons"></div>
        <label class="section-subheading hvem-felt-label" for="fagord-felt">${boble.feltLabel}</label>
        <p class="hvem-hjaelpelinje hvem-felt-hjaelp">${boble.feltValgfri}</p>
        <textarea id="fagord-felt" class="text-input" rows="2">${escapeHtml(ctx.prefill?.forklaring || "")}</textarea>
        ${footerHtml(boble)}
    `;
    const spring = `<button type="button" class="btn btn--regular btn--outline-green" data-spring-over>${boble.springOver.tekst}</button>`;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: spring + videreKnapHtml(boble.nextButtonText, "fagsprog-forklaring", SMAA_TEKSTER.fagsprogKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const respons = document.querySelector("#fagsprog-respons");
    const felt = document.querySelector("#fagord-felt");
    const kort = [...document.querySelectorAll("[data-option-id]")];

    const vaelg = (knap) => {
        valgt = boble.options.find((o) => o.id === knap.dataset.optionId);
        kort.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
        knap.after(respons);
        respons.innerHTML = `<div class="panel" role="status"><p>${valgt.response}</p></div>`;
        laasKnap(next, false);
    };
    kort.forEach((knap) => knap.addEventListener("click", () => vaelg(knap)));
    laasKnap(next, !valgt, "fagsprog-forklaring");
    if (valgt) vaelg(kort.find((k) => k.dataset.optionId === valgt.id));

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        onNext({ optionId: valgt.id, forklaring: felt.value.trim() });
    });
    document.querySelector("[data-spring-over]").addEventListener("click", () => onNext({ optionId: valgt?.id ?? null, forklaring: felt.value.trim(), sprungetOver: true }));
}

/*---- type: "invitation" - 3.4. Tre eksempler (eller "Ingen af dem"); det valgte sættes ind i feltet "Sådan inviterer jeg", så hun kan rette i det - men kun hvis feltet er tomt eller stadig er et uændret eksempel, så hendes egen tekst aldrig overskrives. Derefter tjeklisten med sælger-agtige udtryk (js/components/tjekliste.js, uden mail-knap).
 * Svaret: { valgtEksempel, egenSaetning, saelgerUdtryk: [punkt-id], sprungetOver } ----*/
function showInvitationBoble(boble, ctx, onNext, onExit) {
    const eksempler = [...(ctx.invitationer || []), { id: "ingen", text: boble.ingenAfDem }];
    let valgt = ctx.prefill?.valgtEksempel ?? null;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="choice-list">${eksempler.map((e) => kortHtml(e, e.id === valgt)).join("")}</div>
        <label class="section-subheading hvem-felt-label" for="invitation-felt">${boble.feltLabel}</label>
        <p class="hvem-hjaelpelinje hvem-felt-hjaelp" id="invitation-hjaelp">${boble.feltHjaelp}</p>
        <textarea id="invitation-felt" class="text-input" rows="2" aria-describedby="invitation-hjaelp">${escapeHtml(ctx.prefill?.egenSaetning || "")}</textarea>
        <div id="tjekliste-container" class="lyder-tjekliste"></div>
        <p class="hvem-hjaelpelinje">${boble.efterLinje}</p>
        ${footerHtml(boble)}
    `;
    const spring = `<button type="button" class="btn btn--regular btn--outline-green" data-spring-over>${boble.springOver.tekst}</button>`;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: spring + nextButtonHtml(boble) }, onExit);

    const felt = document.querySelector("#invitation-felt");
    const kort = [...document.querySelectorAll("[data-option-id]")];
    const eksempelTekster = (ctx.invitationer || []).map((e) => e.text);

    kort.forEach((knap) => knap.addEventListener("click", () => {
        valgt = knap.dataset.optionId;
        kort.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
        const eksempel = ctx.invitationer.find((e) => e.id === valgt);
        const uroert = !felt.value.trim() || eksempelTekster.includes(felt.value.trim());
        if (eksempel && uroert) felt.value = eksempel.text;
        if (eksempel) felt.focus();
    }));

    const tjekliste = renderTjekliste(document.querySelector("#tjekliste-container"), {
        gemNoegle: boble.tjekliste.gemNoegle,
        punkter: ctx.tjeklistePunkter || [],
        titel: boble.tjekliste.titel,
        intro: boble.tjekliste.intro,
        mailKnap: false
    });

    const svar = (sprungetOver) => ({ valgtEksempel: valgt, egenSaetning: felt.value.trim(), saelgerUdtryk: tjekliste.afkrydsede(), sprungetOver });
    document.querySelector("#next-button").addEventListener("click", () => onNext(svar(false)));
    document.querySelector("[data-spring-over]").addEventListener("click", () => onNext(svar(true)));
}

/*---- Modul 4 ----*/

/*---- type: "situationer" - 4.2. Vælg `antal` (to) situationer. Linket "Jeg vil hellere nøjes med én" gør, at én er nok (og højst én kan vælges). Prøver hun at vælge flere end tilladt, sker der ikke noget.
 * Svaret: { valgte: [situation-id], nojesMedEn } ----*/
function showSituationerBoble(boble, ctx, onNext, onExit) {
    const situationer = ctx.situationer || [];
    const valgte = new Set((ctx.prefill?.valgte || []).filter((id) => situationer.some((s) => s.id === id)));
    let nojes = Boolean(ctx.prefill?.nojesMedEn);
    const maks = () => (nojes ? 1 : boble.antal);

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="choice-list">${situationer.map((s) => kortHtml({ id: s.id, text: s.titel }, valgte.has(s.id))).join("")}</div>
        <p><button type="button" class="hvem-spring-over" id="nojes-link" aria-pressed="${nojes}">${boble.nojesLink}</button></p>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "situationer-forklaring", SMAA_TEKSTER.situationerKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const kort = [...document.querySelectorAll("[data-option-id]")];
    const opdater = () => {
        kort.forEach((k) => k.setAttribute("aria-pressed", String(valgte.has(k.dataset.optionId))));
        laasKnap(next, valgte.size !== maks(), "situationer-forklaring");
    };

    kort.forEach((knap) => knap.addEventListener("click", () => {
        const id = knap.dataset.optionId;
        if (valgte.has(id)) valgte.delete(id);
        else if (valgte.size < maks()) valgte.add(id);
        /*---- Efter "nøjes med én" skifter et nyt valg den valgte ud, så hun ikke skal fravælge først ----*/
        else if (maks() === 1) {
            valgte.clear();
            valgte.add(id);
        }
        opdater();
    }));

    /*---- Linket kan slås til og fra. Slås det til med to valgt, beholdes kun det første ----*/
    const nojesLink = document.querySelector("#nojes-link");
    nojesLink.addEventListener("click", () => {
        nojes = !nojes;
        nojesLink.setAttribute("aria-pressed", String(nojes));
        if (nojes && valgte.size > 1) {
            const foerste = [...valgte][0];
            valgte.clear();
            valgte.add(foerste);
        }
        opdater();
    });
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        onNext({ valgte: situationer.filter((s) => valgte.has(s.id)).map((s) => s.id), nojesMedEn: nojes });
    });
}

/*---- type: "kunneDuHoere" - 4.4. Hendes tekster side om side (én eller to). "Ja, det er mig" → "Lad os læse højt". "Den lyder ikke helt som mig" → (ved to tekster: hvilken?) og så "Skriv den om" (til situationens 4.3 og tilbage hertil) eller "Jeg tager den med" (bliver forslaget øverst i 5.2).
 * Svaret: { valg: "ja" | "ikkeHelt", situation, handling: "skrivOm" | "tagMed" } ----*/
function showKunneDuHoereBoble(boble, ctx, onNext, onExit) {
    const tekster = ctx.tekster || [];
    const to = tekster.length > 1;
    let valg = ctx.prefill?.valg ?? null;
    let situation = to ? (ctx.prefill?.situation ?? null) : (tekster[0]?.id ?? null);

    const teksterHtml = `
        <div class="${to ? "lyder-side-om-side" : ""}">
            ${tekster.map((t) => `
                <article class="hvem-samlingskort">
                    <h3 class="section-subheading">${t.titel}</h3>
                    <p>${brugerTekstHtml(t.tekst)}</p>
                </article>`).join("")}
        </div>`;
    const options = boble.options.map((o) => ({ ...o, text: to && o.textTo ? o.textTo : o.text }));

    const bodyHtml = `
        ${headerHtml({ ...boble, paragraphs: [...boble.paragraphs, to ? boble.spoergsmaalTo : boble.spoergsmaalEn] }, { ...ctx, foerTekst: teksterHtml })}
        <div class="choice-list">${options.map((o) => kortHtml(o, o.id === valg)).join("")}</div>
        <div id="hoere-respons"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "hoere-forklaring", SMAA_TEKSTER.kunneDuHoereKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const respons = document.querySelector("#hoere-respons");
    const kort = [...document.querySelectorAll("[data-option-id]")];

    /*---- De to knapper, når hun ved, hvilken tekst det gælder ----*/
    const handlingHtml = () => `
        <p>${boble.ikkeHeltSpoergsmaal}</p>
        <div class="section-cta section-cta--column">
            <button type="button" class="btn btn--regular btn--outline-green" data-hoere="skrivOm">${boble.skrivOmKnap}</button>
            <button type="button" class="btn btn--regular btn--solid-omraade" data-hoere="tagMed">${boble.tagMedKnap}</button>
        </div>`;
    const bindHandling = (slot) => slot.querySelectorAll("[data-hoere]").forEach((knap) => {
        knap.addEventListener("click", () => onNext({ valg: "ikkeHelt", situation, handling: knap.dataset.hoere }));
    });

    const vis = (knap) => {
        valg = knap.dataset.optionId;
        const option = options.find((o) => o.id === valg);
        kort.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
        knap.after(respons);

        if (valg === "ja") {
            respons.innerHTML = `<div class="panel" role="status"><p>${option.response}</p></div>`;
            next.hidden = false;
            laasKnap(next, false);
            return;
        }

        /*---- "Ikke helt": de to valg står i svaret, så hovedknappen skjules ----*/
        next.hidden = true;
        const hvilken = to
            ? `<p>${boble.hvilkenSpoergsmaal}</p>
               <div class="keyword-list">${tekster.map((t) => `<button type="button" class="keyword-chip ord-chip" data-hvilken="${t.id}" aria-pressed="${t.id === situation}">${t.titel}</button>`).join("")}</div>`
            : "";
        respons.innerHTML = `
            <div class="panel" role="status"><p>${option.response}</p></div>
            ${hvilken}
            <div id="hoere-handling"></div>`;

        const handling = respons.querySelector("#hoere-handling");
        if (!to || situation) {
            handling.innerHTML = handlingHtml();
            bindHandling(handling);
        }
        respons.querySelectorAll("[data-hvilken]").forEach((chip) => chip.addEventListener("click", () => {
            situation = chip.dataset.hvilken;
            respons.querySelectorAll("[data-hvilken]").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
            handling.innerHTML = handlingHtml();
            bindHandling(handling);
        }));
    };

    kort.forEach((knap) => knap.addEventListener("click", () => vis(knap)));
    laasKnap(next, true, "hoere-forklaring");
    if (valg) vis(kort.find((k) => k.dataset.optionId === valg));

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        onNext({ valg: "ja", situation: null });
    });
}

/*---- Modul 5 ----*/

/*---- Et kort uddrag af en tekst (til valgene i 5.2) ----*/
function uddrag(tekst, laengde = 90) {
    const ren = String(tekst || "").replace(/\s+/g, " ").trim();
    return ren.length > laengde ? `${ren.slice(0, laengde).trim()} …` : ren;
}

/*---- type: "vaelgTekst" - 5.2. Kun de tekster, der findes (motoren har valgt og sorteret dem i ctx.valg). En tekst fra rummet viser et kort uddrag under navnet. "Jeg skriver en lille prøvetekst" folder et felt ud med startsætningen "Hos mig …".
 * Svaret: { valgId, kilde, tekst, nyTekst } ----*/
function showVaelgTekstBoble(boble, ctx, onNext, onExit) {
    const valg = ctx.valg || [];
    let valgt = valg.find((v) => v.id === ctx.prefill?.valgId)?.id ?? null;

    const kortTekst = (v) => `${v.text}${v.tekst ? `<span class="lyder-uddrag">${escapeHtml(uddrag(v.tekst))}</span>` : ""}`;
    const kort = valg.map((v) => `
        ${v.forslag ? `<p class="hvem-hjaelpelinje lyder-forslag-label">${v.forslagLabel}</p>` : ""}
        ${kortHtml({ id: v.id, text: kortTekst(v) }, v.id === valgt)}
        ${v.linje ? `<p class="hvem-hjaelpelinje" data-linje-for="${v.id}" hidden>${v.linje}</p>` : ""}`).join("");

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="choice-list">${kort}</div>
        <div id="ny-tekst" hidden>
            <label class="section-subheading hvem-felt-label" for="ny-tekst-felt">${boble.nyFeltLabel}</label>
            ${ctx.nystartet ? `<p class="hvem-hjaelpelinje hvem-felt-hjaelp">${boble.nyNystartetLinje}</p>` : ""}
            <textarea id="ny-tekst-felt" class="text-input" rows="4" placeholder="${escapeHtml(boble.nyStartsaetning)}">${escapeHtml(ctx.prefill?.nyTekst || "")}</textarea>
        </div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "vaelg-tekst-forklaring", SMAA_TEKSTER.vaelgTekstKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const nyBlok = document.querySelector("#ny-tekst");
    const nyFelt = document.querySelector("#ny-tekst-felt");
    const knapper = [...document.querySelectorAll("[data-option-id]")];
    const startTekst = startsaetningTilFelt(boble.nyStartsaetning);
    const nyTekst = () => (nyFelt.value.trim() === startTekst.trim() ? "" : nyFelt.value.trim());

    const opdater = () => {
        nyBlok.hidden = valgt !== "ny";
        document.querySelectorAll("[data-linje-for]").forEach((l) => { l.hidden = l.dataset.linjeFor !== valgt; });
        laasKnap(next, !valgt || (valgt === "ny" && !nyTekst()), "vaelg-tekst-forklaring");
    };

    knapper.forEach((knap) => knap.addEventListener("click", () => {
        valgt = knap.dataset.optionId;
        knapper.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
        opdater();
        if (valgt === "ny") {
            knap.after(nyBlok);
            nyFelt.focus();
        }
    }));
    /*---- Startsætningen sættes ind, når hun klikker i det tomme felt (som i Hvem er du) ----*/
    nyFelt.addEventListener("focus", () => {
        if (nyFelt.value.trim()) return;
        nyFelt.value = startTekst;
        nyFelt.setSelectionRange(nyFelt.value.length, nyFelt.value.length);
    });
    nyFelt.addEventListener("input", opdater);
    if (valgt === "ny") knapper.find((k) => k.dataset.optionId === "ny")?.after(nyBlok);
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        const v = valg.find((x) => x.id === valgt);
        onNext({ valgId: v.id, kilde: v.kilde, tekst: v.ny ? nyTekst() : v.tekst, nyTekst: nyTekst() });
    });
}

/*---- type: "hoejtlaesning" - 5.3. Teksten stort (eller "Find din tekst frem"), tre spørgsmål med "Ja / Ikke helt" og et svar, når alle er besvaret. Ved et "Ikke helt" vises "Justér teksten" (<details>, samme fold-ud som "Se et eksempel"): et felt med teksten (eller tomt, hvis den står et andet sted), hendes ord i lille skrift og "Jeg har læst den højt igen" → "Lyder den mere som dig nu?".
 * Svaret: { svar: { somMig, afslappet, staaInde }, justeretTekst, igen } ----*/
function showHoejtlaesningBoble(boble, ctx, onNext, onExit) {
    const foer = ctx.prefill || {};
    const svar = { ...(foer.svar || {}) };
    let igen = foer.igen || null;
    const j = boble.juster;

    const tekstHtml = ctx.tekst
        ? `<blockquote class="lyder-hoejt-tekst">${brugerTekstHtml(ctx.tekst)}</blockquote>`
        : `<p class="lyder-hoejt-tekst lyder-hoejt-tekst--udefra">${boble.udenTekst}</p>`;

    const spoergsmaalHtml = boble.spoergsmaal.map((s) => `
        <fieldset class="eftersyn-spoergsmaal">
            <legend>${s.fremhaevet ? `<strong>${s.tekst}</strong>` : s.tekst}</legend>
            <div class="eftersyn-knapper">${boble.svarMuligheder.map((m) => `<button type="button" class="keyword-chip ord-chip" data-sp="${s.id}" data-vaerdi="${m.id}" aria-pressed="${svar[s.id] === m.id}">${m.text}</button>`).join("")}</div>
        </fieldset>`).join("");

    const stemme = (ctx.stemmeLinjer || []).length
        ? `<div class="lyder-stemme-linjer">${ctx.stemmeLinjer.map((l) => `<p class="hvem-hjaelpelinje">${escapeHtml(l)}</p>`).join("")}</div>`
        : "";

    const justerHtml = `
        <details class="hvem-eksempel lyder-juster" id="juster" hidden${foer.justeretTekst ? " open" : ""}>
            <summary>${j.link}</summary>
            <div class="hvem-eksempel-indhold">
                <p>${j.tekst}</p>
                <label class="section-subheading hvem-felt-label" for="juster-felt">${ctx.fraRummet ? j.feltLabel : j.feltLabelUdefra}</label>
                <textarea id="juster-felt" class="text-input" rows="5">${escapeHtml(foer.justeretTekst || ctx.tekst || "")}</textarea>
                ${stemme}
                <p><button type="button" class="btn btn--slim btn--outline-green" id="laest-igen">${j.igenKnap}</button></p>
                <div id="igen-blok" ${igen ? "" : "hidden"}>
                    <p>${j.igenSpoergsmaal}</p>
                    <div class="eftersyn-knapper">${j.igenValg.map((v) => `<button type="button" class="keyword-chip ord-chip" data-igen="${v.id}" aria-pressed="${igen === v.id}">${v.text}</button>`).join("")}</div>
                    <div id="igen-respons" role="status"></div>
                </div>
            </div>
        </details>`;

    const bodyHtml = `
        ${headerHtml(boble, { ...ctx, foerTekst: tekstHtml })}
        ${spoergsmaalHtml}
        <div id="hoejt-respons" role="status"></div>
        ${justerHtml}
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: videreKnapHtml(boble.nextButtonText, "hoejt-forklaring", SMAA_TEKSTER.hoejtlaesningKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const respons = document.querySelector("#hoejt-respons");
    const juster = document.querySelector("#juster");
    const r = boble.responser;

    const opdater = () => {
        const alle = boble.spoergsmaal.every((s) => svar[s.id]);
        laasKnap(next, !alle, "hoejt-forklaring");
        const nogetIkkeHelt = Object.values(svar).includes("ikkeHelt");
        juster.hidden = !nogetIkkeHelt;
        if (!alle) {
            respons.innerHTML = "";
            return;
        }
        const tekst = svar.staaInde === "ikkeHelt" ? r.staaIkkeInde : (nogetIkkeHelt ? r.noget : r.alleJa);
        respons.innerHTML = `<div class="panel"><p>${tekst}</p></div>`;
    };

    document.querySelectorAll("[data-sp]").forEach((knap) => knap.addEventListener("click", () => {
        svar[knap.dataset.sp] = knap.dataset.vaerdi;
        document.querySelectorAll(`[data-sp="${knap.dataset.sp}"]`).forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
        opdater();
    }));

    const visIgen = () => {
        const v = j.igenValg.find((x) => x.id === igen);
        document.querySelector("#igen-respons").innerHTML = v ? `<div class="panel"><p>${v.response}</p></div>` : "";
    };
    document.querySelector("#laest-igen").addEventListener("click", () => {
        document.querySelector("#igen-blok").hidden = false;
        document.querySelector("[data-igen]").focus();
    });
    document.querySelectorAll("[data-igen]").forEach((knap) => knap.addEventListener("click", () => {
        igen = knap.dataset.igen;
        document.querySelectorAll("[data-igen]").forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
        visIgen();
    }));
    visIgen();
    opdater();

    next.addEventListener("click", () => {
        if (erLaast(next)) return;
        const justeret = juster.hidden ? "" : document.querySelector("#juster-felt").value.trim();
        onNext({ svar: { ...svar }, justeretTekst: justeret, igen: justeret ? igen : null });
    });
}

/*---- type: "lyderSomStemmen" - 5.4. Teksten og hendes stemme side om side (under hinanden på smal skærm) og så et almindeligt valg (Hvem er du's choice-skærm). Uden ord fra Modul 2 står hendes beskrivelse fra eftersynet ----*/
function showLyderSomStemmenBoble(boble, ctx, onNext, onExit) {
    const stemme = (ctx.stemmeLinjer || []).length
        ? `<ul>${ctx.stemmeLinjer.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>`
        : (ctx.beskrivelse ? `<p>${brugerTekstHtml(ctx.beskrivelse)}</p>` : "");
    const stemmeLabel = (ctx.stemmeLinjer || []).length ? boble.stemmeLabel : boble.beskrivelseLabel;

    const kort = [
        ctx.tekst ? `<article class="hvem-samlingskort"><p>${brugerTekstHtml(ctx.tekst)}</p></article>` : "",
        stemme ? `<article class="hvem-samlingskort"><h3 class="section-subheading">${stemmeLabel}</h3>${stemme}</article>` : ""
    ].filter(Boolean);
    const foerTekst = kort.length ? `<div class="${kort.length > 1 ? "lyder-side-om-side" : ""}">${kort.join("")}</div>` : "";

    showChoiceBoble(boble, { ...ctx, foerTekst }, onNext, onExit);
}

/*---- Modul 6 ----*/

/*---- type: "opsamling" - 6.1. Første afsnit, hendes arbejde i en lille boks (ctx.recap fra motoren) og så resten af teksten ----*/
function showOpsamlingBoble(boble, ctx, onNext, onExit) {
    const boks = ctx.recap?.length ? `<div class="panel hvem-recap-boks">${recapHtml(ctx.recap)}</div>` : "";
    const bodyHtml = `
        ${headerHtml(boble, { ...ctx, recap: [] })}
        ${boks}
        <div class="section-body">${boble.efterOpsamling.map((p) => `<p>${p}</p>`).join("")}</div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);
    document.querySelector("#next-button").addEventListener("click", () => onNext({}));
}

/*---- Kopierer en tekst til udklipsholderen. Returnerer true, hvis det lykkedes ----*/
async function kopier(tekst) {
    try {
        await navigator.clipboard.writeText(tekst);
        return true;
    } catch {
        return false;
    }
}

/*---- type: "toneBrief" - 6.2. Huskesedlen øverst (fire felter + den faste "Husk"-linje), hele briefen i en fold-ud (fem felter; i "Sådan lyder jeg" vælger hun tekstprøven). Alt kan rettes. Tomme felter viser "Kan skrives ind senere" i gråt, ikke en fejl. "Kopiér huskesedlen", "Kopiér hele briefen" og "Gem" står under briefen.
 * Svaret: { huskeseddel: { lyder, retning, bruger, undgaar }, karakter, retning, sprog, saadanIkkeSaadan, tekstproeve, tekstproeveId } ----*/
function showToneBriefBoble(boble, ctx, onNext, onExit) {
    const brief = ctx.brief || {};
    const valg = brief.tekstproeveValg || [];
    let tekstproeveId = brief.tekstproeveId ?? null;
    const tom = escapeHtml(boble.tom);
    const raekker = (tekst) => Math.min(Math.max(String(tekst || "").split("\n").length + 1, 2), 8);

    const huskeseddel = boble.huskeseddel.map((h) => (h.id === "husk"
        ? `<div class="lyder-husk-linje"><p class="lyder-husk-label">${h.label}</p><p>${brugerTekstHtml(ctx.huskLinje)}</p></div>`
        : `<label class="hvem-felt-label lyder-husk-label" for="husk-${h.id}">${h.label}</label>
           <input type="text" id="husk-${h.id}" class="text-input" placeholder="${tom}" value="${escapeHtml(brief.huskeseddel?.[h.id] || "")}">`)).join("");

    const tekstproeveVaelger = valg.length > 1
        ? `<p class="hvem-hjaelpelinje">${boble.tekstproeveValg}</p>
           <div class="keyword-list">${valg.map((v) => `<button type="button" class="keyword-chip ord-chip" data-proeve-valg="${v.id}" aria-pressed="${v.id === tekstproeveId}">${escapeHtml(v.label)}</button>`).join("")}</div>`
        : "";

    const dele = boble.dele.map((d) => `
        <label class="section-subheading hvem-felt-label" for="brief-${d.id}">${d.label}</label>
        ${d.id === "tekstproeve" ? tekstproeveVaelger : ""}
        <textarea id="brief-${d.id}" class="text-input" rows="${raekker(brief[d.id])}" placeholder="${tom}">${escapeHtml(brief[d.id] || "")}</textarea>`).join("");

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <section class="lyder-huskeseddel" aria-labelledby="huskeseddel-titel">
            <h3 class="section-subheading" id="huskeseddel-titel">${boble.huskeseddelTitel}</h3>
            <div class="hvem-felter">${huskeseddel}</div>
        </section>
        <details class="lyder-brief">
            <summary>${boble.heleBriefen}</summary>
            <div class="hvem-felter">${dele}</div>
        </details>
        <p class="hvem-hjaelpelinje">${boble.efterLinje}</p>
        <div class="lyder-brief-knapper">
            <button type="button" class="btn btn--slim btn--outline-green" data-kopier="huskeseddel">${boble.kopierHuskeseddel}</button>
            <button type="button" class="btn btn--slim btn--outline-green" data-kopier="brief">${boble.kopierBrief}</button>
            <button type="button" class="btn btn--slim btn--outline-green" id="gem-brief">${boble.gemKnap}</button>
        </div>
        <p class="hvem-hjaelpelinje lyder-besked" id="brief-status" role="status"></p>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    const status = document.querySelector("#brief-status");
    const vaerdi = (id) => document.querySelector(`#${id}`).value.trim();
    const svarNu = () => ({
        huskeseddel: { lyder: vaerdi("husk-lyder"), retning: vaerdi("husk-retning"), bruger: vaerdi("husk-bruger"), undgaar: vaerdi("husk-undgaar") },
        karakter: vaerdi("brief-karakter"),
        retning: vaerdi("brief-retning"),
        sprog: vaerdi("brief-sprog"),
        saadanIkkeSaadan: vaerdi("brief-saadanIkkeSaadan"),
        tekstproeve: vaerdi("brief-tekstproeve"),
        tekstproeveId
    });

    /*---- Valget af tekstprøve skriver teksten ind i feltet (hun kan stadig rette i den) ----*/
    document.querySelectorAll("[data-proeve-valg]").forEach((chip) => chip.addEventListener("click", () => {
        tekstproeveId = chip.dataset.proeveValg;
        document.querySelectorAll("[data-proeve-valg]").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        const felt = document.querySelector("#brief-tekstproeve");
        felt.value = valg.find((v) => v.id === tekstproeveId)?.tekst || "";
        felt.rows = raekker(felt.value);
    }));

    /*---- Den kopierede tekst er ren tekst med overskrifter. Tomme dele står som "Kan skrives ind senere" ----*/
    const huskeseddelTekst = () => {
        const s = svarNu();
        const linjer = boble.huskeseddel.map((h) => `${h.label}: ${h.id === "husk" ? ctx.huskLinje.replace(/\n/g, " ") : (s.huskeseddel[h.id] || boble.tom)}`);
        return [boble.huskeseddelTitel, ...linjer].join("\n");
    };
    const briefTekst = () => {
        const s = svarNu();
        const dele = boble.dele.map((d) => `${d.label}:\n${s[d.id] || boble.tom}`);
        return [boble.heading, "", huskeseddelTekst(), "", ...dele.flatMap((d) => [d, ""])].join("\n").trim();
    };
    document.querySelectorAll("[data-kopier]").forEach((knap) => knap.addEventListener("click", async () => {
        const ok = await kopier(knap.dataset.kopier === "huskeseddel" ? huskeseddelTekst() : briefTekst());
        status.textContent = ok ? boble.kopieret : boble.ikkeKopieret;
    }));

    document.querySelector("#gem-brief").addEventListener("click", async () => {
        await ctx.gemBrief(svarNu());
        status.textContent = boble.gemt;
    });

    document.querySelector("#next-button").addEventListener("click", () => onNext(svarNu()));
}

/*---- type: "stemmeTjekliste" - 6.3. Tjeklisten "Det kan jeg bruge nu" (js/components/tjekliste.js) med kun de dele, hun har arbejdet med, afkrydset på forhånd ud fra hendes svar (ctx.forvalgt). Under den: "Det har du ikke arbejdet med endnu" (ikke afkrydsbar). Svaret under skifter, mens hun krydser af.
 * Svaret: { afkrydsede: [del-id] } ----*/
function showStemmeTjeklisteBoble(boble, ctx, onNext, onExit) {
    const ikke = ctx.ikkeArbejdet || [];
    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div id="tjekliste-container" class="lyder-tjekliste"></div>
        ${ikke.length ? `
            <section class="lyder-ikke-arbejdet">
                <h3 class="section-subheading">${boble.ikkeArbejdetTitel}</h3>
                <ul>${ikke.map((t) => `<li>${t}</li>`).join("")}</ul>
                <p class="hvem-hjaelpelinje">${boble.ikkeArbejdetLinje}</p>
            </section>` : ""}
        <div id="tjekliste-respons" role="status"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    const punkter = ctx.punkter || [];
    const respons = document.querySelector("#tjekliste-respons");
    const visRespons = (afkrydsede) => {
        const klar = afkrydsede.length === punkter.length && !ikke.length;
        const tekster = [klar ? boble.responser.klar : boble.responser.vendeTilbage, ctx.nystartet ? boble.responser.nystartet : ""].filter(Boolean);
        respons.innerHTML = `<div class="panel">${tekster.map((t) => `<p>${t}</p>`).join("")}</div>`;
    };

    const liste = renderTjekliste(document.querySelector("#tjekliste-container"), {
        gemNoegle: ctx.gemNoegle,
        punkter,
        titel: boble.tjeklisteTitel,
        forvalgt: ctx.forvalgt || [],
        onAendring: visRespons,
        mailAfsender: boble.mailAfsender,
        mailKnap: true
    });
    visRespons(liste.afkrydsede());

    document.querySelector("#next-button").addEventListener("click", () => onNext({ afkrydsede: liste.afkrydsede() }));
}

/*---- type: "biografi" - 6.4. Hun vælger en startsætning (eller "Jeg skriver selv min start"), og den sættes ind i feltet - men kun hvis feltet er tomt eller kun indeholder en anden startsætning, så hendes egen tekst aldrig overskrives. "Med i min biografi" slås til, første gang hun skriver noget. Hele øvelsen er valgfri ("Spring over").
 * Svaret: { startsaetning, toLinjer, medIBiografi, sprungetOver } ----*/
function showBiografiBoble(boble, ctx, onNext, onExit) {
    const foer = ctx.prefill || {};
    const starter = ctx.startsaetninger || [];
    let start = foer.startsaetning ?? null;
    let med = foer.medIBiografi ?? null;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="keyword-list" aria-label="Startsætninger">${starter.map((s) => `<button type="button" class="keyword-chip ord-chip" data-start="${s.id}" aria-pressed="${s.id === start}">${s.tekst}</button>`).join("")}</div>
        <label class="section-subheading hvem-felt-label" for="bio-felt">${boble.feltLabel}</label>
        <textarea id="bio-felt" class="text-input" rows="2">${escapeHtml(foer.toLinjer || "")}</textarea>
        <p><button type="button" class="keyword-chip ord-chip" id="med-knap" aria-pressed="${Boolean(med)}">${boble.medKnap}</button></p>
        ${ctx.ordLinje ? `<p class="hvem-hjaelpelinje">${escapeHtml(ctx.ordLinje)}</p>` : ""}
        ${footerHtml(boble)}
    `;
    const spring = `<button type="button" class="btn btn--regular btn--outline-green" data-spring-over>${boble.springOver.tekst}</button>`;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: spring + nextButtonHtml(boble) }, onExit);

    const felt = document.querySelector("#bio-felt");
    const medKnap = document.querySelector("#med-knap");
    const startTekster = starter.filter((s) => !s.egen).map((s) => startsaetningTilFelt(s.tekst).trim());
    const kunStart = () => !felt.value.trim() || startTekster.includes(felt.value.trim());
    const tekstNu = () => (kunStart() ? "" : felt.value.trim());

    document.querySelectorAll("[data-start]").forEach((chip) => chip.addEventListener("click", () => {
        start = chip.dataset.start;
        document.querySelectorAll("[data-start]").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        const valgt = starter.find((s) => s.id === start);
        if (kunStart()) felt.value = valgt.egen ? "" : startsaetningTilFelt(valgt.tekst);
        felt.focus();
        felt.setSelectionRange(felt.value.length, felt.value.length);
    }));

    medKnap.addEventListener("click", () => {
        med = medKnap.getAttribute("aria-pressed") !== "true";
        medKnap.setAttribute("aria-pressed", String(med));
    });
    /*---- Første gang hun skriver noget, slås "Med i min biografi" til - medmindre hun selv har slået den fra ----*/
    felt.addEventListener("input", () => {
        if (med === null && tekstNu()) {
            med = true;
            medKnap.setAttribute("aria-pressed", "true");
        }
    });

    const svar = (sprungetOver) => ({ startsaetning: start, toLinjer: tekstNu(), medIBiografi: Boolean(med), sprungetOver });
    document.querySelector("#next-button").addEventListener("click", () => onNext(svar(false)));
    document.querySelector("[data-spring-over]").addEventListener("click", () => onNext(svar(true)));
}

/*---- type: "brandguide" - 6.5. Forhåndsvisning af del 04 · Stemme (huskeseddel, hele briefen, dato og en rolig markering af de dele, hun vil vende tilbage til eller ikke har arbejdet med), hvordan den bruges, og "Gem i min brandguide". "Videre" kommer frem, når hun har gemt (eller hvis den er gemt før) - som i Hvem er du ----*/
function showBrandguideBoble(boble, ctx, onNext, onExit) {
    const d = boble.del;
    const del04 = ctx.del04 || { huskeseddel: [], dele: [], vendeTilbage: [], ikkeArbejdet: [] };
    const tom = `<span class="hvem-daempet">${boble.tom}</span>`;
    const linje = (l) => `<p><strong>${l.label}:</strong> ${l.tekst ? brugerTekstHtml(l.tekst) : tom}</p>`;
    const markering = (titel, liste) => (liste.length
        ? `<div class="lyder-markering"><p class="hvem-status">${titel}</p><ul>${liste.map((t) => `<li>${t}</li>`).join("")}</ul></div>`
        : "");
    const punkter = ctx.nystartet ? boble.brug.punkterNystartet : boble.brug.punkter;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <section class="hvem-brandguide" aria-label="${d.titel}">
            <h3 class="section-subheading hvem-brandguide-titel">${d.titel}</h3>
            <article class="hvem-samlingskort">${del04.huskeseddel.map(linje).join("")}</article>
            <div class="hvem-samling">${del04.dele.map((l) => `
                <article class="hvem-samlingskort">
                    <h3 class="section-subheading">${l.label}</h3>
                    <p>${l.tekst ? brugerTekstHtml(l.tekst) : tom}</p>
                </article>`).join("")}</div>
            ${markering(d.vendeTilbage, del04.vendeTilbage)}
            ${markering(d.ikkeArbejdet, del04.ikkeArbejdet)}
            <p class="hvem-hjaelpelinje" id="brandguide-dato">${d.dato}: ${formatDato(ctx.dato || new Date().toISOString())}</p>
        </section>
        <div class="section-body">
            <p>${boble.brug.intro}</p>
            <ul>${punkter.map((p) => `<li>${p}</li>`).join("")}</ul>
        </div>
        <p><button type="button" id="gem-brandguide" class="btn btn--regular btn--solid-omraade">${boble.gemKnap}</button></p>
        <div id="brandguide-status" role="status"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    const next = document.querySelector("#next-button");
    next.hidden = !ctx.dato;

    const gemKnap = document.querySelector("#gem-brandguide");
    gemKnap.addEventListener("click", async () => {
        gemKnap.disabled = true;
        const { ok, dato } = await ctx.gemBrandguide();
        document.querySelector("#brandguide-status").innerHTML = `<div class="panel"><p>${ok ? boble.gemt : boble.ikkeGemt}</p></div>`;
        document.querySelector("#brandguide-dato").textContent = `${d.dato}: ${formatDato(dato)}`;
        gemKnap.disabled = false;
        next.hidden = false;
        next.focus();
    });

    next.addEventListener("click", () => onNext({}));
}

/*---- type: "videre" - 6.6. De andre rum om branding (Hvem er du kun, hvis hun ikke har været der), hvor meget der ligger i idé-banken (kun når der ligger noget) og "Tilbage til Branding" ----*/
function showVidereBoble(boble, ctx, onNext, onExit) {
    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <ul class="lyder-videre">${(ctx.rum || []).map((r) => `<li><strong>${r.navn}</strong> – ${r.tekst}</li>`).join("")}</ul>
        <div class="section-body">
            <p>${boble.efterRum}</p>
            <p id="videre-idebank" hidden></p>
        </div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    hentIdeer().then((ideer) => {
        if (!ideer.length) return;
        const linje = document.querySelector("#videre-idebank");
        linje.textContent = boble.ideBankLinje.replace("{antal}", ideer.length);
        linje.hidden = false;
    });

    document.querySelector("#next-button").addEventListener("click", () => onNext({}));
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
    haengerSammen: showHaengerSammenBoble,
    ordLister: showOrdListerBoble,
    ordValg: showOrdValgBoble,
    fagsprog: showFagsprogBoble,
    invitation: showInvitationBoble,
    situationer: showSituationerBoble,
    kunneDuHoere: showKunneDuHoereBoble,
    vaelgTekst: showVaelgTekstBoble,
    hoejtlaesning: showHoejtlaesningBoble,
    lyderSomStemmen: showLyderSomStemmenBoble,
    opsamling: showOpsamlingBoble,
    toneBrief: showToneBriefBoble,
    stemmeTjekliste: showStemmeTjeklisteBoble,
    biografi: showBiografiBoble,
    brandguide: showBrandguideBoble,
    videre: showVidereBoble
};

export { showWelcome, showExitConfirmation, setRumNavigation, setRumNavn };
