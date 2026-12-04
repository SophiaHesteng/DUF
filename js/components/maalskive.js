/*----------------------------------------------------------------------------
 * DUF — målskiven (PLADSHOLDER-grafik)
 * ----------------------------------------------------------------------------
 * Bruges i "Hvem kan du bedst hjælpe?" (1.5, 4.3 og 6.3) og senere i Det gode
 * indhold. Hele skiven er alle, der kan komme hos hende; ringene i midten er
 * dem, hun taler direkte til.
 *
 * Det er en midlertidig tegning: Marcus tegner den rigtige (manuskriptets
 * design-to-do). Når den er klar, skal kun denne fil og .maalskive-klasserne
 * i css/_components.scss skiftes ud - rummet kalder bare maalskiveHtml().
 *
 * Brug:
 *   maalskiveHtml({
 *       beskrivelse: "…",          // læses op af skærmlæsere (tegningen er skjult for dem)
 *       midte: "Mit bud …",        // valgfri tekst i midten (brugerens egen - escapes her)
 *       etiketter: ["ældre", …],   // 0-5 små mærkater ude på skiven (escapes her)
 *       pile: true,                // pile, der rammer midten og længere ude (1.5)
 *       lille: true                // mindre udgave (6.3)
 *   })
 *
 * Teksterne står som rigtig tekst (ikke inde i tegningen), så de kan læses
 * op, forstørres og oversættes, og budskabet ikke kun bæres af farver.
 * ----------------------------------------------------------------------------
 */

function escapeHtml(tekst) {
    return String(tekst ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

/*---- Pilene: hvor de rammer (x, y i en 200 x 200-tegning) og hvor de kommer fra. To rammer midten, tre rammer længere ude - "også dem, der ikke rammer midten, rammer stadig skiven" ----*/
const PILE = [
    { x: 100, y: 100, fraX: 186, fraY: 30 },
    { x: 108, y: 94, fraY: 6, fraX: 150 },
    { x: 150, y: 132, fraX: 198, fraY: 170 },
    { x: 46, y: 70, fraX: 4, fraY: 30 },
    { x: 70, y: 160, fraX: 20, fraY: 198 }
];

function pileSvg() {
    return PILE.map((p) => `
        <line x1="${p.fraX}" y1="${p.fraY}" x2="${p.x}" y2="${p.y}" class="maalskive-pil"/>
        <circle cx="${p.x}" cy="${p.y}" r="3.5" class="maalskive-pil-spids"/>`).join("");
}

/*---- Mærkaterne fordeles rundt i yderringen. Vinklerne er valgt, så de ikke dækker midten, og så fem stadig kan stå uden at overlappe på en smal skærm ----*/
const VINKLER = [-120, -40, 30, 150, 210];

function etiketHtml(tekst, i) {
    const vinkel = (VINKLER[i % VINKLER.length] * Math.PI) / 180;
    const venstre = 50 + 38 * Math.cos(vinkel);
    const top = 50 + 38 * Math.sin(vinkel);
    return `<li class="maalskive-etiket" style="left:${venstre.toFixed(1)}%;top:${top.toFixed(1)}%">${escapeHtml(tekst)}</li>`;
}

export function maalskiveHtml({ beskrivelse = "", midte = "", etiketter = [], pile = false, lille = false } = {}) {
    const maerkater = etiketter.filter(Boolean).slice(0, 5);
    return `
        <figure class="maalskive${lille ? " maalskive--lille" : ""}">
            <div class="maalskive-flade">
                <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
                    <circle cx="100" cy="100" r="96" class="maalskive-ring maalskive-ring--1"/>
                    <circle cx="100" cy="100" r="70" class="maalskive-ring maalskive-ring--2"/>
                    <circle cx="100" cy="100" r="44" class="maalskive-ring maalskive-ring--3"/>
                    <circle cx="100" cy="100" r="20" class="maalskive-ring maalskive-ring--4"/>
                    ${pile ? pileSvg() : ""}
                </svg>
                ${midte ? `<p class="maalskive-midte">${escapeHtml(midte)}</p>` : ""}
                ${maerkater.length ? `<ul class="maalskive-etiketter">${maerkater.map(etiketHtml).join("")}</ul>` : ""}
            </div>
            ${beskrivelse ? `<figcaption class="hvem-skjult">${escapeHtml(beskrivelse)}</figcaption>` : ""}
        </figure>`;
}
