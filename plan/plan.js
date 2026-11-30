/*
  Praktikplanen: tegner ugevisningen og to-do-listen ud fra window.PRAKTIKPLAN (opgaver.js).
  Siden ændrer aldrig selve opgaverne. Vil man rette noget, rettes det i opgaver.js.

  Hvor man går ind:
    - Ugevisningen:         tegnUge()
    - To-do-listen:         tegnListe()
    - En opgave på en dag:  opgaveKnap()
    - Popup med detaljer:   aabnDetaljer()
    - Personfiltret:        tegnPersoner()
*/
(function () {
    "use strict";

    const PLAN = window.PRAKTIKPLAN;
    if (!PLAN) {
        document.body.textContent = "Kunne ikke læse opgaver.js. Tjek, at filen ligger ved siden af index.html.";
        return;
    }

    const MAANEDER = ["januar", "februar", "marts", "april", "maj", "juni", "juli",
        "august", "september", "oktober", "november", "december"];
    const DAGE = ["mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag", "søndag"];
    const STATUS = { "ikke-startet": "Ikke startet", "i-gang": "I gang", "faerdig": "Færdig" };
    // I gang står øverst i listen, færdige nederst
    const STATUS_RAEKKEFOELGE = { "i-gang": 0, "ikke-startet": 1, "faerdig": 2 };

    /* ---------- Datoer ----------
       Datoerne laves som lokal tid (ikke new Date("2027-01-04"), som tolkes som UTC),
       ellers kan en opgave hoppe en dag ved midnat. */

    function tilDato(tekst) {
        const [aar, maaned, dag] = tekst.split("-").map(Number);
        return new Date(aar, maaned - 1, dag);
    }

    function tilTekst(dato) {
        const m = String(dato.getMonth() + 1).padStart(2, "0");
        const d = String(dato.getDate()).padStart(2, "0");
        return `${dato.getFullYear()}-${m}-${d}`;
    }

    function plusDage(dato, antal) {
        const ny = new Date(dato);
        ny.setDate(ny.getDate() + antal);
        return ny;
    }

    // Math.round i stedet for floor: skiftet til sommertid gør én dag 23 timer lang
    function dageMellem(fra, til) {
        return Math.round((til - fra) / 86400000);
    }

    const START = tilDato(PLAN.start);
    const ANTAL_UGER = PLAN.uger;

    function ugeFor(dato) {
        return Math.floor(dageMellem(START, dato) / 7);
    }

    function iPerioden(datoTekst) {
        const uge = ugeFor(tilDato(datoTekst));
        return uge >= 0 && uge < ANTAL_UGER;
    }

    function idag() {
        const nu = new Date();
        return new Date(nu.getFullYear(), nu.getMonth(), nu.getDate());
    }

    function ugeIdag() {
        return Math.min(Math.max(ugeFor(idag()), 0), ANTAL_UGER - 1);
    }

    // Ugen står i adressen (#uge-3), så man kan sende et link til en bestemt uge
    function ugeFraAdresse() {
        const fund = location.hash.match(/^#uge-(\d+)$/);
        if (!fund) return null;
        const nr = Number(fund[1]);
        return nr >= 1 && nr <= ANTAL_UGER ? nr - 1 : null;
    }

    function kortDato(dato) {
        return `${dato.getDate()}. ${MAANEDER[dato.getMonth()].slice(0, 3)}.`;
    }

    function langDato(dato) {
        const ugedag = DAGE[(dato.getDay() + 6) % 7]; // getDay() starter søndag, DUF's uge starter mandag
        return `${ugedag} ${dato.getDate()}. ${MAANEDER[dato.getMonth()]}`;
    }

    function ugeTekst(uge) {
        const fra = plusDage(START, uge * 7);
        const til = plusDage(fra, 4);
        const periode = fra.getMonth() === til.getMonth()
            ? `${fra.getDate()}.–${til.getDate()}. ${MAANEDER[til.getMonth()]}`
            : `${fra.getDate()}. ${MAANEDER[fra.getMonth()]} – ${til.getDate()}. ${MAANEDER[til.getMonth()]}`;
        return { uge: `Uge ${uge + 1} af ${ANTAL_UGER}`, periode };
    }

    /* ---------- Tilstand ----------
       Hvilken uge der vises, og hvilke personer der er slået fra i filtret. */

    const tilstand = {
        uge: ugeFraAdresse() ?? ugeIdag(),
        skjulte: new Set()
    };

    /* ---------- Hjælpere ---------- */

    // Al tekst sættes med textContent, så tegn som < og & i en note aldrig bliver til kode
    function el(tag, klasse, tekst) {
        const element = document.createElement(tag);
        if (klasse) element.className = klasse;
        if (tekst !== undefined) element.textContent = tekst;
        return element;
    }

    function person(noegle) {
        return PLAN.personer[noegle] || { navn: noegle, farve: "#7B8582" };
    }

    function ejere(opgave) {
        return opgave.ejere && opgave.ejere.length ? opgave.ejere : ["alle"];
    }

    // En opgave med flere ejere vises, så længe mindst én af dem er slået til
    function synlig(opgave) {
        return ejere(opgave).some((e) => !tilstand.skjulte.has(e));
    }

    function sorter(a, b) {
        const s = STATUS_RAEKKEFOELGE[a.status] - STATUS_RAEKKEFOELGE[b.status];
        if (s !== 0) return s;
        return (a.tid || "").localeCompare(b.tid || "") || a.id - b.id;
    }

    /* ---------- Personfiltret ---------- */

    function tegnPersoner() {
        const boks = document.getElementById("personer");
        boks.replaceChildren();
        Object.keys(PLAN.personer).forEach((noegle) => {
            const p = person(noegle);
            const knap = el("button", "person");
            knap.type = "button";
            knap.style.setProperty("--farve", p.farve);
            // aria-pressed fortæller skærmlæsere, om personen er slået til
            knap.setAttribute("aria-pressed", String(!tilstand.skjulte.has(noegle)));
            knap.append(el("span", "prik"), el("span", "", p.navn));
            knap.addEventListener("click", () => {
                if (tilstand.skjulte.has(noegle)) tilstand.skjulte.delete(noegle);
                else tilstand.skjulte.add(noegle);
                tegnAlt();
            });
            boks.append(knap);
        });
    }

    /* ---------- En opgave ---------- */

    function opgaveKnap(opgave, visDato) {
        const knap = el("button", `opgave status-${opgave.status}`);
        knap.type = "button";
        // Første ejers farve giver kanten, alle ejere får en prik
        knap.style.setProperty("--farve", person(ejere(opgave)[0]).farve);

        const prikker = el("span", "opgave-prikker");
        prikker.setAttribute("aria-hidden", "true");
        ejere(opgave).forEach((e) => {
            const prik = el("span", "prik");
            prik.style.setProperty("--farve", person(e).farve);
            prikker.append(prik);
        });

        const tekst = el("span", "opgave-tekst");
        if (opgave.tid) tekst.append(el("span", "opgave-tid", opgave.tid));
        tekst.append(el("span", "opgave-titel", opgave.titel));
        if (visDato && opgave.dato) tekst.append(el("span", "opgave-meta", kortDato(tilDato(opgave.dato))));

        knap.append(prikker, tekst);
        if (opgave.status !== "ikke-startet") {
            knap.append(el("span", "opgave-status", opgave.status === "faerdig" ? "✓" : STATUS[opgave.status]));
        }

        const navne = ejere(opgave).map((e) => person(e).navn).join(", ");
        knap.setAttribute("aria-label", `${opgave.titel}. ${navne}. ${STATUS[opgave.status]}. Vis detaljer`);
        knap.addEventListener("click", () => aabnDetaljer(opgave));
        return knap;
    }

    /* ---------- Popup med detaljer ---------- */

    const dialog = document.getElementById("detaljer");

    function aabnDetaljer(opgave) {
        document.getElementById("detaljer-titel").textContent = opgave.titel;

        const fakta = document.getElementById("detaljer-fakta");
        fakta.replaceChildren();
        const raekke = (navn, vaerdi) => fakta.append(el("dt", "", navn), vaerdi);

        const hvem = el("dd", "detaljer-hvem");
        ejere(opgave).forEach((e) => {
            const navn = el("span", "person-maerke");
            navn.style.setProperty("--farve", person(e).farve);
            navn.append(el("span", "prik"), el("span", "", person(e).navn));
            hvem.append(navn);
        });
        raekke("Hvem", hvem);
        raekke("Hvornår", el("dd", "", opgave.dato
            ? langDato(tilDato(opgave.dato)) + (opgave.tid ? ` kl. ${opgave.tid}` : "")
            : "Ingen dag endnu"));
        raekke("Status", el("dd", "", STATUS[opgave.status] || opgave.status));

        document.getElementById("detaljer-note").textContent = opgave.note || "";

        const links = document.getElementById("detaljer-links");
        links.replaceChildren();
        (opgave.links || []).forEach((link) => {
            // Kun rigtige webadresser bliver til links
            if (!/^https?:\/\//.test(link.url)) return;
            const a = el("a", "", link.tekst || link.url);
            a.href = link.url;
            a.target = "_blank";
            a.rel = "noopener";
            const li = el("li");
            li.append(a);
            links.append(li);
        });

        dialog.showModal();
    }

    document.getElementById("luk").addEventListener("click", () => dialog.close());
    // Klik uden for kortet lukker også (klikket lander på selve <dialog>, ikke på indholdet)
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

    /* ---------- Ugevisningen ---------- */

    function tegnUge() {
        const uge = tilstand.uge;
        const tekst = ugeTekst(uge);
        document.getElementById("uge-label").replaceChildren(
            el("span", "uge-nr", tekst.uge), el("span", "uge-periode", tekst.periode));
        document.getElementById("forrige").disabled = uge === 0;
        document.getElementById("naeste").disabled = uge === ANTAL_UGER - 1;
        document.getElementById("denne-uge").hidden = uge === ugeIdag();
        history.replaceState(null, "", `#uge-${uge + 1}`);

        const mandag = plusDage(START, uge * 7);
        const ugensOpgaver = PLAN.opgaver.filter((o) => o.dato && synlig(o) && ugeFor(tilDato(o.dato)) === uge);

        // Lørdag og søndag vises kun, hvis der ligger en opgave på dem
        let antalDage = 5;
        ugensOpgaver.forEach((o) => {
            antalDage = Math.max(antalDage, dageMellem(mandag, tilDato(o.dato)) + 1);
        });

        const dage = document.getElementById("dage");
        dage.replaceChildren();
        dage.style.setProperty("--antal-dage", antalDage);
        const idagTekst = tilTekst(idag());

        for (let i = 0; i < antalDage; i++) {
            const dato = plusDage(mandag, i);
            const datoTekst = tilTekst(dato);
            const dag = el("section", "dag");
            if (datoTekst === idagTekst) dag.classList.add("dag--idag");

            const overskrift = el("h3", "dag-titel");
            overskrift.append(el("span", "dag-navn", DAGE[i]), el("span", "dag-dato", kortDato(dato)));
            dag.append(overskrift);

            const paaDagen = ugensOpgaver.filter((o) => o.dato === datoTekst).sort(sorter);
            if (paaDagen.length) {
                const liste = el("div", "dag-opgaver");
                paaDagen.forEach((o) => liste.append(opgaveKnap(o, false)));
                dag.append(liste);
            } else {
                dag.append(el("p", "tom", "Ingen opgaver"));
            }
            dage.append(dag);
        }
    }

    /* ---------- To-do-listen ----------
       Opgaver uden dag, og opgaver med en dato uden for praktikken (så de ikke forsvinder). */

    function tegnListe() {
        const udenDag = PLAN.opgaver
            .filter((o) => synlig(o) && (!o.dato || !iPerioden(o.dato)))
            .sort(sorter);
        const aktive = udenDag.filter((o) => o.status !== "faerdig");
        const faerdige = udenDag.filter((o) => o.status === "faerdig");

        const liste = document.getElementById("todo-liste");
        liste.replaceChildren();
        if (aktive.length) aktive.forEach((o) => liste.append(opgaveKnap(o, true)));
        else liste.append(el("p", "tom", "Intet på listen lige nu"));

        const faerdigBoks = document.getElementById("faerdige");
        faerdigBoks.hidden = faerdige.length === 0;
        document.getElementById("faerdige-titel").textContent = `Færdige (${faerdige.length})`;
        const faerdigListe = document.getElementById("faerdige-liste");
        faerdigListe.replaceChildren();
        faerdige.forEach((o) => faerdigListe.append(opgaveKnap(o, true)));
    }

    /* ---------- Start ---------- */

    function tegnAlt() {
        tegnPersoner();
        tegnUge();
        tegnListe();
    }

    function skiftUge(uge) {
        tilstand.uge = Math.min(Math.max(uge, 0), ANTAL_UGER - 1);
        tegnUge();
    }

    document.getElementById("forrige").addEventListener("click", () => skiftUge(tilstand.uge - 1));
    document.getElementById("naeste").addEventListener("click", () => skiftUge(tilstand.uge + 1));
    document.getElementById("denne-uge").addEventListener("click", () => skiftUge(ugeIdag()));

    tegnAlt();
})();
