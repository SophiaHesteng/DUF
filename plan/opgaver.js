/*
  Praktikplanen: personer og opgaver.
  Det er den eneste fil, der skal rettes, når planen ændres. Siden (plan.js) læser den bare.

  Ligger som en almindelig .js-fil (ikke .json), så siden også virker, når index.html
  åbnes direkte fra computeren uden en server. En .json-fil kan browseren ikke hente dér.

  Felter på en opgave:
    id      – et tal, der ikke må bruges af andre opgaver
    titel   – kort, gerne verbum + hvad
    ejere   – en eller flere af nøglerne i "personer" herunder, fx ["heidi"] eller ["heidi", "sophia"]
    dato    – "ÅÅÅÅ-MM-DD" for at sætte den på en dag i ugeplanen, eller null for to-do-listen
    tid     – valgfri, fx "10:00"
    status  – "ikke-startet", "i-gang" eller "faerdig"
    note    – valgfri, længere tekst. Linjeskift skrives som \n
    links   – valgfri, fx [{ tekst: "Figma", url: "https://..." }]
*/

window.PRAKTIKPLAN = {
    start: "2027-01-04", // mandag i praktikkens første uge
    uger: 12,            // til og med søndag 28. marts 2027

    // Farverne er taget fra DUF's paletter i css/_colors.scss
    personer: {
        heidi:  { navn: "Heidi",  farve: "#DE5B23" },
        marcus: { navn: "Marcus", farve: "#2A78D6" },
        sophia: { navn: "Sophia", farve: "#1BAF7A" },
        alle:   { navn: "Fælles", farve: "#4A3AA7" }
    },

    opgaver: [
        {
            id: 1,
            titel: "Kickoff: aftal ugerytme for praktikken",
            ejere: ["alle"],
            dato: "2027-01-04",
            tid: "09:00",
            status: "ikke-startet",
            note: "Eksempel – ret eller slet.\nHvornår mødes vi, og hvornår planlægger vi ugen?"
        },
        {
            id: 2,
            titel: "Undersøg om OnPay kan lave løbende adgangsstyring",
            ejere: ["heidi"],
            dato: "2027-01-05",
            status: "ikke-startet",
            note: "Fra Trello. Svaret (ja/nej + begrundelse) skrives her i noten.\nSpec: \"DUF Teknisk - Betalingsmur\" i Claude-projektet.",
            links: [{ tekst: "OnPay", url: "https://onpay.io" }]
        },
        {
            id: 3,
            titel: "Byg login til DUF vækstunivers",
            ejere: ["sophia", "heidi"],
            dato: null,
            status: "ikke-startet",
            note: "Fra Trello-listen Praktik-periode."
        },
        {
            id: 4,
            titel: "Søgefunktion",
            ejere: ["sophia"],
            dato: null,
            status: "ikke-startet",
            note: "Fra Trello-listen Praktik-periode."
        },
        {
            id: 5,
            titel: "Sæt bohemi.dk op som portal",
            ejere: ["heidi"],
            dato: null,
            status: "ikke-startet",
            note: "Indhold og acceptkriterier udfyldes, når opgaven tages op."
        }
    ]
};
