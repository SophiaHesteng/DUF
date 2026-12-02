/*----------------------------------------------------------------------------
 * DUF — idé-bankens lager
 * ----------------------------------------------------------------------------
 * Idé-banken er et sted på tværs af hele DUF, hvor brugeren kan lægge ord og
 * tanker, hun vil huske (fx til et navn eller en overskrift). Denne fil er
 * kun lageret. Det, brugeren ser (hint-feltet, linket i rammen og panelet),
 * ligger i js/components/ideBank.js.
 *
 * Idéerne gemmes som en liste i én post i lageret (IDE_BANK_ID) via
 * storage.js. Posten hører ikke til et bestemt rum, så alle rum og en senere
 * idé-bank-side kan læse og skrive den.
 *
 * Hver idé: { id, tekst, kilde, dato }.
 *   id    = unikt, så en idé kan slettes, selvom to idéer har samme tekst.
 *   kilde = side-id + boble, den kom fra (fx "hvem-er-du 2.4"), så idé-
 *           bankens side senere kan vise, hvor den opstod.
 * ----------------------------------------------------------------------------
 */

import { getSideOutput, saveSideOutput } from "./storage.js";

export const IDE_BANK_ID = "ide-bank";

function nytId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function hentIdeer() {
    try {
        const output = await getSideOutput(IDE_BANK_ID);
        const ideer = Array.isArray(output?.data?.ideer) ? output.data.ideer : [];
        /*---- Idéer gemt før id'et blev indført (test af fase 1) får deres dato som id ----*/
        return ideer.map((ide) => ({ ...ide, id: ide.id ?? ide.dato }));
    } catch {
        return [];
    }
}

async function gemIdeer(ideer) {
    const resultat = await saveSideOutput(IDE_BANK_ID, { ideer }, "");
    return resultat.ok;
}

/*---- Returnerer true, hvis idéen blev gemt (false fx ved fravalgt browserlagring), så skærmen kan sige det ærligt ----*/
export async function tilfoejIde(tekst, kilde) {
    const ren = String(tekst || "").trim();
    if (!ren) return false;

    try {
        const ideer = await hentIdeer();
        ideer.push({ id: nytId(), tekst: ren, kilde, dato: new Date().toISOString() });
        return await gemIdeer(ideer);
    } catch {
        return false;
    }
}

export async function sletIde(id) {
    try {
        const ideer = await hentIdeer();
        return await gemIdeer(ideer.filter((ide) => ide.id !== id));
    } catch {
        return false;
    }
}
