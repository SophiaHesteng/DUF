/*----------------------------------------------------------------------------
 * DUF — idé-banken (midlertidig, simpel udgave)
 * ----------------------------------------------------------------------------
 * Idé-banken er tænkt som et sted på tværs af hele DUF, hvor brugeren kan
 * lægge ord og tanker, hun vil huske (fx til et navn eller en overskrift).
 * Den findes ikke som side endnu. Indtil den bygges, gemmes idéerne her som
 * en simpel liste i én post i lageret (IDE_BANK_ID) via storage.js, så intet
 * går tabt, og den rigtige idé-bank senere kan læse dem.
 *
 * Hver idé: { tekst, kilde, dato }. `kilde` er side-id'et + boblen, den kom
 * fra (fx "hvem-er-du 2.4"), så idé-banken senere kan vise, hvor den opstod.
 * ----------------------------------------------------------------------------
 */

import { getSideOutput, saveSideOutput } from "./storage.js";

export const IDE_BANK_ID = "ide-bank";

export async function hentIdeer() {
    try {
        const output = await getSideOutput(IDE_BANK_ID);
        return Array.isArray(output?.data?.ideer) ? output.data.ideer : [];
    } catch {
        return [];
    }
}

/*---- Returnerer true, hvis idéen blev gemt (false fx ved fravalgt browserlagring), så skærmen kan sige det ærligt ----*/
export async function tilfoejIde(tekst, kilde) {
    const ren = String(tekst || "").trim();
    if (!ren) return false;

    try {
        const ideer = await hentIdeer();
        ideer.push({ tekst: ren, kilde, dato: new Date().toISOString() });
        const resultat = await saveSideOutput(IDE_BANK_ID, { ideer }, "");
        return resultat.ok;
    } catch {
        return false;
    }
}
