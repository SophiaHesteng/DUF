import { activateFocusTrap } from "./accessibility.js";
import { renderExitDoor as renderSharedExitDoor, bindExit } from "../components/exitDoor.js";
import { renderSeOgsaa } from "../components/seOgsaa.js";
import { SE_OGSAA_MAAL } from "../data/seOgsaaMaal.js";
import { rumRammeHtml, bindRumRamme } from "../components/rumRamme.js";
import { guideHtml } from "../components/guide.js";
import { RUM_NAVN, MARKERING, IDE_BANK_TEKSTER } from "../data/hvemErDu.js";

/*----------------------------------------------------------------------------
 * Skærmene i "Hvem er du som behandler?" (Branding).
 *
 * Én funktion pr. boble-type (RENDERERS nederst), samme opbygning som
 * js/engine/logoUi.js. Hver funktion får boblen (tekst fra
 * js/data/hvemErDu.js, tilpasset af motoren), `ctx` (tidligere svar, udfyldte
 * felter, små hjælpere fra motoren) og `onNext`, som den kalder med svaret.
 *
 * Brugerens egen tekst (opsamlinger, udfyldte felter) går altid gennem
 * escapeHtml(), så fx et "<" i et svar ikke bliver læst som kode. Tekster
 * fra datafilen må gerne indeholde <em> og <strong> og sættes ind, som de er.
 * ----------------------------------------------------------------------------
 */

const app = document.querySelector("#app");

const OMRAADE = { navn: "Branding", slug: "branding" };

function renderExitDoor() {
    return renderSharedExitDoor(`Gå ud af ${RUM_NAVN}`);
}

/*---- Sættes af HvemErDuEngine.start(): giver navigationslinjerne og "Tilbage" data fra historikken (js/engine/rumHistorik.js) ----*/
let rumNavigation = () => null;

function setRumNavigation(provider) {
    rumNavigation = provider;
}

