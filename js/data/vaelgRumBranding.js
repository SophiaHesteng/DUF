/*----------------------------------------------------------------------------
 * DUF — kortene på Brandings "vælg rum"-side (vaelg-rum-branding.html)
 * ----------------------------------------------------------------------------
 * Ret tekster og rækkefølge her. Siden bygges af js/vaelgRumBranding.js.
 *
 * Hvert kort:
 *   id          = rummets side-id (samme som filnavnet uden .html). Bruges til
 *                 at finde ud af, om rummet er gennemført (getSavedSideIds()
 *                 i js/storage/storage.js) eller påbegyndt (getSidePosition()).
 *   titel       = rummets navn, som brugeren ser det.
 *   beskrivelse = én linje om, hvad rummet handler om.
 *   href        = rummets side, eller null, hvis rummet ikke er bygget endnu.
 *                 Så vises kortet med "Kommer snart" og kan ikke klikkes.
 *
 *   ekstraLink  = (valgfri) et ekstra link under knappen: { tekst, href,
 *                 kunNaarGennemfoert }. Med kunNaarGennemfoert: true vises det
 *                 kun, når rummet er gennemført (fx "Opdatér med det, jeg har
 *                 hørt" i Hvem kan du bedst hjælpe?).
 *
 * Grupperne vises i den rækkefølge, de står her. `taelles: true` betyder, at
 * gruppens rum tæller med i overblikket øverst ("Du har været igennem 1 af 4").
 *
 * Brug ikke de interne ord "vækstrum" eller "vækstområde" i teksterne her
 * (jf. CLAUDE.md) - siden er brugertekst.
 * ----------------------------------------------------------------------------
 */

import { VEND_TILBAGE_HREF } from "../engine/brandingExit.js";

export const tekster = {
    overblik: "Du har været igennem {antal} af {total} rum om branding.",
    overblikIngen: "Du har ikke været i nogen af rummene endnu. Vælg det, der giver mest mening for dig lige nu.",
    gennemfoert: "✓ Gennemført",
    paabegyndt: "Påbegyndt – du kan fortsætte, hvor du slap",
    kommerSnart: "Kommer snart",
    gaaTil: "Gå til {titel}"
};

export const grupper = [
    {
        overskrift: "Start her",
        kort: [
            {
                id: "velkommen-branding",
                titel: "Velkommen til Branding",
                beskrivelse: "Hvor du står med din praksis, og hvad det betyder for resten af dit arbejde med branding.",
                href: null
            }
        ]
    },
    {
        overskrift: "Rummene om branding",
        taelles: true,
        kort: [
            {
                id: "hvem-er-du",
                titel: "Hvem er du som behandler?",
                beskrivelse: "Hvorfor din praksis findes, hvad den står for, og hvordan den skal opleves.",
                href: "hvem-er-du.html"
            },
            {
                /*---- id = rummets side-id (filnavnet uden .html), så "✓ Gennemført" virker. Hed "tone-of-voice" før 2026-12-01 ----*/
                id: "saadan-lyder-din-praksis",
                titel: "Sådan lyder din praksis",
                beskrivelse: "Hvordan din praksis skal lyde, når du skriver og taler om den.",
                href: "saadan-lyder-din-praksis.html"
            },
            {
                id: "vaerdi-og-plads",
                titel: "Din værdi og plads på markedet",
                beskrivelse: "Din metode, dit budskab og dit svar på \"hvorfor dig?\".",
                href: null
            },
            {
                id: "hvem-kan-du-hjaelpe",
                titel: "Hvem kan du bedst hjælpe?",
                beskrivelse: "Hvem du helst vil arbejde med, og hvem du gør den største forskel for.",
                href: "hvem-kan-du-hjaelpe.html",
                ekstraLink: { tekst: "Opdatér med det, jeg har hørt", href: VEND_TILBAGE_HREF, kunNaarGennemfoert: true }
            }
        ]
    },
    {
        overskrift: "Saml det hele",
        kort: [
            {
                id: "brandguide",
                titel: "Din brandguide",
                beskrivelse: "Her samler du det, du har lavet i rummene, i din egen brandguide.",
                href: null
            }
        ]
    }
];
