import { activateFocusTrap } from "./accessibility.js";
import { renderExitDoor as renderSharedExitDoor, bindExit } from "../components/exitDoor.js";
import { renderSeOgsaa } from "../components/seOgsaa.js";
import { SE_OGSAA_MAAL } from "../data/seOgsaaMaal.js";
import { rumRammeHtml, bindRumRamme } from "../components/rumRamme.js";
import { guideHtml } from "../components/guide.js";
import { ideBankLinkHtml, ideBankHintHtml, bindIdeBank, aabnIdeBankPanel } from "../components/ideBank.js";
import { postItKnapHtml, aabnPostIt } from "../components/postIt.js";
import { hentIdeer } from "../storage/ideBank.js";
import { RUM_NAVN, MARKERING, SMAA_TEKSTER } from "../data/hvemErDu.js";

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
 *
 * DELES MED "SÅDAN LYDER DIN PRAKSIS" (2026-12-02): js/engine/saadanLyderUi.js
 * genbruger en del af funktionerne her (se eksport-listen nederst), så de to
 * Branding-rum ikke har den samme kode to gange. Retter du i en af de
 * eksporterede funktioner, så tjek begge rum. Rummets navn i rammen og på
 * "Gå ud"-døren kommer fra `rumNavn`, som "Sådan lyder din praksis" sætter
 * med setRumNavn(). Hvem er du kalder den ikke og bruger sit eget RUM_NAVN.
 * ----------------------------------------------------------------------------
 */

const app = document.querySelector("#app");

const OMRAADE = { navn: "Branding", slug: "branding" };

/*---- Rummets navn i rammen og på "Gå ud"-døren. Hvem er du bruger standarden; "Sådan lyder din praksis" sætter sit eget navn med setRumNavn(), før den første skærm vises ----*/
let rumNavn = RUM_NAVN;

function setRumNavn(navn) {
    rumNavn = navn;
}