function escapeHtml(tekst) {
    return String(tekst ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

/*---- Linjeskift i brugerens tekst bevares i opsamlingerne ----*/
function brugerTekstHtml(tekst) {
    return escapeHtml(tekst).replace(/\n/g, "<br>");
}

/*---- En startsætning som "Jeg begyndte, fordi …" sættes ind uden de tre prikker, så hun kan skrive videre ----*/
function startsaetningTilFelt(startsaetning) {
    return startsaetning.replace(/\s*…\s*$/, " ");
}

/*---- Opsamling af tidligere svar (fx hendes why øverst). `value` er én tekst, `values` en liste ----*/
function recapHtml(recap) {
    if (!recap?.length) return "";
    return `<dl class="compass-summary">${recap.map((item) => `
        <dt>${escapeHtml(item.label)}</dt>
        <dd>${item.values
            ? `<ul>${item.values.map((v) => `<li>${brugerTekstHtml(v)}</li>`).join("")}</ul>`
            : brugerTekstHtml(item.value)}</dd>`).join("")}</dl>`;
}

/*---- Fælles top: opsamling (øverst, jf. manuskriptets "vises øverst"), overskrift og brødtekst, lister, eksempler og den lille boks ----*/
function headerHtml(boble, ctx = {}) {
    const eksempler = boble.eksempler
        ? `<ul class="hvem-eksempler">${boble.eksempler.map((e) => `<li><strong>${e.navn}:</strong> <em>${e.tekst}</em></li>`).join("")}</ul>`
        : "";

    return `
        <h2 class="section-heading">${boble.heading}</h2>
        ${recapHtml(ctx.recap)}
        <div class="section-body">
            ${(boble.paragraphs || []).map((p) => `<p>${p}</p>`).join("")}
            ${boble.list ? `<ul>${boble.list.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}
            ${boble.afterList ? `<p>${boble.afterList}</p>` : ""}
            ${eksempler}
            ${boble.afterEksempler ? `<p>${boble.afterEksempler}</p>` : ""}
        </div>
        ${boble.boks ? `<div class="panel">${boble.boks.paragraphs.map((p) => `<p>${p}</p>`).join("")}</div>` : ""}
    `;
}

/*---- Fælles bund: guide-boble, idé-bank-hint og pladsen til Se også-skiltet (lige over knapperne) ----*/
function footerHtml(boble) {
    return `
        ${boble.guideLine ? guideHtml({ navn: boble.guideAvatar, citat: boble.guideLine }) : ""}
        ${boble.ideBank ? ideBankHtml(boble.ideBank) : ""}
        <div id="se-ogsaa-slot"></div>
    `;
}

/*---- Idé-bank-hint: en linje, et lille felt og en knap. Idéen gemmes med det samme (js/storage/ideBank.js via motoren), uafhængigt af boblens egne svar ----*/
function ideBankHtml(ideBank) {
    return `
        <div class="idebank-hint">
            <p>${ideBank.tekst}</p>
            <div class="idebank-raekke">
                <input type="text" id="idebank-felt" class="text-input" aria-label="${IDE_BANK_TEKSTER.feltLabel}">
                <button type="button" id="idebank-knap" class="btn btn--slim btn--outline-green">${IDE_BANK_TEKSTER.knap}</button>
            </div>
            <p class="idebank-status" id="idebank-status" role="status"></p>
        </div>
    `;
}

function bindIdeBank(ctx) {
    const knap = document.querySelector("#idebank-knap");
    if (!knap || !ctx.ideBank) return;

    knap.addEventListener("click", async () => {
        const felt = document.querySelector("#idebank-felt");
        if (!felt.value.trim()) return;
        const ok = await ctx.ideBank(felt.value);
        document.querySelector("#idebank-status").textContent = ok ? IDE_BANK_TEKSTER.gemt : IDE_BANK_TEKSTER.ikkeGemt;
        if (ok) felt.value = "";
    });
}

/*---- Fælles skærm-opsætning: rammen (js/components/rumRamme.js), exit-døren og de påhæng, typerne deler ----*/
function renderScreen(boble, ctx, { bodyHtml, ctaHtml }, onExit) {
    const navigation = rumNavigation();

    app.innerHTML = rumRammeHtml({ omraade: OMRAADE, rum: RUM_NAVN, indhold: bodyHtml, knapper: ctaHtml, navigation }) + renderExitDoor();

    bindRumRamme(app, navigation);
    activateFocusTrap(app);
    bindExit(onExit);
    bindIdeBank(ctx);

    if (boble.seOgsaa) {
        const maal = SE_OGSAA_MAAL[boble.seOgsaa.maal];
        const slot = document.querySelector("#se-ogsaa-slot");
        if (maal && slot) renderSeOgsaa(slot, { maal, navn: maal.navn, tekst: boble.seOgsaa.tekst });
    }
}

function nextButtonHtml(boble, { disabled = false } = {}) {
    return `<button id="next-button" type="button" class="btn btn--regular btn--solid-omraade"${disabled ? " disabled" : ""}>${boble.nextButtonText || "Videre"}</button>`;
}

/*---- Velkomstskærmen (Boble 1.1) og "Velkommen tilbage", før rammen. Samme mønster som Logo: knapperne står i rækkefølgen fra motoren, den sidste er hovedknappen ----*/
function showWelcome({ heading, tekst, knapper }) {
    app.innerHTML = `
        <section class="section welcome-card">
            <h1 class="section-heading">${heading}</h1>
            <div class="section-body"><p>${tekst}</p></div>
            <div class="section-cta section-cta--column">
                ${knapper.map((k) => `<button type="button" class="btn btn--regular ${k.sekundaer ? "btn--outline-green" : "btn--solid-green"}" data-velkomst-knap="${k.id}">${k.text}</button>`).join("")}
            </div>
        </section>`;

    activateFocusTrap(app);
    knapper.forEach((k) => {
        document.querySelector(`[data-velkomst-knap="${k.id}"]`).addEventListener("click", k.onClick);
    });
}

/*---- type: "text" - læseskærm ----*/
function showTextBoble(boble, ctx, onNext, onExit) {
    renderScreen(boble, ctx, { bodyHtml: headerHtml(boble, ctx) + footerHtml(boble), ctaHtml: nextButtonHtml(boble) }, onExit);
    document.querySelector("#next-button").addEventListener("click", () => onNext({}));
}

/*---- Et valgkort. Samme knap som i Logo (.choice-card--poll med aria-pressed) ----*/
function kortHtml(option, valgt) {
    return `
        <button type="button" class="choice-card choice-card--poll" aria-pressed="${valgt ? "true" : "false"}" data-option-id="${option.id}">
            <span class="choice-card-body">
                <span class="choice-card-title choice-card-title--plain">${option.text}</span>
            </span>
        </button>`;
}

/*---- type: "choice" - ét valg; svaret (`response`) står lige under det kort, hun trykkede på ----*/
function showChoiceBoble(boble, ctx, onNext, onExit) {
    let valgt = boble.options.find((o) => o.id === ctx.prefill?.valgt) || null;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="choice-list">${boble.options.map((o) => kortHtml(o, o === valgt)).join("")}</div>
        <div id="choice-response"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble, { disabled: !valgt }) }, onExit);

    const knapper = [...document.querySelectorAll("[data-option-id]")];
    const respons = document.querySelector("#choice-response");
    const next = document.querySelector("#next-button");

    const visValg = (knap) => {
        valgt = boble.options.find((o) => o.id === knap.dataset.optionId);
        knapper.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
        knap.after(respons);
        respons.innerHTML = valgt.response ? `<div class="panel"><p>${valgt.response}</p></div>` : "";
        next.disabled = false;
    };

    knapper.forEach((knap) => knap.addEventListener("click", () => visValg(knap)));
    if (valgt) visValg(knapper.find((k) => k.dataset.optionId === valgt.id));

    next.addEventListener("click", () => {
        if (valgt) onNext({ optionId: valgt.id, text: valgt.text });
    });
}

/*---- type: "multiChoice" - flere valg. `eksklusiv: true` på et valg slukker de andre og omvendt (som Logo). `minValg` holder knappen grå, til der er valgt nok. ctx.multiRespons (fra motoren) giver et svar, der skifter med valget ----*/
function showMultiChoiceBoble(boble, ctx, onNext, onExit) {
    const valgteFoer = new Set(ctx.prefill?.valgte || []);
    const minValg = boble.minValg || 0;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="choice-list">${boble.options.map((o) => kortHtml(o, valgteFoer.has(o.id))).join("")}</div>
        <div id="multichoice-response"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble, { disabled: valgteFoer.size < minValg }) }, onExit);

    const knapper = [...document.querySelectorAll("[data-option-id]")];
    const next = document.querySelector("#next-button");
    const erEksklusiv = (knap) => boble.options.find((o) => o.id === knap.dataset.optionId)?.eksklusiv === true;
    const valgte = () => knapper.filter((k) => k.getAttribute("aria-pressed") === "true").map((k) => k.dataset.optionId);

    const opdater = (visRespons) => {
        next.disabled = valgte().length < minValg;
        if (visRespons && ctx.multiRespons) {
            document.querySelector("#multichoice-response").innerHTML = `<div class="panel" role="status"><p>${ctx.multiRespons(valgte())}</p></div>`;
        }
    };

    knapper.forEach((knap) => {
        knap.addEventListener("click", () => {
            const erValgt = knap.getAttribute("aria-pressed") === "true";
            knap.setAttribute("aria-pressed", String(!erValgt));
            if (!erValgt) {
                knapper.forEach((anden) => {
                    if (anden !== knap && (erEksklusiv(knap) || erEksklusiv(anden))) anden.setAttribute("aria-pressed", "false");
                });
            }
            opdater(true);
        });
    });

    /*---- Kommer hun tilbage til boblen, står svaret fremme igen ----*/
    opdater(valgteFoer.size > 0);

    next.addEventListener("click", () => onNext({ valgte: valgte() }));
}

/*---- type: "eftersyn" - tre ja/nej-spørgsmål. Når alle er besvaret, giver motoren (ctx.eftersynRespons) svaret og knapperne videre. Retter hun et svar, skifter svaret med ----*/
function showEftersynBoble(boble, ctx, onNext, onExit) {
    const svar = { ...(ctx.prefill?.svar || {}) };

    const spoergsmaalHtml = boble.spoergsmaal.map((s) => `
        <fieldset class="eftersyn-spoergsmaal">
            <legend>${s.tekst}</legend>
            <div class="eftersyn-knapper">
                <button type="button" class="keyword-chip ord-chip" data-sp="${s.id}" data-vaerdi="ja" aria-pressed="${svar[s.id] === true}">Ja</button>
                <button type="button" class="keyword-chip ord-chip" data-sp="${s.id}" data-vaerdi="nej" aria-pressed="${svar[s.id] === false}">Nej</button>
            </div>
        </fieldset>`).join("");

    const bodyHtml = `${headerHtml(boble, ctx)}${spoergsmaalHtml}<div id="eftersyn-response"></div>${footerHtml(boble)}`;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: "" }, onExit);

    const responsSlot = document.querySelector("#eftersyn-response");

    const visRespons = () => {
        const alleBesvaret = boble.spoergsmaal.every((s) => typeof svar[s.id] === "boolean");
        if (!alleBesvaret) {
            responsSlot.innerHTML = "";
            return;
        }
        const respons = ctx.eftersynRespons(svar);
        responsSlot.innerHTML = `
            <div class="panel" role="status"><p>${respons.tekst}</p></div>
            <div class="section-cta section-cta--column">
                ${respons.knapper.map((k, i) => `<button type="button" class="btn btn--regular ${i === 0 ? "btn--solid-omraade" : "btn--outline-green"}" data-eftersyn-valg="${k.id}">${k.text}</button>`).join("")}
            </div>`;
        responsSlot.querySelectorAll("[data-eftersyn-valg]").forEach((knap) => {
            knap.addEventListener("click", () => onNext({ svar: { ...svar }, valg: knap.dataset.eftersynValg }));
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

/*---- type: "skriv" - tekstfelter. Muligheder (alle valgfrie, sat i datafilen):
 *   field.startsaetning   - grå startsætning i feltet; sættes ind, når hun klikker i et tomt felt, så hun kan skrive videre eller slette den
 *   field.kort            - et kort felt på én linje i stedet for et tekstområde
 *   startsaetningKnapper  - knapper, der sætter en startsætning ind i feltet (2.5)
 *   hjaelpelinje          - lille, grå linje under felterne
 *   kraeverTekst          - knappen er grå, til mindst ét felt er udfyldt
 *   markering             - "Det føles rigtigt" / "Det er et første bud" med svar
 * Svaret: { felter: { <field.id>: tekst }, markering } - en startsætning, hun ikke har skrevet videre på, tæller som tomt ----*/
function showSkrivBoble(boble, ctx, onNext, onExit) {
    const felter = ctx.prefill?.felter || {};
    let markering = ctx.prefill?.markering || null;

    const feltHtml = (field) => {
        const id = `felt-${field.id}`;
        const label = field.label ? `<label class="section-subheading hvem-felt-label" for="${id}">${field.label}</label>` : "";
        const aria = field.label ? "" : ` aria-label="${escapeHtml(boble.heading.replace(/<[^>]+>/g, ""))}"`;
        const placeholder = field.startsaetning ? ` placeholder="${escapeHtml(field.startsaetning)}"` : "";
        const vaerdi = felter[field.id] || "";
        return field.kort
            ? `${label}<input type="text" id="${id}" class="text-input"${aria}${placeholder} value="${escapeHtml(vaerdi)}">`
            : `${label}<textarea id="${id}" class="text-input" rows="${field.rows || 3}"${aria}${placeholder}>${escapeHtml(vaerdi)}</textarea>`;
    };

    const startKnapperHtml = boble.startsaetningKnapper
        ? `<div class="keyword-list" aria-label="Startsætninger">${boble.startsaetningKnapper.map((s, i) => `<button type="button" class="keyword-chip" data-startsaetning="${i}">${s}</button>`).join("")}</div>`
        : "";

    const markeringHtml = boble.markering
        ? `<div class="choice-list hvem-markering">${Object.values(MARKERING).map((m) => kortHtml(m, m.id === markering)).join("")}</div><div id="markering-response"></div>`
        : "";

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="hvem-felter">${boble.fields.map(feltHtml).join("")}</div>
        ${startKnapperHtml}
        ${boble.hjaelpelinje ? `<p class="hvem-hjaelpelinje">${boble.hjaelpelinje}</p>` : ""}
        ${markeringHtml}
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    const next = document.querySelector("#next-button");
    const feltEl = (field) => document.querySelector(`#felt-${field.id}`);

    const vaerdiAf = (field) => {
        const tekst = feltEl(field).value;
        if (field.startsaetning && tekst.trim() === startsaetningTilFelt(field.startsaetning).trim()) return "";
        return tekst.trim();
    };

    const opdaterKnap = () => {
        const harTekst = !boble.kraeverTekst || boble.fields.some((f) => vaerdiAf(f));
        const harMarkering = !boble.markering || Boolean(markering);
        next.disabled = !(harTekst && harMarkering);
    };

    boble.fields.forEach((field) => {
        const el = feltEl(field);
        el.addEventListener("input", opdaterKnap);
        if (field.startsaetning) {
            el.addEventListener("focus", () => {
                if (el.value.trim()) return;
                el.value = startsaetningTilFelt(field.startsaetning);
                el.setSelectionRange(el.value.length, el.value.length);
            });
        }
    });

    /*---- Startsætnings-knapperne skriver ind i det første felt: i et tomt felt som begyndelse, ellers der, hvor markøren står ----*/
    document.querySelectorAll("[data-startsaetning]").forEach((knap) => {
        knap.addEventListener("click", () => {
            const el = feltEl(boble.fields[0]);
            const tekst = startsaetningTilFelt(boble.startsaetningKnapper[Number(knap.dataset.startsaetning)]);
            if (!el.value.trim()) el.value = tekst;
            else el.setRangeText(tekst, el.selectionStart, el.selectionEnd, "end");
            el.focus();
            opdaterKnap();
        });
    });

    if (boble.markering) {
        const slot = document.querySelector("#markering-response");
        const knapper = [...document.querySelectorAll(".hvem-markering [data-option-id]")];
        const visMarkering = (knap) => {
            markering = knap.dataset.optionId;
            knapper.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
            const tillaeg = ctx.nystartet && boble.markering.nystartetTillaeg ? `<p>${boble.markering.nystartetTillaeg}</p>` : "";
            slot.innerHTML = `<div class="panel" role="status"><p>${boble.markering.responser[markering]}</p>${tillaeg}</div>`;
            opdaterKnap();
        };
        knapper.forEach((knap) => knap.addEventListener("click", () => visMarkering(knap)));
        const forvalgt = knapper.find((k) => k.dataset.optionId === markering);
        if (forvalgt) visMarkering(forvalgt);
    }

    opdaterKnap();

    next.addEventListener("click", () => {
        const svar = {};
        boble.fields.forEach((field) => { svar[field.id] = vaerdiAf(field); });
        onNext({ felter: svar, markering });
    });
}

function showExitConfirmation(tekster, onStay, onExit) {
    app.innerHTML = rumRammeHtml({
        omraade: OMRAADE,
        rum: RUM_NAVN,
        kortAttributter: 'role="dialog" aria-modal="true" aria-labelledby="exit-title" aria-describedby="exit-description"',
        indhold: `
            <div class="exit-confirmation">
                <h2 id="exit-title" class="section-subheading">${tekster.heading}</h2>
                <div class="section-body">
                    <p id="exit-description">${tekster.tekst}</p>
                </div>
                <div class="section-cta section-cta--column">
                    <button id="stay-button" type="button" class="btn btn--regular btn--solid-green">${tekster.bliv}</button>
                    <button id="leave-button" type="button" class="btn btn--regular btn--solid-green">${tekster.gaaUd}</button>
                </div>
            </div>
        `
    });

    activateFocusTrap(app);
    document.querySelector("#stay-button").addEventListener("click", onStay);
    document.querySelector("#leave-button").addEventListener("click", onExit);
}

export const RENDERERS = {
    text: showTextBoble,
    choice: showChoiceBoble,
    multiChoice: showMultiChoiceBoble,
    eftersyn: showEftersynBoble,
    skriv: showSkrivBoble
};

export { showWelcome, showExitConfirmation, setRumNavigation };
