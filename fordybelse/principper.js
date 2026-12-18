// FORDYBELSESPROJEKT – kun til præsentationen. Slet hele mappen /fordybelse efter bedømmelsen.
//
// Sådan virker det:
// 1. Listen PRINCIPPER herunder har de 8 principper fra Fordybelsesspor I.
// 2. "find" er en lille funktion, der finder de elementer på siden, princippet handler om.
// 3. Klikker man på et princip, får de elementer en sort kasse (klassen .princip-markering),
//    siden scroller hen til det første, og forklaringen vises under princippet.
//
// Tekster: "navn" er fra listen i Fordybelsesspor I, "forklaring" er fra afleveringen til Fordybelsesspor II.
// Vil du ændre en tekst, så ret den direkte her.

// Hjælper: find elementer, hvis tekst indeholder et bestemt stykke tekst
function medTekst(selector, tekst) {
    return [...document.querySelectorAll(selector)].filter((el) => el.textContent.includes(tekst));
}

// Hjælper: find det panel (section), hvis overskrift indeholder en bestemt tekst
function sektion(overskrift) {
    return medTekst("main section h2", overskrift).map((h) => h.closest("section"));
}

const PRINCIPPER = [
    {
        navn: "1. Lav en grundig SEO-analyse, før I skriver",
        forklaring: "Analysen viste at søgeord som ”egen praksis” eller ”egen klinik” refererer mest af alt til praktiserende lægers verden. Produktionen heri er dog af mere generel karakter, men har brugt titlerne som konkrete eksempler i de forskellige artikler.",
        find: () => [document.querySelector("main h1")],
    },
    {
        navn: "2. Hav fokus på sidens intention",
        forklaring: "Det giver mening at fokusere content clusters efter intentionen bag søgningen.",
        find: () => [document.querySelector("main h1"), document.querySelector("main section .section-subheading")],
    },
    {
        navn: "3. Brug long tail-søgeord, og forbind dem i content clusters",
        forklaring: "Et ret bredt og generelt spørgsmål, men som kan bakkes op af artikler, der specifikt nævner zoneterapeuter, healere og andre former for behandlere i sit indhold.",
        // H1 (long tail-spørgsmålet) + links til de små artikler i clusteret
        find: () => [
            document.querySelector("main h1"),
            ...document.querySelectorAll('main a[href$=".html"]:not([href^="../"])'),
        ],
    },
    {
        navn: "4. Skab indhold til mennesket først",
        forklaring: "Eksterne links som Google Search Central i afsnittet om hvordan Google virker, samt link til min LinkedIn profil under overskriften bygger troværdighed idet jeg forbinder artiklen med pålidelige kilder og bekræftelse på at jeg er et ægte menneske.",
        find: () => [
            document.querySelector(".article-meta span:nth-child(2)"),
            ...document.querySelectorAll('main a[target="_blank"]'),
            ...sektion("Trin 2"),
        ],
    },
    {
        navn: "5. Svar direkte og hurtigt på læserens spørgsmål",
        forklaring: "Overskriften er et spørgsmål som kort besvares allerede i introduktionen.",
        find: () => [document.querySelector("main h1"), document.querySelector("main section .section-subheading")],
    },
    {
        navn: "6. Undgå løfter om helbred og økonomi",
        forklaring: "YMYL er emner, hvor der er skærpede krav til E-E-A-T.",
        find: () => medTekst("main p", "Your Money or Your Life"),
    },
    {
        navn: "7. Brug links, når det er relevant",
        forklaring: "Resten af artiklen uddyber svaret og har interne links til andre relaterede artikler, som tilsammen udgør et content cluster.",
        find: () => [...document.querySelectorAll("main .section-body a")],
    },
    {
        navn: "8. Gør indholdet teknisk let at læse",
        forklaring: "Den faste struktur der går igen i artiklerne gør indholdet letlæseligt for både mennesker og maskiner. Derudover er der brugt semantiske tags og alt tekster, ligesom robots.txt ikke blokerer for AI’s adgang.",
        find: () => [...document.querySelectorAll("main h2, main h3, main figure")],
    },
];

// Fjern alle sorte kasser
function ryd() {
    document.querySelectorAll(".princip-markering").forEach((el) => el.classList.remove("princip-markering"));
}

function byg() {
    // Knappen
    const knap = document.createElement("button");
    knap.className = "princip-knap";
    knap.type = "button";
    // Menuen er åben fra start, så principperne kan ses med det samme
    knap.textContent = "Skjul principper";
    knap.setAttribute("aria-expanded", "true");

    // Menuen
    const menu = document.createElement("div");
    menu.className = "princip-menu";
    menu.hidden = false;
    menu.innerHTML = "<h2>Principper fra Fordybelsesspor I</h2><ol></ol>";
    const liste = menu.querySelector("ol");

    PRINCIPPER.forEach((princip) => {
        const li = document.createElement("li");
        const valg = document.createElement("button");
        valg.type = "button";
        valg.textContent = princip.navn;
        valg.setAttribute("aria-pressed", "false");
        const forklaring = document.createElement("p");
        forklaring.className = "princip-forklaring";
        forklaring.textContent = princip.forklaring;
        forklaring.hidden = true;

        valg.addEventListener("click", () => {
            const varValgt = valg.getAttribute("aria-pressed") === "true";
            // Nulstil alle
            ryd();
            liste.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", "false"));
            liste.querySelectorAll(".princip-forklaring").forEach((p) => (p.hidden = true));
            if (varValgt) return; // klik igen = slå fra

            valg.setAttribute("aria-pressed", "true");
            forklaring.hidden = false;
            const elementer = princip.find().filter(Boolean);
            elementer.forEach((el) => el.classList.add("princip-markering"));
            if (elementer[0]) elementer[0].scrollIntoView({ behavior: "smooth", block: "center" });
        });

        li.append(valg, forklaring);
        liste.append(li);
    });

    knap.addEventListener("click", () => {
        menu.hidden = !menu.hidden;
        knap.setAttribute("aria-expanded", String(!menu.hidden));
        knap.textContent = menu.hidden ? "Vis principper" : "Skjul principper";
        if (menu.hidden) ryd();
    });

    document.body.append(menu, knap);
}

byg();