function renderExitDoor() {
    return renderSharedExitDoor(`Gå ud af ${rumNavn}`);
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

/*---- Opsamling af tidligere svar (fx hendes hvorfor øverst). `value` er én tekst, `values` en liste ----*/
function recapHtml(recap) {
    if (!recap?.length) return "";
    return `<dl class="compass-summary">${recap.map((item) => `
        <dt>${escapeHtml(item.label)}</dt>
        <dd>${item.values
            ? `<ul>${item.values.map((v) => `<li>${brugerTekstHtml(v)}</li>`).join("")}</ul>`
            : brugerTekstHtml(item.value)}</dd>`).join("")}</dl>`;
}

/*---- Fælles top: opsamling (øverst, jf. manuskriptets "vises øverst"), overskrift og brødtekst, lister, eksempler og den lille boks. `ctx.foerTekst` er HTML, der skal stå før brødteksten (fx værdi-kortene i 3.6) ----*/
function headerHtml(boble, ctx = {}) {
    const eksempler = boble.eksempler
        ? `<ul class="hvem-eksempler">${boble.eksempler.map((e) => `<li><strong>${e.navn}:</strong> <em>${e.tekst}</em></li>`).join("")}</ul>`
        : "";

    /*---- `recapIBoks` (5.5): opsamlingen står i en lille boks under teksten i stedet for øverst ----*/
    const recap = boble.recapIBoks ? "" : recapHtml(ctx.recap);
    const recapBoks = boble.recapIBoks && ctx.recap?.length ? `<div class="panel hvem-recap-boks">${recapHtml(ctx.recap)}</div>` : "";

    return `
        <h2 class="section-heading">${boble.heading}</h2>
        ${recap}
        ${ctx.foerTekst || ""}
        <div class="section-body">
            ${(boble.paragraphs || []).map((p) => `<p>${p}</p>`).join("")}
            ${boble.list ? `<ul>${boble.list.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}
            ${boble.listeNote ? `<p class="hvem-liste-note">${boble.listeNote}</p>` : ""}
            ${boble.afterList ? `<p>${boble.afterList}</p>` : ""}
            ${eksempler}
            ${boble.afterEksempler ? `<p>${boble.afterEksempler}</p>` : ""}
        </div>
        ${recapBoks}
        ${boble.boks ? `<div class="panel">${boble.boks.paragraphs.map((p) => `<p>${p}</p>`).join("")}</div>` : ""}
    `;
}

/*---- Fælles bund: "Vis som post-it" (5.6, 7.3), guide-boble, idé-bank-hint (js/components/ideBank.js) og pladsen til Se også-skiltet (lige over knapperne) ----*/
function footerHtml(boble) {
    return `
        ${boble.postIt ? `<p>${postItKnapHtml(boble.postIt.knap)}</p>` : ""}
        ${boble.guideLine ? guideHtml({ navn: boble.guideAvatar, citat: boble.guideLine }) : ""}
        ${boble.ideBank ? ideBankHintHtml(boble.ideBank.tekst) : ""}
        <div id="se-ogsaa-slot"></div>
    `;
}

/*---- Fælles skærm-opsætning: rammen (js/components/rumRamme.js), exit-døren og de påhæng, typerne deler ----*/
function renderScreen(boble, ctx, { bodyHtml, ctaHtml }, onExit) {
    const navigation = rumNavigation();

    /*---- Idé-bankens link står i rammens topbjælke på alle rummets skærme (`ekstra`, Heidi 2026-11-29) ----*/
    /*---- `manuskriptId` giver kortet data-boble og testmærket ved ?test=1 (js/components/testTilstand.js) ----*/
    app.innerHTML = rumRammeHtml({ omraade: OMRAADE, rum: rumNavn, indhold: bodyHtml, knapper: ctaHtml, navigation, ekstra: ideBankLinkHtml(), manuskriptId: ctx.manuskriptId }) + renderExitDoor();

    bindRumRamme(app, navigation);
    activateFocusTrap(app);
    bindExit(onExit);
    bindIdeBank({ kilde: ctx.ideBankKilde });

    if (boble.seOgsaa) visSeOgsaa(boble.seOgsaa);

    /*---- "Vis som post-it": linjerne hentes, når der trykkes, så det, hun lige har rettet i felterne (5.6), kommer med ----*/
    const postItKnap = document.querySelector("[data-postit-knap]");
    if (postItKnap) {
        postItKnap.addEventListener("click", () => {
            const linjer = ctx.postItFraFelter ? ctx.postItFraFelter() : (ctx.postItLinjer || []);
            aabnPostIt({ overskrift: boble.postIt.overskrift, linjer }, postItKnap);
        });
    }
}

/*---- Se også-skiltet i sin plads. Kaldes også, når et valg skifter skiltet (6.2); uden `seOgsaa` tømmes pladsen ----*/
function visSeOgsaa(seOgsaa) {
    const slot = document.querySelector("#se-ogsaa-slot");
    if (!slot) return;
    slot.innerHTML = "";
    const maal = seOgsaa && SE_OGSAA_MAAL[seOgsaa.maal];
    if (maal) renderSeOgsaa(slot, { maal, navn: maal.navn, tekst: seOgsaa.tekst });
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

    /*---- Er et svar valgt på forhånd (et gemt svar), siger en linje hvorfor (`tidligereSvar`, fx 1.6) ----*/
    const tidligere = valgt && boble.tidligereSvar ? `<p class="hvem-hjaelpelinje">${boble.tidligereSvar}</p>` : "";

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        ${tidligere}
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
 *   kraeverTekst          - knappen er grå (aria-disabled), til mindst ét felt er udfyldt; skærmlæsere får en kort forklaring
 *   springOver            - { tekst, somKnap }: går videre med tomme felter ({ sprungetOver: true }) - den eneste vej videre uden tekst, når kraeverTekst er sat
 *   markering             - "Det føles rigtigt" / "Det er et første bud" med svar
 * Svaret: { felter: { <field.id>: tekst }, markering } - en startsætning, hun ikke har skrevet videre på, tæller som tomt ----*/
function showSkrivBoble(boble, ctx, onNext, onExit) {
    const felter = ctx.prefill?.felter || {};
    let markering = ctx.prefill?.markering || null;

    const feltHtml = (field) => {
        const id = `felt-${field.id}`;
        /*---- `field.hjaelp` (5.4): en lille, grå linje lige under feltets overskrift ----*/
        const hjaelp = field.hjaelp ? `<p class="hvem-hjaelpelinje hvem-felt-hjaelp" id="${id}-hjaelp">${field.hjaelp}</p>` : "";
        const label = field.label ? `<label class="section-subheading hvem-felt-label" for="${id}">${field.label}</label>${hjaelp}` : "";
        const aria = field.label ? "" : ` aria-label="${escapeHtml(boble.heading.replace(/<[^>]+>/g, ""))}"`;
        const placeholder = field.startsaetning ? ` placeholder="${escapeHtml(field.startsaetning)}"` : "";
        const beskrevet = field.hjaelp ? ` aria-describedby="${id}-hjaelp"` : "";
        const vaerdi = felter[field.id] || "";
        return field.kort
            ? `${label}<input type="text" id="${id}" class="text-input"${aria}${placeholder}${beskrevet} value="${escapeHtml(vaerdi)}">`
            : `${label}<textarea id="${id}" class="text-input" rows="${field.rows || 3}"${aria}${placeholder}${beskrevet}>${escapeHtml(vaerdi)}</textarea>`;
    };

    const startKnapperHtml = boble.startsaetningKnapper
        ? `<div class="keyword-list" aria-label="Startsætninger">${boble.startsaetningKnapper.map((s, i) => `<button type="button" class="keyword-chip" data-startsaetning="${i}">${s}</button>`).join("")}</div>`
        : "";

    /*---- "Jeg springer denne over for nu" (3.4) er et lille link i teksten; "Spring over" (3.5) er en knap ved siden af "Videre" ----*/
    const springOver = boble.springOver;
    const springLink = springOver && !springOver.somKnap
        ? `<p><button type="button" class="hvem-spring-over" data-spring-over>${springOver.tekst}</button></p>`
        : "";
    const springKnap = springOver?.somKnap
        ? `<button type="button" class="btn btn--regular btn--outline-green" data-spring-over>${springOver.tekst}</button>`
        : "";

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        ${eksempelHtml(boble)}
        <div class="hvem-felter">${boble.fields.map(feltHtml).join("")}</div>
        ${ctx.fraStemme?.length ? `<div class="hvem-fra-stemme-hint">${ctx.fraStemme.map((l) => `<p class="hvem-hjaelpelinje">${escapeHtml(l)}</p>`).join("")}</div>` : ""}
        ${startKnapperHtml}
        ${boble.hjaelpelinje ? `<p class="hvem-hjaelpelinje">${boble.hjaelpelinje}</p>` : ""}
        ${springLink}
        ${markeringHtml(boble, markering)}
        ${footerHtml(boble)}
    `;
    /*---- Forklaringen til den grå "Videre" læses kun op af skærmlæsere (via aria-describedby), så skærmen ser ud som i manuskriptet ----*/
    const forklaringHtml = boble.kraeverTekst
        ? `<span id="videre-forklaring" class="hvem-skjult">${SMAA_TEKSTER.videreKraeverTekst}</span>`
        : "";
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: springKnap + nextButtonHtml(boble) + forklaringHtml }, onExit);

    const next = document.querySelector("#next-button");
    const feltEl = (field) => document.querySelector(`#felt-${field.id}`);

    const vaerdiAf = (field) => {
        const tekst = feltEl(field).value;
        if (field.startsaetning && tekst.trim() === startsaetningTilFelt(field.startsaetning).trim()) return "";
        return tekst.trim();
    };

    /*---- Den grå knap bruger aria-disabled i stedet for disabled: en disabled knap springes over med tastaturet, så en skærmlæser-bruger ville ikke opdage den eller høre hvorfor. Med aria-disabled kan den stadig nås, læses op som "ikke tilgængelig" med forklaringen, og klik gør bare ingenting (se klik-handleren nedenfor) ----*/
    const opdaterKnap = () => {
        const harTekst = !boble.kraeverTekst || boble.fields.some((f) => vaerdiAf(f));
        const harMarkering = !boble.markering || Boolean(markering);
        next.setAttribute("aria-disabled", String(!(harTekst && harMarkering)));
        if (harTekst) next.removeAttribute("aria-describedby");
        else next.setAttribute("aria-describedby", "videre-forklaring");
    };
    const erLaast = () => next.getAttribute("aria-disabled") === "true";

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

    bindMarkering(boble, ctx, markering, (valgt) => {
        markering = valgt;
        opdaterKnap();
    });

    opdaterKnap();

    const felterNu = () => {
        const svar = {};
        boble.fields.forEach((field) => { svar[field.id] = vaerdiAf(field); });
        return svar;
    };

    /*---- 5.6: post-it'en viser det, der står i felterne lige nu ----*/
    ctx.postItFraFelter = () => boble.fields.map((field) => ({ label: field.label, tekst: vaerdiAf(field) }));

    next.addEventListener("click", () => {
        if (erLaast()) return;
        onNext({ felter: felterNu(), markering });
    });
    document.querySelector("[data-spring-over]")?.addEventListener("click", () => onNext({ felter: felterNu(), markering, sprungetOver: true }));
}

