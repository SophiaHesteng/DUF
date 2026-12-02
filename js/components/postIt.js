/*----------------------------------------------------------------------------
 * DUF — "Vis som post-it" (lille, printvenlig visning af en kort tekst)
 * ----------------------------------------------------------------------------
 * Bygget til arena-notatet i "Hvem er du som behandler?" (5.6 og 7.3), men
 * uden noget, der er bundet til ét rum. En simpel udgave: Marcus kan designe
 * en rigtig post-it senere (jf. manuskriptets "Spørgsmål til jer").
 *
 * Et lag over siden med en lys orange seddel og tre knapper:
 *   - "Print":            printer kun sedlen (CSS'en skjuler resten, se
 *                         .postit-print i css/_rum.scss).
 *   - "Gem som billede":  tegner sedlen på et <canvas> og laver en PNG. På
 *                         en mobil, der kan dele filer, åbnes "Del", så hun
 *                         kan vælge "Gem billede". Ellers hentes billedet ned.
 *   - "Luk".
 *
 * Brug:
 *   postItKnapHtml("Vis som post-it")   // knappen, sættes ind i skærmen
 *   aabnPostIt({ overskrift, linjer: [{ label, tekst }] }, knappen)
 * ----------------------------------------------------------------------------
 */

import { activateFocusTrap } from "../engine/accessibility.js";

const TEKSTER = {
    print: "Print",
    gemBillede: "Gem som billede",
    luk: "Luk",
    filnavn: "post-it.png",
    ikkeGemt: "Billedet kunne ikke laves i denne browser. Du kan tage et skærmbillede i stedet."
};

/*---- Farverne fra design-tokens (--sticker-baggrund og --tekstfarve). Canvas kan ikke læse CSS-variabler, så de står her ----*/
const FARVER = { baggrund: "#ffe6d6", tekst: "#0f201b", daempet: "rgba(15, 32, 27, 0.7)" };

