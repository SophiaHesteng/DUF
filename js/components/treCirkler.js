/*----------------------------------------------------------------------------
 * DUF — tre overlappende cirkler (PLADSHOLDER-grafik)
 * ----------------------------------------------------------------------------
 * Bruges i "Hvem kan du bedst hjælpe?" (2.4): hendes tre svar (lyst,
 * forståelse, styrker) som tre cirkler, der overlapper, og det, der går igen,
 * i midten.
 *
 * Det er en midlertidig tegning: Marcus tegner den rigtige (manuskriptets
 * design-to-do). Når den er klar, skal kun denne fil og .tre-cirkler-klasserne
 * i css/_components.scss skiftes ud.
 *
 * På smalle skærme står cirklerne under hinanden som tre bokse, og midten
 * bliver en fjerde boks (manuskriptets note til design). Hver cirkel har sin
 * titel som tekst, så budskabet ikke kun bæres af farver.
 *
 * Brug:
 *   treCirklerHtml({
 *       beskrivelse: "…",                                  // til skærmlæsere
 *       cirkler: [{ titel: "Lyst", tekst: "…" }, …],       // tre; teksten er brugerens egen (escapes her)
 *       midte: { titel: "Det, der går igen", tekst: "…" }
 *   })
 *   opdaterMidte(rod, { titel, tekst })   // når hun skriver i feltet under
 * ----------------------------------------------------------------------------
 */

function escapeHtml(tekst) {
    return String(tekst ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

export function treCirklerHtml({ beskrivelse = "", cirkler = [], midte = { titel: "", tekst: "" } } = {}) {
    return `
        <figure class="tre-cirkler">
            ${beskrivelse ? `<figcaption class="hvem-skjult">${escapeHtml(beskrivelse)}</figcaption>` : ""}
            <div class="tre-cirkler-flade">
                ${cirkler.slice(0, 3).map((c, i) => `
                    <div class="tre-cirkler-cirkel tre-cirkler-cirkel--${i + 1}">
                        <span class="tre-cirkler-titel">${escapeHtml(c.titel)}</span>
                        <span class="tre-cirkler-tekst">${escapeHtml(c.tekst) || "–"}</span>
                    </div>`).join("")}
                <div class="tre-cirkler-midte">
                    <span class="tre-cirkler-titel" data-midte-titel>${escapeHtml(midte.titel)}</span>
                    <span class="tre-cirkler-tekst" data-midte-tekst>${escapeHtml(midte.tekst) || "…"}</span>
                </div>
            </div>
        </figure>`;
}

/*---- Skifter teksten i midten uden at tegne det hele igen (så fokus bliver i feltet, hun skriver i) ----*/
export function opdaterMidte(rod, { titel, tekst }) {
    const t = rod?.querySelector("[data-midte-titel]");
    const x = rod?.querySelector("[data-midte-tekst]");
    if (t && titel !== undefined) t.textContent = titel;
    if (x && tekst !== undefined) x.textContent = tekst || "…";
}