/*---- Et lille eksempel, der kan foldes ud. <details> er HTML's indbyggede "fold ud", så det virker med tastatur og skærmlæser uden ekstra kode.
 *   4.4: { tekst, linje? } - færdig tekst, bygget af motoren ud fra TRAEK_EKSEMPLER
 *   3.4: { hvem, tekst, linje? } - eksemplet til værdien fra VAERDI_EKSEMPLER
 * `linje` står over eksemplet, når hun har skrevet sit eget ord ----*/
function eksempelHtml(boble) {
    const e = boble.eksempel;
    if (!e) return "";
    const linje = e.linje ? `<p>${e.linje}</p>` : "";
    const indhold = e.hvem
        ? `${linje}<p><em>${e.hvem}:</em> "${e.tekst}"</p>`
        : `${linje}<p>${e.tekst}</p>`;
    return `
        <details class="hvem-eksempel">
            <summary>${SMAA_TEKSTER.seEksempel}</summary>
            <div class="hvem-eksempel-indhold">${indhold}</div>
        </details>`;
}

/*---- Status-valget "Det føles rigtigt" / "Det er et første bud" (2.5, 3.6, 4.6). Svaret under valget er valgfrit (`responser`), nystartet-linjen tilføjes under ----*/
function markeringHtml(boble, markering) {
    if (!boble.markering) return "";
    return `<div class="choice-list hvem-markering">${Object.values(MARKERING).map((m) => kortHtml(m, m.id === markering)).join("")}</div><div id="markering-response"></div>`;
}

function bindMarkering(boble, ctx, start, onValg) {
    if (!boble.markering) return;
    const slot = document.querySelector("#markering-response");
    const knapper = [...document.querySelectorAll(".hvem-markering [data-option-id]")];

    const visMarkering = (knap) => {
        const valgt = knap.dataset.optionId;
        knapper.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
        const respons = boble.markering.responser?.[valgt];
        const tillaeg = ctx.nystartet && boble.markering.nystartetTillaeg ? boble.markering.nystartetTillaeg : "";
        slot.innerHTML = respons || tillaeg
            ? `<div class="panel" role="status">${respons ? `<p>${respons}</p>` : ""}${tillaeg ? `<p>${tillaeg}</p>` : ""}</div>`
            : "";
        onValg(valgt);
    };

    knapper.forEach((knap) => knap.addEventListener("click", () => visMarkering(knap)));
    const forvalgt = knapper.find((k) => k.dataset.optionId === start);
    if (forvalgt) visMarkering(forvalgt);
}

/*---- En lille chip (ord eller træk), der kan vælges til og fra. Brugerens egne ord escapes. `forslag` (4.2): trækket er det samme som et af hendes ord fra "Sådan lyder din praksis" - stiplet kant, og skærmlæsere hører "(forslag)". Det er ikke valgt på forhånd ----*/
function chipHtml(ord, valgt, forslag = false) {
    const forslagHtml = forslag ? ` <span class="hvem-skjult">${SMAA_TEKSTER.forslag}</span>` : "";
    return `<button type="button" class="keyword-chip ord-chip${forslag ? " ord-chip--forslag" : ""}" data-ord="${escapeHtml(ord)}" aria-pressed="${valgt ? "true" : "false"}">${escapeHtml(ord)}${forslagHtml}</button>`;
}

/*---- Svaret med to knapper, når hun har valgt færre end anbefalet (3.2, 4.2 og "Fjern det" i 4.5) ----*/
function faerreHtml(faerre, antal, { kunKigMere = false } = {}) {
    return `
        <div class="panel" role="status"><p>${faerre.tekst.replace("{antal}", antal)}</p></div>
        <div class="section-cta section-cta--column">
            <button type="button" class="btn btn--regular btn--outline-green" data-faerre="kigMere">${faerre.kigMere}</button>
            ${kunKigMere ? "" : `<button type="button" class="btn btn--regular btn--solid-omraade" data-faerre="fortsaet">${faerre.fortsaet}</button>`}
        </div>`;
}

/*---- type: "ordKort" - ord, der kan vælges til og fra (3.2: én liste `ord`; 4.2: fem kort i `grupper`), plus "Mit eget ord".
 * Egne ord står som chips under listen og er valgt fra start. Et ord, hun har valgt før, men som ikke står i listen, er et af hendes egne.
 * Har hun valgt færre end `anbefaletMin`, får hun svaret i `faerre` med to knapper, når hun trykker "Videre" ----*/
