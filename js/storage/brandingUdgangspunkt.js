/*----------------------------------------------------------------------------
 * DUF — brugerens udgangspunkt i Branding (svaret `erfaring`)
 * ----------------------------------------------------------------------------
 * `erfaring` siger, om brugeren allerede har klienter ("klienter") eller er
 * nystartet / under uddannelse ("nystartet"). Svaret styrer de nystartede
 * udgaver af teksterne i Brandings rum (jf. "Varianter for nystartede" i
 * docs/duf-manuskript-hvem-er-du.md).
 *
 * Hvorfor en egen fil: svaret skal kun besvares ÉN gang i hele Branding.
 * Det sættes i Brandings åbningsrum (findes ikke endnu) eller i det første
 * rum, brugeren går ind i (i dag "Hvem er du som behandler?", Boble 1.6).
 * Alle Brandings rum læser og skriver det herfra, så ingen af dem skal kende
 * de andres dataform. Samme idé som js/storage/udgangspunkt.js i Visuelt
 * udtryk for din praksis.
 *
 * Svaret ligger i sin egen post i lageret (BRANDING_UDGANGSPUNKT_ID) via
 * storage.js. Posten er ikke et rum, så den giver ikke "✓ Gennemført" på
 * vælg rum-siden (den markerer kun kort med et kendt rum-id).
 * ----------------------------------------------------------------------------
 */

import { getSideOutput, saveSideOutput } from "./storage.js";

export const BRANDING_UDGANGSPUNKT_ID = "branding-udgangspunkt";

export const ERFARING = { klienter: "klienter", nystartet: "nystartet" };

/*---- Returnerer "klienter", "nystartet" eller null, hvis brugeren ikke har svaret endnu (eller har fravalgt browserlagring) - så spørger rummet selv ----*/
export async function hentErfaring() {
    try {
        const output = await getSideOutput(BRANDING_UDGANGSPUNKT_ID);
        const erfaring = output?.data?.erfaring;
        return Object.values(ERFARING).includes(erfaring) ? erfaring : null;
    } catch {
        return null;
    }
}

/*---- Gemmer svaret og bevarer evt. andre felter, som Brandings åbningsrum senere lægger i samme post ----*/
export async function gemErfaring(erfaring) {
    try {
        const output = await getSideOutput(BRANDING_UDGANGSPUNKT_ID);
        await saveSideOutput(BRANDING_UDGANGSPUNKT_ID, { ...(output?.data || {}), erfaring }, "");
    } catch {
        /* Kan svaret ikke gemmes, spørger rummet bare igen næste gang */
    }
}
