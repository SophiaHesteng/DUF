/*----------------------------------------------------------------------------
 * DUF — testtilstand: vis manuskriptets boblenummer
 * ----------------------------------------------------------------------------
 * Boblelinjen i rammen tæller de skærme, brugeren faktisk ser. Den passer
 * derfor ikke med manuskriptets numre (fx er 3.5 "Boble 6", fordi hver værdi
 * i 3.4 er sin egen skærm). Det er rigtigt for brugeren, men gør det svært
 * for teamet at finde rundt, når de tester.
 *
 * Derfor:
 *   - Hver skærm i rammen får manuskriptets id som `data-boble="3.5"` på
 *     kortet (altid - det ses ikke, men kan findes med browserens
 *     udviklerværktøj).
 *   - Åbnes siden med ?test=1 i adressen (fx hvem-er-du.html?test=1), står
 *     id'et også i et lille mærke i kortets øverste højre hjørne:
 *     "Manuskript: 3.5". Uden ?test=1 vises intet.
 *
 * Brug: send `manuskriptId` med til rumRammeHtml() (js/components/rumRamme.js).
 * Et rum, der ikke gør det, ser ud præcis som før.
 * ----------------------------------------------------------------------------
 */

/*---- Læses fra adressen hver gang, så det også virker, hvis siden åbnes direkte med ?test=1 midt i et rum ----*/
export function erTestTilstand() {
    return new URLSearchParams(window.location.search).get("test") === "1";
}

/*---- Attributterne til kortet. `data-test-tilstand` bruges af CSS'en til at placere mærket i hjørnet ----*/
export function manuskriptAttributter(manuskriptId) {
    if (!manuskriptId) return "";
    return `data-boble="${manuskriptId}"${erTestTilstand() ? " data-test-tilstand" : ""}`;
}

export function testMaerkeHtml(manuskriptId) {
    if (!manuskriptId || !erTestTilstand()) return "";
    return `<p class="test-maerke">Manuskript: ${manuskriptId}</p>`;
}