function showOrdKortBoble(boble, ctx, onNext, onExit) {
    const kendte = boble.grupper ? boble.grupper.flatMap((g) => g.ord) : boble.ord;
    const valgte = new Set(ctx.prefill?.valgte || []);
    const egne = [...valgte].filter((ord) => !kendte.includes(ord));
    /*---- 4.2: har hun været i "Sådan lyder din praksis" først, står hendes ord over kortene, og træk med samme ord er forslag (ctx.fraStemme fra motoren) ----*/
    const fraStemme = ctx.fraStemme;
    const erForslag = (ord) => Boolean(fraStemme?.forslag.includes(ord.toLowerCase()));
    const stemmeHtml = fraStemme
        ? `<div class="hvem-fra-stemme"><p>${fraStemme.intro}</p><p class="hvem-hjaelpelinje">${escapeHtml(fraStemme.linje)}</p></div>`
        : "";

    const listeHtml = boble.grupper
        ? boble.grupper.map((g) => `
            <div class="hvem-ordgruppe">
                <h3 class="section-subheading">${g.titel}</h3>
                <p>${g.tekst}</p>
                <div class="keyword-list">${g.ord.map((ord) => chipHtml(ord, valgte.has(ord), erForslag(ord))).join("")}</div>
            </div>`).join("")
        : `<div class="keyword-list">${boble.ord.map((ord) => chipHtml(ord, valgte.has(ord))).join("")}</div>`;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        ${stemmeHtml}
        ${listeHtml}
        <div class="keyword-list" id="egne-ord">${egne.map((ord) => chipHtml(ord, true)).join("")}</div>
        <label class="section-subheading hvem-felt-label" for="eget-ord">${boble.egetOrd}</label>
        <div class="idebank-raekke">
            <input type="text" id="eget-ord" class="text-input">
            <button type="button" id="eget-ord-knap" class="btn btn--slim btn--outline-green">${SMAA_TEKSTER.tilfoejOrd}</button>
        </div>
        ${boble.hjaelpelinje ? `<p class="hvem-hjaelpelinje">${boble.hjaelpelinje}</p>` : ""}
        <p class="hvem-hjaelpelinje" id="ordkort-linje" role="status"></p>
        <div id="ordkort-respons"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    const next = document.querySelector("#next-button");
    const respons = document.querySelector("#ordkort-respons");
    const valgteNu = () => [...document.querySelectorAll("[data-ord]")]
        .filter((k) => k.getAttribute("aria-pressed") === "true")
        .map((k) => k.dataset.ord);

    const opdater = () => {
        const nu = valgteNu();
        next.disabled = nu.length === 0;
        respons.innerHTML = "";
        /*---- 3.2: den lille linje, når hun har valgt et ord, mange bruger ----*/
        if (boble.almindeligeOrd) {
            const harAlmindeligt = nu.some((ord) => boble.almindeligeOrd.includes(ord));
            document.querySelector("#ordkort-linje").textContent = harAlmindeligt ? boble.almindeligLinje : "";
        }
    };

    const bindChip = (chip) => chip.addEventListener("click", () => {
        chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true"));
        opdater();
    });
    document.querySelectorAll("[data-ord]").forEach(bindChip);

    /*---- "Mit eget ord": tilføjes som en valgt chip. Findes ordet allerede, vælges det bare ----*/
    const egetFelt = document.querySelector("#eget-ord");
    const tilfoej = () => {
        const ord = egetFelt.value.trim();
        if (!ord) return;
        const findes = [...document.querySelectorAll("[data-ord]")].find((k) => k.dataset.ord.toLowerCase() === ord.toLowerCase());
        if (findes) {
            findes.setAttribute("aria-pressed", "true");
        } else {
            document.querySelector("#egne-ord").insertAdjacentHTML("beforeend", chipHtml(ord, true));
            bindChip(document.querySelector("#egne-ord").lastElementChild);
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
        const nu = valgteNu();
        if (nu.length >= boble.anbefaletMin) {
            onNext({ valgte: nu });
            return;
        }
        respons.innerHTML = faerreHtml(boble.faerre, nu.length);
        respons.querySelector('[data-faerre="kigMere"]').addEventListener("click", () => {
            respons.innerHTML = "";
            document.querySelector("[data-ord]")?.focus();
        });
        respons.querySelector('[data-faerre="fortsaet"]').addEventListener("click", () => onNext({ valgte: valgteNu() }));
        respons.querySelector('[data-faerre="kigMere"]').focus();
    });
}

/*---- type: "udvalg" - vælg mellem `min` og `max` af ordene i ctx.kort (3.3, 4.3). Knappen er grå, til der er valgt `min`. Ved `max` kan der ikke vælges flere; prøver hun, vises `maxBesked` (hvis boblen har en) ----*/
function showUdvalgBoble(boble, ctx, onNext, onExit) {
    const kort = ctx.kort || [];
    const foer = new Set((ctx.prefill?.valgte || []).filter((ord) => kort.includes(ord)));

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="keyword-list">${kort.map((ord) => chipHtml(ord, foer.has(ord))).join("")}</div>
        <p class="hvem-hjaelpelinje" id="udvalg-besked" role="status"></p>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    const chips = [...document.querySelectorAll("[data-ord]")];
    const next = document.querySelector("#next-button");
    const besked = document.querySelector("#udvalg-besked");
    const valgte = () => chips.filter((c) => c.getAttribute("aria-pressed") === "true").map((c) => c.dataset.ord);

    const opdater = () => {
        const antal = valgte().length;
        next.disabled = antal < boble.min;
        chips.forEach((c) => {
            const laast = antal >= boble.max && c.getAttribute("aria-pressed") !== "true";
            c.setAttribute("aria-disabled", String(laast));
        });
    };

    chips.forEach((chip) => {
        chip.addEventListener("click", () => {
            if (chip.getAttribute("aria-disabled") === "true") {
                besked.textContent = boble.maxBesked || "";
                return;
            }
            besked.textContent = "";
            chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true"));
            opdater();
        });
    });

    opdater();
    next.addEventListener("click", () => onNext({ valgte: valgte() }));
}

/*---- Hendes værdier eller træk som kort (3.6, 4.5, 4.6). Mangler uddybningen, står `manglerTekst` roligt i stedet. Med `kanRettes` får hvert kort en "Ret"-knap ----*/
function samlingsKortHtml(boble, kort) {
    return `<div class="hvem-samling">${kort.map((k, i) => `
        <article class="hvem-samlingskort">
            <h3 class="section-subheading">${escapeHtml(k.navn)}</h3>
            ${k.linjer.length
                ? k.linjer.map((l) => `<p>${l.label ? `<strong>${l.label}:</strong> ` : ""}${brugerTekstHtml(l.tekst)}</p>`).join("")
                : (boble.manglerTekst ? `<p class="hvem-hjaelpelinje">${boble.manglerTekst}</p>` : "")}
            ${boble.kanRettes ? `<button type="button" class="btn btn--slim btn--outline-green" data-ret="${i}" aria-label="${escapeHtml(`${boble.retKnap} ${k.navn}`)}">${boble.retKnap}</button>` : ""}
        </article>`).join("")}</div>`;
}

