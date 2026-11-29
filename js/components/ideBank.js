/*----------------------------------------------------------------------------
 * DUF — delt idé-bank (hint-felt, link i rammen og panel)
 * ----------------------------------------------------------------------------
 * Det, brugeren ser af idé-banken. Lageret ligger i js/storage/ideBank.js.
 * Bygget til "Hvem er du som behandler?" (kort 109), men uden noget, der er
 * bundet til ét rum, så alle rum kan bruge den, og så den kan blive
 * grundlaget for idé-bankens egen side (jf. docs/duf-manuskript-hvem-er-du.md).
 *
 * Tre dele:
 *   1. ideBankLinkHtml()        - linket "Din idé-bank (2)". Sendes til
 *                                 rammen som `ekstra` (js/components/rumRamme.js).
 *   2. ideBankHintHtml(tekst)   - hint-linjen med et felt og en knap.
 *   3. aabnIdeBankPanel()       - panelet, hvor hun kan se og slette det,
 *                                 hun har gemt. Kan også kaldes fra en knap
 *                                 andre steder (fx "Se din idé-bank").
 *
 * Brug i et rum (efter app.innerHTML er sat):
 *   rumRammeHtml({ ..., ekstra: ideBankLinkHtml() });
 *   bindIdeBank({ kilde: "hvem-er-du 2.4" });   // binder link og evt. hint
 *
 * Antallet i linket: rammen tegnes med det senest kendte antal med det
 * samme, og bindIdeBank() henter så det rigtige antal og retter det. Så
 * skal rummets motor ikke vente på lageret, før skærmen kan tegnes.
 * ----------------------------------------------------------------------------
 */

import { hentIdeer, tilfoejIde, sletIde } from "../storage/ideBank.js";
import { activateFocusTrap } from "../engine/accessibility.js";

/*---- Teksterne. "Lagt i din idé-bank." og "Din idé-bank ([antal])" er fra manuskriptet; resten er små knap- og paneltekster ----*/
const TEKSTER = {
    link: "Din idé-bank ({antal})",
    feltLabel: "Din idé",
    knap: "Læg i idé-banken",
    gemt: "Lagt i din idé-bank.",
    ikkeGemt: "Det kunne ikke gemmes i din browser. Skriv det gerne ned et andet sted.",
    panelOverskrift: "Din idé-bank",
    panelTom: "Der er ikke noget i din idé-bank endnu. Når du lægger et ord eller en tanke herind, finder du det her.",
    slet: "Slet",
    sletLabel: "Slet idéen: {tekst}",
    luk: "Luk"
};

let sidstKendtAntal = 0;

function escapeHtml(tekst) {
    return String(tekst ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function linkTekst(antal) {
    return TEKSTER.link.replace("{antal}", antal);
}

/*---- Alle links på siden opdateres, så antallet passer, uanset hvor hun gemte eller slettede ----*/
function opdaterLinks(antal) {
    sidstKendtAntal = antal;
    document.querySelectorAll("[data-idebank-link]").forEach((link) => { link.textContent = linkTekst(antal); });
}

export function ideBankLinkHtml() {
    return `<button type="button" class="idebank-link" data-idebank-link aria-haspopup="dialog">${linkTekst(sidstKendtAntal)}</button>`;
}

export function ideBankHintHtml(tekst) {
    return `
        <div class="idebank-hint">
            <p>${tekst}</p>
            <div class="idebank-raekke">
                <input type="text" id="idebank-felt" class="text-input" aria-label="${TEKSTER.feltLabel}">
                <button type="button" id="idebank-knap" class="btn btn--slim btn--outline-green">${TEKSTER.knap}</button>
            </div>
            <p class="idebank-status" id="idebank-status" role="status"></p>
        </div>
    `;
}

/*---- Binder linket (åbner panelet) og et evt. hint på skærmen. `kilde` gemmes med idéen ----*/
export async function bindIdeBank({ kilde } = {}) {
    document.querySelectorAll("[data-idebank-link]").forEach((link) => {
        link.addEventListener("click", () => aabnIdeBankPanel(link));
    });

    const knap = document.querySelector("#idebank-knap");
    if (knap) {
        knap.addEventListener("click", async () => {
            const felt = document.querySelector("#idebank-felt");
            if (!felt.value.trim()) return;
            const ok = await tilfoejIde(felt.value, kilde);
            document.querySelector("#idebank-status").textContent = ok ? TEKSTER.gemt : TEKSTER.ikkeGemt;
            if (ok) {
                felt.value = "";
                opdaterLinks((await hentIdeer()).length);
            }
        });
    }

    opdaterLinks((await hentIdeer()).length);
}

/*---- Panelet: et lag over siden med listen, en "Slet"-knap pr. idé og "Luk". Lukker også ved Escape og ved klik ved siden af. Fokus vender tilbage til det, der åbnede panelet ----*/
export async function aabnIdeBankPanel(udloeser = document.activeElement) {
    document.querySelector(".idebank-panel-baggrund")?.remove();

    const baggrund = document.createElement("div");
    baggrund.className = "idebank-panel-baggrund";
    baggrund.innerHTML = `
        <div class="idebank-panel" role="dialog" aria-modal="true" aria-labelledby="idebank-panel-titel">
            <h2 class="section-subheading" id="idebank-panel-titel">${TEKSTER.panelOverskrift}</h2>
            <div class="idebank-panel-indhold"></div>
            <div class="section-cta">
                <button type="button" class="btn btn--regular btn--solid-green" data-idebank-luk>${TEKSTER.luk}</button>
            </div>
        </div>
    `;
    document.body.appendChild(baggrund);
    document.body.classList.add("idebank-panel-aaben");

    const luk = () => {
        baggrund.remove();
        document.body.classList.remove("idebank-panel-aaben");
        document.removeEventListener("keydown", vedTast);
        if (udloeser?.isConnected) udloeser.focus();
    };
    const vedTast = (event) => { if (event.key === "Escape") luk(); };

    document.addEventListener("keydown", vedTast);
    baggrund.addEventListener("click", (event) => { if (event.target === baggrund) luk(); });
    baggrund.querySelector("[data-idebank-luk]").addEventListener("click", luk);

    const visListe = async () => {
        const ideer = await hentIdeer();
        opdaterLinks(ideer.length);
        const indhold = baggrund.querySelector(".idebank-panel-indhold");

        indhold.innerHTML = ideer.length
            ? `<ul class="idebank-liste">${ideer.map((ide) => `
                <li class="idebank-ide">
                    <span>${escapeHtml(ide.tekst)}</span>
                    <button type="button" class="btn btn--slim btn--outline-green" data-slet-ide="${escapeHtml(ide.id)}" aria-label="${escapeHtml(TEKSTER.sletLabel.replace("{tekst}", ide.tekst))}">${TEKSTER.slet}</button>
                </li>`).join("")}</ul>`
            : `<p class="section-body">${TEKSTER.panelTom}</p>`;

        indhold.querySelectorAll("[data-slet-ide]").forEach((knap) => {
            knap.addEventListener("click", async () => {
                await sletIde(knap.dataset.sletIde);
                await visListe();
                baggrund.querySelector("[data-idebank-luk]").focus();
            });
        });
    };

    await visListe();
    activateFocusTrap(baggrund.querySelector(".idebank-panel"));
}
