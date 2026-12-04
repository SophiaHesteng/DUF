/*----------------------------------------------------------------------------
 * DUF — fælles datakilde for Se også-skilte (js/components/seOgsaa.js)
 * ----------------------------------------------------------------------------
 * Ét sted for et måls navn og farveklasse, så de ikke duplikeres pr. boble.
 * Den korte, kontekst-specifikke linje ("tekst") skrives derimod pr. boble, hvor
 * skiltet bruges (fx i js/data/logo.js) - samme mål kan pege med forskellig
 * ordlyd forskellige steder (jf. docs/duf-manuskript-logo.md, hvor "Din
 * identitet" har én tekst i Boble 1.3a og en anden i 2B.4).
 *
 * farveKlasse matcher modifier-klasserne i css/_components.scss
 * (.se-ogsaa-skilt--<farveKlasse>), som igen bruger emnets egen
 * Sass-farve fra css/_colors.scss - ingen farvekoder duplikeret her.
 * ----------------------------------------------------------------------------
 */

export const SE_OGSAA_MAAL = {
    "din-identitet": {
        navn: "Din identitet",
        emne: "Branding",
        farveKlasse: "branding"
        /*---- Branding-emnet er endnu ikke bygget, så der er ikke noget side-id at pege på endnu. Skiltet er rent informativt og ikke klikbart (Heidis beslutning 2026-09-21), så det blokerer ikke brugen her - href sættes bevidst ikke, jf. seOgsaa.js. ----*/
    },
    /*---- Brandings rum (brugt i Hvem er du som behandler?). De fleste er ikke bygget endnu - skiltet er kun informativt, så det er ikke et problem ----*/
    "velkommen-branding": {
        navn: "Velkommen til Branding",
        emne: "Branding",
        farveKlasse: "branding"
    },
    "vaerdi-og-plads": {
        navn: "Din værdi og plads på markedet",
        emne: "Branding",
        farveKlasse: "branding"
    },
    "hvem-kan-du-hjaelpe": {
        navn: "Hvem kan du bedst hjælpe?",
        emne: "Branding",
        farveKlasse: "branding"
    },
    /*---- Nøglen er rummets side-id (filnavnet uden .html). Hed "tone-of-voice" før 2026-12-01 ----*/
    "saadan-lyder-din-praksis": {
        navn: "Sådan lyder din praksis",
        emne: "Branding",
        farveKlasse: "branding"
    },
    /*---- Brugt i "Sådan lyder din praksis" (2.4 og 6.6) ----*/
    "hvem-er-du": {
        navn: "Hvem er du som behandler?",
        emne: "Branding",
        farveKlasse: "branding"
    },
    /*---- Brugt i "Sådan lyder din praksis" (3.5). Manuskriptet siger ikke, hvilket emne den hører under, så den står som sit eget emne uden farve (som Produktudvikling). Ikke bygget endnu - skiltet er kun informativt ----*/
    "den-gode-praksis": {
        navn: "Den gode praksis",
        emne: "Den gode praksis"
    },
    /*---- Brugt i "Hvem kan du bedst hjælpe?" (5.3). Emnets egen side findes (sociale-medier.html), men skiltet er kun informativt og har ingen farveklasse endnu (som Den gode praksis) ----*/
    "sociale-medier": {
        navn: "Sociale medier",
        emne: "Sociale medier"
    },
    produktudvikling: {
        navn: "Produktudvikling",
        emne: "Produkter & ydelser"
    },
    farver: {
        navn: "Farver",
        emne: "Visuelt udtryk for din praksis",
        farveKlasse: "visuelt"
    },
    logo: {
        navn: "Logo",
        emne: "Visuelt udtryk for din praksis",
        farveKlasse: "visuelt"
    },
    byggesten: {
        navn: "Byggesten",
        emne: "Visuelt udtryk for din praksis",
        farveKlasse: "visuelt"
    }
};