/*---- type: "samling" - 3.6 og 4.6: kortene øverst, så teksten og status-valget. "Ret" sender hende til netop den værdi og tilbage hertil ----*/
function showSamlingBoble(boble, ctx, onNext, onExit) {
    let markering = ctx.prefill?.markering || null;
    const kort = ctx.kort || [];

    const bodyHtml = `
        ${headerHtml(boble, { ...ctx, foerTekst: samlingsKortHtml(boble, kort) })}
        ${markeringHtml(boble, markering)}
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble, { disabled: !markering }) }, onExit);

    const next = document.querySelector("#next-button");
    bindMarkering(boble, ctx, markering, (valgt) => {
        markering = valgt;
        next.disabled = false;
    });

    document.querySelectorAll("[data-ret]").forEach((knap) => {
        knap.addEventListener("click", () => onNext({ markering, ret: kort[Number(knap.dataset.ret)].retId }));
    });

    next.addEventListener("click", () => {
        if (markering) onNext({ markering });
    });
}

/*---- type: "rolleTjek" - 4.5. "Ja, det kan jeg" → Videre. "Et af trækkene føles som en rolle" → hun vælger trækket og får "Fjern det" / "Beskriv det igen".
 * Bliver der færre end tre træk tilbage ved "Fjern det", får hun samme valg som i 4.2 (ctx.faerre). Svaret: { valg, nummer, derefter } ----*/
function showRolleTjekBoble(boble, ctx, onNext, onExit) {
    const kort = ctx.kort || [];
    let valg = null;
    let nummer = null;

    const bodyHtml = `
        ${headerHtml(boble, { ...ctx, foerTekst: samlingsKortHtml(boble, kort) })}
        <div class="choice-list">${boble.options.map((o) => kortHtml(o, false)).join("")}</div>
        <div id="rolle-panel" hidden>
            <p>${boble.rolle.spoergsmaal}</p>
            <div class="keyword-list">${kort.map((k, i) => `<button type="button" class="keyword-chip ord-chip" data-traek="${i}" aria-pressed="false">${escapeHtml(k.navn)}</button>`).join("")}</div>
            <div id="rolle-handling"></div>
        </div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble, { disabled: true }) }, onExit);

    const next = document.querySelector("#next-button");
    const panel = document.querySelector("#rolle-panel");
    const handling = document.querySelector("#rolle-handling");
    const valgKnapper = [...document.querySelectorAll("[data-option-id]")];
    const traekKnapper = [...document.querySelectorAll("[data-traek]")];

    valgKnapper.forEach((knap) => {
        knap.addEventListener("click", () => {
            valg = knap.dataset.optionId;
            valgKnapper.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
            panel.hidden = valg !== "rolle";
            /*---- Fjern/beskriv-knapperne står i panelet, så "Videre" bruges kun til "Ja" ----*/
            next.disabled = valg !== "ja";
            if (valg === "rolle") knap.after(panel);
        });
    });

    const fjern = () => {
        const tilbage = kort.length - 1;
        if (tilbage >= 3) {
            onNext({ valg: "fjern", nummer });
            return;
        }
        handling.innerHTML = faerreHtml(ctx.faerre, tilbage, { kunKigMere: tilbage === 0 });
        handling.querySelectorAll("[data-faerre]").forEach((knap) => {
            knap.addEventListener("click", () => onNext({ valg: "fjern", nummer, derefter: knap.dataset.faerre }));
        });
        handling.querySelector("[data-faerre]").focus();
    };

    traekKnapper.forEach((knap) => {
        knap.addEventListener("click", () => {
            nummer = Number(knap.dataset.traek);
            traekKnapper.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
            handling.innerHTML = `
                <p>${boble.rolle.tekst}</p>
                <div class="section-cta section-cta--column">
                    <button type="button" class="btn btn--regular btn--outline-green" data-rolle="fjern">${boble.rolle.fjern}</button>
                    <button type="button" class="btn btn--regular btn--solid-omraade" data-rolle="beskriv">${boble.rolle.beskriv}</button>
                </div>`;
            handling.querySelector('[data-rolle="fjern"]').addEventListener("click", fjern);
            handling.querySelector('[data-rolle="beskriv"]').addEventListener("click", () => onNext({ valg: "beskriv", nummer }));
        });
    });

    next.addEventListener("click", () => {
        if (valg === "ja") onNext({ valg: "ja" });
    });
}

/*---- Modul 5-7 ----*/

/*---- Den grå "Videre" på skærme, hvor noget skal være udfyldt (6.2, 6.3, 7.2). Samme greb som i showSkrivBoble: aria-disabled i stedet for disabled, så skærmlæsere stadig kan nå knappen og høre forklaringen ----*/
function laasKnap(next, laast, forklaringId) {
    next.setAttribute("aria-disabled", String(laast));
    if (laast && forklaringId) next.setAttribute("aria-describedby", forklaringId);
    else next.removeAttribute("aria-describedby");
}

function forklaringHtml(id, tekst) {
    return `<span id="${id}" class="hvem-skjult">${tekst}</span>`;
}

function formatDato(iso) {
    return new Date(iso).toLocaleDateString("da-DK", { day: "numeric", month: "long", year: "numeric" });
}

/*---- type: "oevelse" - 5.5. Dele i rækkefølge (`dele`): tekstfelter og ét-valg (chips). Et valg med `response` viser svaret under sig. "Det gør stadig ondt" folder en tekst ud. Hele øvelsen er valgfri: "Videre" virker altid, og "Spring over" går videre uden at gemme.
 * Svaret: { svar: { <del.id>: tekst eller valg-id }, sprungetOver } ----*/
