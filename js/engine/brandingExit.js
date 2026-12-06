/*----------------------------------------------------------------------------
 * DUF — centralt navigationsmål for rummene i Branding
 * ----------------------------------------------------------------------------
 * Samme idé som js/engine/exit.js (Visuelt udtryk for din praksis), jf.
 * "Når I bygger det næste vækstområde" i docs/duf-vaekstrum-motor.md.
 *
 * Når et rum i Branding slutter (saveAndFinish) eller brugeren går ud
 * undervejs (exitRoom), sendes hun til Brandings "vælg rum"-side - aldrig til
 * den offentlige forside (branding.html). Så bliver hun inde i emnet, og en
 * senere betalingsmur kan ligge ét sted.
 *
 * Skal målet ændres, sker det her - ikke i hvert rums motor.
 * ----------------------------------------------------------------------------
 */

export const BRANDING_HUB = "vaelg-rum-branding.html";

/*---- "Opdatér med det, jeg har hørt": åbner V.1 i "Hvem kan du bedst hjælpe?", når rummet er gennemført (ellers starter rummet som normalt). Bruges af kortet på vælg rum-siden (js/data/vaelgRumBranding.js) og senere af brandguidens del 03 - link til denne adresse i stedet for at skrive den igen ----*/
export const VEND_TILBAGE_HREF = "hvem-kan-du-hjaelpe.html?vend=tilbage";
