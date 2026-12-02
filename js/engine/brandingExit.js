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