function showOevelseBoble(boble, ctx, onNext, onExit) {
    const svar = { ...(ctx.prefill?.svar || {}) };

    const delHtml = (del) => {
        const id = `oevelse-${del.id}`;
        if (del.type === "tekst") {
            return `
                <label class="section-subheading hvem-felt-label" for="${id}">${del.label}</label>
                <textarea id="${id}" class="text-input" rows="3" data-oevelse-tekst="${del.id}">${escapeHtml(svar[del.id] || "")}</textarea>`;
        }
        return `
            <fieldset class="eftersyn-spoergsmaal">
                <legend>${del.label}</legend>
                <div class="keyword-list${del.lodret ? " hvem-valg-lodret" : ""}">${del.options.map((o) => `<button type="button" class="keyword-chip ord-chip" data-oevelse-valg="${del.id}" data-vaerdi="${o.id}" aria-pressed="${svar[del.id] === o.id}">${o.text}</button>`).join("")}</div>
                <div data-respons-for="${del.id}" role="status"></div>
            </fieldset>`;
    };

    const ondt = boble.goerOndt;
    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="hvem-felter">${boble.dele.map(delHtml).join("")}</div>
        <p><button type="button" class="hvem-spring-over" id="goer-ondt" aria-expanded="false" aria-controls="goer-ondt-tekst">${ondt.link}</button></p>
        <div class="panel" id="goer-ondt-tekst" hidden><p>${ondt.tekst}</p></div>
        <p class="hvem-hjaelpelinje">${boble.springOver.linje}</p>
        ${footerHtml(boble)}
    `;
    const springKnap = `<button type="button" class="btn btn--regular btn--outline-green" data-spring-over>${boble.springOver.tekst}</button>`;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: springKnap + nextButtonHtml(boble) }, onExit);

    const visRespons = (delId) => {
        const del = boble.dele.find((d) => d.id === delId);
        const valgt = del.options.find((o) => o.id === svar[delId]);
        document.querySelector(`[data-respons-for="${delId}"]`).innerHTML = valgt?.response ? `<div class="panel"><p>${valgt.response}</p></div>` : "";
    };

    document.querySelectorAll("[data-oevelse-valg]").forEach((knap) => {
        knap.addEventListener("click", () => {
            const delId = knap.dataset.oevelseValg;
            svar[delId] = knap.dataset.vaerdi;
            document.querySelectorAll(`[data-oevelse-valg="${delId}"]`).forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
            visRespons(delId);
        });
    });
    boble.dele.filter((d) => d.type === "valg" && svar[d.id]).forEach((d) => visRespons(d.id));

    const ondtKnap = document.querySelector("#goer-ondt");
    ondtKnap.addEventListener("click", () => {
        const tekst = document.querySelector("#goer-ondt-tekst");
        tekst.hidden = !tekst.hidden;
        ondtKnap.setAttribute("aria-expanded", String(!tekst.hidden));
    });

    const svarNu = () => {
        document.querySelectorAll("[data-oevelse-tekst]").forEach((felt) => { svar[felt.dataset.oevelseTekst] = felt.value.trim(); });
        return { ...svar };
    };
    document.querySelector("#next-button").addEventListener("click", () => onNext({ svar: svarNu() }));
    document.querySelector("[data-spring-over]").addEventListener("click", () => onNext({ svar: svarNu(), sprungetOver: true }));
}

/*---- type: "beslutning" - 6.2. Ét valg (kort) og et kort tekstfelt. "Hold den op" er grå, til begge dele er udfyldt. Et valg med `seOgsaa` viser skiltet, mens det er valgt.
 * Svaret: { optionId, tekst } ----*/
function showBeslutningBoble(boble, ctx, onNext, onExit) {
    let valgt = boble.options.find((o) => o.id === ctx.prefill?.valgt) || null;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="choice-list">${boble.options.map((o) => kortHtml(o, o === valgt)).join("")}</div>
        <label class="section-subheading hvem-felt-label" for="beslutning-tekst">${boble.feltLabel}</label>
        <p class="hvem-hjaelpelinje hvem-felt-hjaelp" id="beslutning-hjaelp">${boble.feltHjaelp}</p>
        <textarea id="beslutning-tekst" class="text-input" rows="3" aria-describedby="beslutning-hjaelp">${escapeHtml(ctx.prefill?.tekst || "")}</textarea>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) + forklaringHtml("beslutning-forklaring", SMAA_TEKSTER.beslutningKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const felt = document.querySelector("#beslutning-tekst");
    const knapper = [...document.querySelectorAll("[data-option-id]")];
    const opdater = () => laasKnap(next, !(valgt && felt.value.trim()), "beslutning-forklaring");

    const vaelg = (knap) => {
        valgt = boble.options.find((o) => o.id === knap.dataset.optionId);
        knapper.forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
        visSeOgsaa(valgt.seOgsaa);
        opdater();
    };
    knapper.forEach((knap) => knap.addEventListener("click", () => vaelg(knap)));
    felt.addEventListener("input", opdater);
    if (valgt) visSeOgsaa(valgt.seOgsaa);
    opdater();

    next.addEventListener("click", () => {
        if (next.getAttribute("aria-disabled") === "true") return;
        onNext({ optionId: valgt.id, tekst: felt.value.trim() });
    });
}

/*---- type: "afproevning" - 6.3. Små kort i tre grupper (hvorfor, værdier, træk), hvert med "Passer / Passer ikke / Ved ikke". "Hvad viser det?" er grå, til alle kort har et svar.
 * Svaret: { svar: { <kort.id>: "passer" | "passerIkke" | "vedIkke" } } ----*/
function showAfproevningBoble(boble, ctx, onNext, onExit) {
    const kort = ctx.kort || [];
    const svar = {};
    kort.forEach((k) => { if (ctx.prefill?.svar?.[k.id]) svar[k.id] = ctx.prefill.svar[k.id]; });

    const gruppeHtml = (gruppe) => {
        const iGruppe = kort.filter((k) => k.gruppe === gruppe);
        if (!iGruppe.length) return "";
        return `
            <h3 class="section-subheading hvem-afproevning-gruppe">${boble.grupper[gruppe]}</h3>
            ${iGruppe.map((k) => `
                <fieldset class="hvem-afproevning-kort">
                    <legend>${brugerTekstHtml(k.navn)}</legend>
                    <div class="eftersyn-knapper">${boble.svarMuligheder.map((m) => `<button type="button" class="keyword-chip ord-chip" data-kort="${k.id}" data-vaerdi="${m.id}" aria-pressed="${svar[k.id] === m.id}">${m.text}</button>`).join("")}</div>
                </fieldset>`).join("")}`;
    };

    const bodyHtml = `${headerHtml(boble, ctx)}${["why", "vaerdier", "traek"].map(gruppeHtml).join("")}${footerHtml(boble)}`;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) + forklaringHtml("afproevning-forklaring", SMAA_TEKSTER.afproevningKraever) }, onExit);

    const next = document.querySelector("#next-button");
    const opdater = () => laasKnap(next, !kort.every((k) => svar[k.id]), "afproevning-forklaring");

    document.querySelectorAll("[data-kort]").forEach((knap) => {
        knap.addEventListener("click", () => {
            svar[knap.dataset.kort] = knap.dataset.vaerdi;
            document.querySelectorAll(`[data-kort="${knap.dataset.kort}"]`).forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
            opdater();
        });
    });
    opdater();

    next.addEventListener("click", () => {
        if (next.getAttribute("aria-disabled") === "true") return;
        onNext({ svar: { ...svar } });
    });
}

/*---- type: "knapper" - 6.4b og 6.4c: tekst og en række knapper, der hver fører et sted hen. 6.4b viser de kort, der ikke passede (ctx.kort). En knap med `vaelgDel` spørger først, hvilken del hun vil rette, hvis kortene hører til flere dele (ctx.dele).
 * Svaret: { valg, del } ----*/
function showKnapperBoble(boble, ctx, onNext, onExit) {
    const kortListe = ctx.kort?.length
        ? `<ul class="hvem-kortliste">${ctx.kort.map((k) => `<li>${brugerTekstHtml(k.navn)}</li>`).join("")}</ul>`
        : "";

    const bodyHtml = `
        ${headerHtml(boble, { ...ctx, foerTekst: kortListe })}
        <div class="section-cta section-cta--column">
            ${boble.knapper.map((k, i) => `<button type="button" class="btn btn--regular ${i === 0 ? "btn--solid-omraade" : "btn--outline-green"}" data-knap="${k.id}">${k.text}</button>`).join("")}
        </div>
        <div id="del-valg"></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: "" }, onExit);

    const dele = ctx.dele || [];
    document.querySelectorAll("[data-knap]").forEach((knap) => {
        knap.addEventListener("click", () => {
            const valg = boble.knapper.find((k) => k.id === knap.dataset.knap);
            if (!valg.vaelgDel || dele.length <= 1) {
                onNext({ valg: valg.id, del: dele[0]?.id });
                return;
            }
            const slot = document.querySelector("#del-valg");
            slot.innerHTML = `
                <p>${boble.delSpoergsmaal}</p>
                <div class="section-cta section-cta--column">
                    ${dele.map((d) => `<button type="button" class="btn btn--regular btn--outline-green" data-del="${d.id}">${d.navn}</button>`).join("")}
                </div>`;
            slot.querySelectorAll("[data-del]").forEach((delKnap) => {
                delKnap.addEventListener("click", () => onNext({ valg: valg.id, del: delKnap.dataset.del }));
            });
            slot.querySelector("[data-del]").focus();
        });
    });
}

