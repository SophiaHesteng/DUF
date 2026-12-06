/*----------------------------------------------------------------------------
 * DUF — Brandings brandguide (fælles lager for Brandings rum)
 * ----------------------------------------------------------------------------
 * Brandguiden er Brandings "fælles samling": den samler det, brugeren laver i
 * de enkelte rum, ét sted. Selve brandguide-siden findes ikke endnu. Indtil
 * da gemmer rummene deres del her, så siden senere kan læse det hele herfra -
 * uden at skulle kende hvert rums egne svar. Samme idé som
 * js/storage/brandingUdgangspunkt.js (ét lille modul, én post i lageret).
 *
 * Det hele ligger i ÉN post i lageret (BRANDGUIDE_ID) via storage.js, altså
 * kun i brugerens egen browser. Posten er ikke et rum, så den giver ikke
 * "✓ Gennemført" på vælg rum-siden (den markerer kun kort med et kendt rum-id).
 *
 * Postens form (hvert rum ejer sine egne nøgler):
 *   del01        - Identitet, fra "Hvem er du som behandler?" (7.4):
 *                  { why, drivkraefter, vaerdier, personlighed, markeringer, dato, ... }
 *   arenaTillaeg - personligt tillæg fra Hvem er du (7.3/7.4), kun hvis hun
 *                  valgte at gemme det: { lytterTil, ikkeStyre, spoergerMig, dato }
 *   del04        - Stemme, fra "Sådan lyder din praksis" (6.5):
 *                  { toneBrief, tjekliste, markering, dato }
 *   toneBrief    - fra "Sådan lyder din praksis" (6.5):
 *                  { huskeseddel, karakter, retning, sprog, saadanIkkeSaadan, tekstproeve, dato }
 *   del03        - Målgruppe, fra "Hvem kan du bedst hjælpe?" (6.1, opdateres i V.1):
 *                  { formulering, mennesker, maalgruppeOrd, saetningTilDem, markering,
 *                    vendeTilbage, hoert, dato }. `markering` vælger brugeren selv -
 *                  koden ændrer den aldrig.
 *   biografi     - { hvemErDu: {...} (Hvem er du 7.5), stemme: {...} (Sådan lyder din praksis 6.4),
 *                    maalgruppe: { toLinjer, medIBiografi, dato } (Hvem kan du bedst hjælpe? 6.2) }
 *
 * Brug:
 *   await gemBrandguideDel("del01", data);
 *   await gemBrandguideDel("biografi.hvemErDu", data);  // punktum = "inde i"
 *   await gemBrandguideDel("arenaTillaeg", null);       // null fjerner delen
 *   const guide = await hentBrandguide();                // hele posten eller null
 *
 * Hvor andre rum kan læse Hvem er du's svar: se kommentaren ved
 * saveAndFinish() i js/engine/hvemErDuEngine.js.
 * ----------------------------------------------------------------------------
 */

import { getSideOutput, saveSideOutput } from "./storage.js";

export const BRANDGUIDE_ID = "branding-brandguide";

/*---- Hele brandguiden, eller null, hvis intet er gemt endnu (eller browserlagring er fravalgt) ----*/
export async function hentBrandguide() {
    try {
        const output = await getSideOutput(BRANDGUIDE_ID);
        return output?.data ?? null;
    } catch {
        return null;
    }
}

/*---- Gemmer én del og lader de andre dele stå. Ét punktum i nøglen betyder "inde i" (fx "biografi.hvemErDu" røres uden at "biografi.stemme" forsvinder). `data` = null fjerner delen.
Returnerer true, hvis det blev gemt (false fx ved fravalgt browserlagring), så skærmen kan sige det ærligt ----*/
export async function gemBrandguideDel(noegle, data) {
    try {
        const guide = (await hentBrandguide()) || {};
        const [yder, inder] = String(noegle).split(".");

        if (inder) {
            const gruppe = { ...(guide[yder] || {}) };
            if (data === null) delete gruppe[inder];
            else gruppe[inder] = data;
            guide[yder] = gruppe;
        } else if (data === null) {
            delete guide[yder];
        } else {
            guide[yder] = data;
        }

        const resultat = await saveSideOutput(BRANDGUIDE_ID, guide, "");
        return resultat.ok;
    } catch {
        return false;
    }
}
