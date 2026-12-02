/*----------------------------------------------------------------------------
 * DUF — brugerens udgangspunkt i Branding (svaret `erfaring`)
 * ----------------------------------------------------------------------------
 * `erfaring` siger, om brugeren allerede har klienter ("klienter") eller er
 * nystartet / under uddannelse ("nystartet"). Svaret styrer de nystartede
 * udgaver af teksterne i Brandings rum (jf. "Varianter for nystartede" i
 * docs/duf-manuskript-hvem-er-du.md).
 *
 * Hvorfor en egen fil: når Brandings åbningsrum er bygget, skal svaret kun besvares dér, ÉN gang. Indtil da spørger rummene selv med det gemte svar forvalgt (se hentBrandingUdgangspunkt).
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

/*---- Side-id'et på Brandings åbningsrum. Kun et svar derfra får de andre rum til at springe deres eget spørgsmål over (se hentBrandingUdgangspunkt) ----*/
export const VELKOMMEN_BRANDING_ID = "velkommen-branding";

/*---- Returnerer { erfaring, kilde } eller null, hvis brugeren ikke har svaret endnu (eller har fravalgt browserlagring). `kilde` er side-id'et på det rum, hvor hun svarede.
Heidi 2026-11-29: indtil Brandings åbningsrum findes, spørger rummene altid selv (med det gemte svar forvalgt, så det kan ændres). Når åbningsrummet er bygget og gemmer med kilde VELKOMMEN_BRANDING_ID, springer rummene spørgsmålet over ----*/
export async function hentBrandingUdgangspunkt() {
    try {
        const output = await getSideOutput(BRANDING_UDGANGSPUNKT_ID);
        const erfaring = output?.data?.erfaring;
        if (!Object.values(ERFARING).includes(erfaring)) return null;
        return { erfaring, kilde: output.data.kilde ?? null };
    } catch {
        return null;
    }
}

/*---- Kun svaret: "klienter", "nystartet" eller null. Til rum, der bare skal vise de rigtige tekster ----*/
export async function hentErfaring() {
    return (await hentBrandingUdgangspunkt())?.erfaring ?? null;
}

/*---- Gemmer svaret og hvor det blev givet (`kilde` = side-id) og bevarer evt. andre felter, som Brandings åbningsrum senere lægger i samme post ----*/
export async function gemErfaring(erfaring, kilde) {
    try {
        const output = await getSideOutput(BRANDING_UDGANGSPUNKT_ID);
        await saveSideOutput(BRANDING_UDGANGSPUNKT_ID, { ...(output?.data || {}), erfaring, kilde }, "");
    } catch {
        /* Kan svaret ikke gemmes, spørger rummet bare igen næste gang */
    }
}