/*---- Én af de tre dele (hvorfor, værdier, brandpersonlighed) som kort: navn, status og hendes linjer. En manglende uddybning står roligt i grå. Bruges i 7.1 (med "Ret") og 7.4 ----*/
function delKortHtml(del, { retKnap } = {}) {
    const linjer = del.linjer.map((l) => {
        const label = l.label ? `<strong>${escapeHtml(l.label)}${l.egenStatus ? ` (${escapeHtml(l.egenStatus)})` : ""}:</strong> ` : "";
        const tekst = l.mangler ? `<span class="hvem-daempet">${escapeHtml(l.tekst)}</span>` : brugerTekstHtml(l.tekst);
        return `<p>${label}${tekst}</p>`;
    }).join("");

    return `
        <article class="hvem-samlingskort">
            <h3 class="section-subheading">${escapeHtml(del.navn)}</h3>
            ${del.status ? `<p class="hvem-status">${del.status}</p>` : ""}
            ${linjer}
            ${retKnap ? `<button type="button" class="btn btn--slim btn--outline-green" data-ret-del="${del.id}" aria-label="${escapeHtml(`${retKnap} ${del.navn}`)}">${retKnap}</button>` : ""}
        </article>`;
}

/*---- type: "oversigt" - 7.1. De tre dele hver for sig. "Ret" sender hende til delen (2.5, 3.6 eller 4.6) og tilbage hertil.
 * Svaret: { ret: <del.id> } eller {} ----*/
function showOversigtBoble(boble, ctx, onNext, onExit) {
    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="hvem-samling">${(ctx.dele || []).map((d) => delKortHtml(d, { retKnap: boble.retKnap })).join("")}</div>
        <div class="section-body"><p>${boble.efterDele}</p></div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    document.querySelectorAll("[data-ret-del]").forEach((knap) => {
        knap.addEventListener("click", () => onNext({ ret: knap.dataset.retDel }));
    });
    document.querySelector("#next-button").addEventListener("click", () => onNext({}));
}

/*---- type: "status" - 7.2. Status for hver af de tre dele kan skiftes. "Holdt, da du prøvede det af" står ved en del, der er et første bud og holdt i afprøvningen. Rolige noter om færre end anbefalet og manglende uddybninger.
 * Svaret: { markeringer: { why, vaerdier, personlighed } } ----*/
function showStatusBoble(boble, ctx, onNext, onExit) {
    const dele = ctx.dele || [];
    const markeringer = { ...(ctx.prefill?.markeringer || {}) };

    const delHtml = (del) => `
        <article class="hvem-samlingskort" data-status-del="${del.id}">
            <h3 class="section-subheading">${escapeHtml(del.navn)}</h3>
            <div class="eftersyn-knapper" role="group" aria-label="${escapeHtml(del.navn)}">
                ${Object.values(MARKERING).map((m) => `<button type="button" class="keyword-chip ord-chip" data-markering="${m.id}" aria-pressed="${markeringer[del.id] === m.id}">${SMAA_TEKSTER.status[m.id]}</button>`).join("")}
            </div>
            ${del.holdt ? `<p class="hvem-holdt" data-holdt role="status"${markeringer[del.id] === "hypotese" ? "" : " hidden"}>${boble.holdt}</p>` : ""}
            ${del.noter.map((n) => `<p class="hvem-hjaelpelinje">${n}</p>`).join("")}
        </article>`;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="hvem-samling">${dele.map(delHtml).join("")}</div>
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    const next = document.querySelector("#next-button");
    const opdater = () => { next.disabled = !dele.every((d) => markeringer[d.id]); };

    document.querySelectorAll("[data-status-del]").forEach((kort) => {
        const delId = kort.dataset.statusDel;
        kort.querySelectorAll("[data-markering]").forEach((knap) => {
            knap.addEventListener("click", () => {
                markeringer[delId] = knap.dataset.markering;
                kort.querySelectorAll("[data-markering]").forEach((k) => k.setAttribute("aria-pressed", String(k === knap)));
                const holdt = kort.querySelector("[data-holdt]");
                if (holdt) holdt.hidden = markeringer[delId] !== "hypotese";
                opdater();
            });
        });
    });
    opdater();

    next.addEventListener("click", () => onNext({ markeringer: { ...markeringer } }));
}

