/*----------------------------------------------------------------------------
 * DUF — "Vælg dit rum" (Branding)
 * ----------------------------------------------------------------------------
 * Bygger kortene på vaelg-rum-branding.html ud fra js/data/vaelgRumBranding.js
 * og viser for hvert rum, hvor brugeren står:
 *   - "✓ Gennemført": rummet har gemt sit output (getSavedSideIds()).
 *   - "Påbegyndt": rummet har en gemt plads (getSidePosition()), fordi hun
 *     er gået ud midt i det. Rummet gemmer pladsen undervejs.
 *   - "Kommer snart": rummet er ikke bygget (href: null) og kan ikke klikkes.
 *
 * Forskellen fra Visuelt udtryks vælg rum-side (js/vaelgRumVisueltUdtryk.js):
 * dér står kortene i HTML'en, og JS'en tænder kun ✓. Her bygges kortene fra
 * en datafil, så Heidi kan rette tekster og rækkefølge ét sted, og mønstret
 * kan kopieres til de næste områder. Overblikket øverst er nyt (Heidi
 * 2026-11-29: siden skal vise, hvad hun har været igennem, og hvad hun mangler).
 * ----------------------------------------------------------------------------
 */

import { getSavedSideIds, getSidePosition } from "./storage/storage.js";
import { grupper, tekster } from "./data/vaelgRumBranding.js";

/*---- Hvis lageret ikke kan åbnes (fx privat vindue), vises kortene bare uden status ----*/
async function hentStatus() {
    const gennemfoerte = new Set();
    const paabegyndte = new Set();

    try {
        (await getSavedSideIds()).forEach((id) => gennemfoerte.add(id));

        const byggede = grupper.flatMap((gruppe) => gruppe.kort).filter((kort) => kort.href);
        for (const kort of byggede) {
            if (!gennemfoerte.has(kort.id) && await getSidePosition(kort.id)) paabegyndte.add(kort.id);
        }
    } catch {
        /* ingen status - siden virker stadig */
    }

    return { gennemfoerte, paabegyndte };
}

function kortHtml(kort, { gennemfoerte, paabegyndte }) {
    const status = gennemfoerte.has(kort.id)
        ? `<p class="value-card-status">${tekster.gennemfoert}</p>`
        : paabegyndte.has(kort.id)
            ? `<p class="value-card-status">${tekster.paabegyndt}</p>`
            : "";

    const handling = kort.href
        ? `<div class="section-cta"><a href="${kort.href}" class="btn btn--slim btn--solid-green">${tekster.gaaTil.replace("{titel}", kort.titel)}</a></div>`
        : `<p class="value-card-description value-card-description--pending">${tekster.kommerSnart}</p>`;

    /*---- Et ekstra link under knappen (fx V.1 i Hvem kan du bedst hjælpe?). `kunNaarGennemfoert`: kun når rummet er gennemført ----*/
    const ekstra = kort.ekstraLink && kort.href && (!kort.ekstraLink.kunNaarGennemfoert || gennemfoerte.has(kort.id))
        ? `<p class="value-card-ekstra"><a href="${kort.ekstraLink.href}">${kort.ekstraLink.tekst}</a></p>`
        : "";

    return `
        <div class="value-card${kort.href ? "" : " value-card--kommer-snart"}" data-room-id="${kort.id}">
            <span class="value-card-label">${kort.titel}</span>
            <p class="value-card-description">${kort.beskrivelse}</p>
            ${status}
            ${handling}
            ${ekstra}
        </div>
    `;
}

function overblikTekst({ gennemfoerte }) {
    const taalte = grupper.filter((gruppe) => gruppe.taelles).flatMap((gruppe) => gruppe.kort);
    const antal = taalte.filter((kort) => gennemfoerte.has(kort.id)).length;
    if (!antal) return tekster.overblikIngen;
    return tekster.overblik.replace("{antal}", antal).replace("{total}", taalte.length);
}

export async function initVaelgRumBranding() {
    const container = document.querySelector("#branding-rum");
    if (!container) return;

    const status = await hentStatus();

    const overblik = document.querySelector("#branding-overblik");
    if (overblik) overblik.textContent = overblikTekst(status);

    container.innerHTML = grupper.map((gruppe) => `
        <section class="section">
            <h2 class="section-heading" style="font-size:24px;">${gruppe.overskrift}</h2>
            <div class="value-list">
                ${gruppe.kort.map((kort) => kortHtml(kort, status)).join("")}
            </div>
        </section>
    `).join("");
}