function escapeHtml(tekst) {
    return String(tekst ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

export function postItKnapHtml(tekst) {
    return `<button type="button" class="btn btn--slim btn--outline-green" data-postit-knap aria-haspopup="dialog">${tekst}</button>`;
}

function sedelHtml({ overskrift, linjer }) {
    return `
        <div class="postit" id="postit-sedel">
            <h2 class="postit-overskrift" id="postit-titel">${escapeHtml(overskrift)}</h2>
            ${linjer.filter((l) => l.tekst).map((l) => `
                <p class="postit-label">${escapeHtml(l.label)}</p>
                <p class="postit-tekst">${escapeHtml(l.tekst).replace(/\n/g, "<br>")}</p>`).join("")}
        </div>`;
}

export function aabnPostIt(indhold, udloeser = document.activeElement) {
    document.querySelector(".postit-baggrund")?.remove();

    const baggrund = document.createElement("div");
    baggrund.className = "postit-baggrund";
    baggrund.innerHTML = `
        <div class="postit-panel" role="dialog" aria-modal="true" aria-labelledby="postit-titel">
            ${sedelHtml(indhold)}
            <p class="postit-status" role="status"></p>
            <div class="section-cta section-cta--column postit-knapper">
                <button type="button" class="btn btn--regular btn--outline-green" data-postit="print">${TEKSTER.print}</button>
                <button type="button" class="btn btn--regular btn--outline-green" data-postit="billede">${TEKSTER.gemBillede}</button>
                <button type="button" class="btn btn--regular btn--solid-green" data-postit="luk">${TEKSTER.luk}</button>
            </div>
        </div>`;
    document.body.appendChild(baggrund);
    document.body.classList.add("idebank-panel-aaben");

    const luk = () => {
        baggrund.remove();
        document.body.classList.remove("idebank-panel-aaben", "postit-print");
        document.removeEventListener("keydown", vedTast);
        if (udloeser?.isConnected) udloeser.focus();
    };
    const vedTast = (event) => { if (event.key === "Escape") luk(); };

    document.addEventListener("keydown", vedTast);
    baggrund.addEventListener("click", (event) => { if (event.target === baggrund) luk(); });
    baggrund.querySelector('[data-postit="luk"]').addEventListener("click", luk);

    /*---- Klassen på <body> får print-CSS'en til kun at vise sedlen. Den fjernes igen, når printvinduet er lukket ----*/
    baggrund.querySelector('[data-postit="print"]').addEventListener("click", () => {
        document.body.classList.add("postit-print");
        window.addEventListener("afterprint", () => document.body.classList.remove("postit-print"), { once: true });
        window.print();
    });

    baggrund.querySelector('[data-postit="billede"]').addEventListener("click", async () => {
        const ok = await gemSomBillede(indhold);
        if (!ok) baggrund.querySelector(".postit-status").textContent = TEKSTER.ikkeGemt;
    });

    activateFocusTrap(baggrund.querySelector(".postit-panel"));
}

/*---- Deler en tekst op i linjer, der kan være i bredden. Linjeskift, hun selv har skrevet, bevares ----*/
function ombryd(ctx, tekst, bredde) {
    const linjer = [];
    String(tekst).split("\n").forEach((afsnit) => {
        let linje = "";
        afsnit.split(" ").forEach((ord) => {
            const proeve = linje ? `${linje} ${ord}` : ord;
            if (ctx.measureText(proeve).width > bredde && linje) {
                linjer.push(linje);
                linje = ord;
            } else {
                linje = proeve;
            }
        });
        linjer.push(linje);
    });
    return linjer;
}

/*---- Tegner sedlen på et <canvas> (et tegnefelt i browseren) og laver en PNG. Først måles teksten, så billedet bliver højt nok til det hele ----*/
async function lavBillede({ overskrift, linjer }) {
    if (document.fonts?.ready) await document.fonts.ready;

    const BREDDE = 1080;
    const MARGEN = 90;
    const tekstBredde = BREDDE - MARGEN * 2;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const skrifter = {
        overskrift: "600 56px Manrope, sans-serif",
        label: "600 34px Manrope, sans-serif",
        tekst: "400 40px Manrope, sans-serif"
    };

    /*---- Byg listen af det, der skal tegnes: { skrift, farve, tekst, hoejde } ----*/
    const raekker = [];
    ctx.font = skrifter.overskrift;
    ombryd(ctx, overskrift, tekstBredde).forEach((t) => raekker.push({ skrift: skrifter.overskrift, farve: FARVER.tekst, tekst: t, hoejde: 70 }));
    raekker.push({ hoejde: 30 });
    linjer.filter((l) => l.tekst).forEach((l) => {
        ctx.font = skrifter.label;
        ombryd(ctx, l.label, tekstBredde).forEach((t) => raekker.push({ skrift: skrifter.label, farve: FARVER.daempet, tekst: t, hoejde: 48 }));
        ctx.font = skrifter.tekst;
        ombryd(ctx, l.tekst, tekstBredde).forEach((t) => raekker.push({ skrift: skrifter.tekst, farve: FARVER.tekst, tekst: t, hoejde: 54 }));
        raekker.push({ hoejde: 30 });
    });

    const indholdHoejde = raekker.reduce((sum, r) => sum + r.hoejde, 0);
    canvas.width = BREDDE;
    canvas.height = Math.max(BREDDE, indholdHoejde + MARGEN * 2);

    ctx.fillStyle = FARVER.baggrund;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.textBaseline = "top";

    let y = MARGEN;
    raekker.forEach((r) => {
        if (r.tekst) {
            ctx.font = r.skrift;
            ctx.fillStyle = r.farve;
            ctx.fillText(r.tekst, MARGEN, y);
        }
        y += r.hoejde;
    });

    return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

async function gemSomBillede(indhold) {
    try {
        const blob = await lavBillede(indhold);
        if (!blob) return false;
        const fil = new File([blob], TEKSTER.filnavn, { type: "image/png" });

        /*---- På en telefon eller tablet (touch-skærm): "Del"-menuen, hvor "Gem billede" findes. Lukker hun menuen uden at vælge, er det ikke en fejl. Virker deling ikke, hentes billedet ned i stedet (nedenfor). På en computer hentes det altid ned, fordi computerens "Del"-vindue ikke kan gemme billedet ----*/
        const erTouch = window.matchMedia?.("(pointer: coarse)").matches;
        if (erTouch && navigator.canShare?.({ files: [fil] })) {
            try {
                await navigator.share({ files: [fil], title: indhold.overskrift });
                return true;
            } catch (fejl) {
                if (fejl?.name === "AbortError") return true;
            }
        }

        /*---- Ellers (fx på en computer): billedet hentes ned som en fil ----*/
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = TEKSTER.filnavn;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        return true;
    } catch {
        return false;
    }
}