/*---- type: "brandguide" - 7.4. Forhåndsvisning af del 01 · Identitet (og evt. arena-tillægget), hvordan brandguiden bruges, og "Gem i min brandguide". "Videre" kommer frem, når hun har trykket gem (eller hvis den er gemt før) ----*/
function showBrandguideBoble(boble, ctx, onNext, onExit) {
    const d = boble.del;
    const tillaeg = ctx.arenaTillaeg
        ? `
            <div class="hvem-brandguide-tillaeg">
                <h3 class="section-subheading">${d.tillaeg}</h3>
                <p class="hvem-hjaelpelinje">${d.tillaegNote}</p>
                ${ctx.arenaTillaeg.filter((l) => l.tekst).map((l) => `<p><strong>${escapeHtml(l.label)}:</strong> ${brugerTekstHtml(l.tekst)}</p>`).join("")}
            </div>`
        : "";
    const punkter = ctx.nystartet ? boble.brug.punkterNystartet : boble.brug.punkter;

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <section class="hvem-brandguide" aria-label="${d.titel}">
            <h3 class="section-subheading hvem-brandguide-titel">${d.titel}</h3>
            <div class="hvem-samling">${(ctx.dele || []).map((del) => delKortHtml(del)).join("")}</div>
            <p class="hvem-hjaelpelinje" id="brandguide-dato">${d.dato}: ${formatDato(ctx.dato || new Date().toISOString())}</p>
            ${tillaeg}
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

/*---- type: "biografi" - 7.5. Fire felter, hver med en "Med i biografien"-knap (til/fra). Under felterne: hvor meget der ligger i idé-banken (skjult, når den er tom) med et link, der åbner panelet, og en linje, hvis hun skrev noget i "ikke forbindes med".
 * Svaret: { felter: { <field.id>: tekst }, medIBiografi: { <field.id>: true/false } } ----*/
function showBiografiBoble(boble, ctx, onNext, onExit) {
    const felter = ctx.prefill?.felter || {};
    const med = { ...(ctx.prefill?.med || {}) };

    const feltHtml = (field) => {
        const id = `bio-${field.id}`;
        const hjaelp = field.hjaelp ? ` placeholder="${escapeHtml(field.hjaelp)}"` : "";
        return `
            <div class="hvem-biografi-felt">
                <label class="section-subheading hvem-felt-label" for="${id}">${field.label}</label>
                ${field.linje ? `<p class="hvem-hjaelpelinje hvem-felt-hjaelp">${field.linje}</p>` : ""}
                <textarea id="${id}" class="text-input" rows="4"${hjaelp}>${escapeHtml(felter[field.id] || "")}</textarea>
                <button type="button" class="keyword-chip ord-chip" data-med="${field.id}" aria-pressed="${Boolean(med[field.id])}" aria-label="${escapeHtml(`${boble.medKnap}: ${field.label}`)}">${boble.medKnap}</button>
            </div>`;
    };

    const bodyHtml = `
        ${headerHtml(boble, ctx)}
        <div class="hvem-felter">${boble.fields.map(feltHtml).join("")}</div>
        <p class="hvem-idebank-linje" id="bio-idebank" hidden>
            <span id="bio-idebank-tekst"></span>
            <button type="button" class="idebank-link" id="bio-idebank-link" aria-haspopup="dialog">${boble.ideBankLink}</button>
        </p>
        ${ctx.harIkkeForbindes ? `<p class="hvem-hjaelpelinje">${boble.ikkeForbindesLinje}</p>` : ""}
        ${footerHtml(boble)}
    `;
    renderScreen(boble, ctx, { bodyHtml, ctaHtml: nextButtonHtml(boble) }, onExit);

    document.querySelectorAll("[data-med]").forEach((knap) => {
        knap.addEventListener("click", () => {
            med[knap.dataset.med] = knap.getAttribute("aria-pressed") !== "true";
            knap.setAttribute("aria-pressed", String(med[knap.dataset.med]));
        });
    });

    /*---- Antallet hentes fra idé-bankens lager. Linjen vises kun, når der ligger noget (Heidi 2026-12-01) ----*/
    hentIdeer().then((ideer) => {
        if (!ideer.length) return;
        document.querySelector("#bio-idebank-tekst").textContent = boble.ideBankLinje.replace("{antal}", ideer.length);
        document.querySelector("#bio-idebank").hidden = false;
    });
    const ideLink = document.querySelector("#bio-idebank-link");
    ideLink.addEventListener("click", () => aabnIdeBankPanel(ideLink));

    document.querySelector("#next-button").addEventListener("click", () => {
        const svar = {};
        boble.fields.forEach((f) => { svar[f.id] = document.querySelector(`#bio-${f.id}`).value.trim(); });
        const medNu = {};
        boble.fields.forEach((f) => { medNu[f.id] = Boolean(med[f.id]); });
        onNext({ felter: svar, medIBiografi: medNu });
    });
}

function showExitConfirmation(tekster, onStay, onExit) {
    app.innerHTML = rumRammeHtml({
        omraade: OMRAADE,
        rum: rumNavn,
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
    skriv: showSkrivBoble,
    ordKort: showOrdKortBoble,
    udvalg: showUdvalgBoble,
    samling: showSamlingBoble,
    rolleTjek: showRolleTjekBoble,
    oevelse: showOevelseBoble,
    beslutning: showBeslutningBoble,
    afproevning: showAfproevningBoble,
    knapper: showKnapperBoble,
    oversigt: showOversigtBoble,
    status: showStatusBoble,
    brandguide: showBrandguideBoble,
    biografi: showBiografiBoble
};

export { showWelcome, showExitConfirmation, setRumNavigation };

/*---- Genbruges af "Sådan lyder din praksis" (js/engine/saadanLyderUi.js). Ret ikke i dem uden at tjekke begge rum ----*/
export {
    setRumNavn,
    escapeHtml,
    brugerTekstHtml,
    startsaetningTilFelt,
    recapHtml,
    headerHtml,
    footerHtml,
    renderScreen,
    visSeOgsaa,
    nextButtonHtml,
    kortHtml,
    chipHtml,
    eksempelHtml,
    faerreHtml,
    laasKnap,
    forklaringHtml,
    formatDato,
    showTextBoble,
    showChoiceBoble,
    showMultiChoiceBoble,
    showEftersynBoble,
    showSkrivBoble
};
