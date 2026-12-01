# MANUSKRIPT — Sådan lyder din praksis

*Status: Godkendt af Heidi 2026-12-01, opdateret samme dag med runde 5 efter en second opinion fra ChatGPT (eftersynets løfte, tjeklistens tre tilstande, en udvej i Modul 4, nystartet-varianter, tre sammenlagte skærme og en huskeseddel øverst i tone-briefen). Skrevet fra bunden (intet ChatGPT-udkast) ud fra [[DUF Vækstrum Context - Sådan lyder din praksis]] (udkast 4) og [[DUF Vækstområde Context - Branding]], i tonen fra [[DUF Proces - Manuskript-revision og tone]], over fem runder med Heidi. Ændringslog, besvarede spørgsmål og begrundelser ligger i [[DUF Manuskript-revision - Sådan lyder din praksis]]. Vækstrum-ID: BRA-TONE-001 · uddybende · hjem: Branding. Brugervendt navn: "Sådan lyder din praksis" (det, man også kalder tone of voice). Forslag til side: `saadan-lyder-din-praksis.html`. Repo-kopi: `docs/duf-manuskript-saadan-lyder.md`.*

**Sådan læses dette dokument:** hvert modul er delt i bobler (én boble = én skærm). Hver boble har feltet "Hvad brugeren møder på denne skærm" og udfylder kun de øvrige felter, når det er relevant. **Se også** er det lille skilt, der viser, at emnet hører til et andet rum (kun informativt, ét pr. boble). En 💬-linje er en Guide-bemærkning med avatar. **Tekster, brugeren ser, henviser aldrig til modul- eller boblenumre.** *Kursiv i parentes* er noter til design og udvikling, ikke brugertekst.

## Rummets form

| Modul | Indhold | Hvem |
|---|---|---|
| 1 · Når du taler med en klient | Velkomst, myter, skillepunkt, erfaring, hendes egne sætninger | Alle (eftersyn springer øvelsen over) |
| 2 · Det, klienten skal høre | Retning; brandpersonlighed oversat til lyd *eller* tekstprøver og tre ord; sådan / ikke sådan | Hele vejen |
| 3 · Dine ord | Ladede ord, klienternes ord, fagsprog, sådan inviterer din praksis, ord der lover for meget | Hele vejen |
| 4 · Mød klienten, hvor hun er | To situationer, hun selv vælger (eller én, hvis hun vil) | Hele vejen |
| 5 · Læs det højt | Vælg en tekst, læs højt, lyt efter, valgfri justering | Alle |
| 6 · Din tone-brief og din brandguide | Tone of voice forklaret, tone-brief med huskeseddel, tjekliste, biografi, brandguide, videre | Alle |

En bruger, der går hele vejen, møder ca. 31 bobler; en bruger med et eftersyn, der holder, ca. 15 (anslået). Hun kan holde pause og vende tilbage, når hun vil.

**To veje gennem rummet:**

| Vej | Hvem | Ser |
|---|---|---|
| **Eftersyn** | Har allerede beskrevet, hvordan praksissen lyder – helt eller som en ufærdig idé | Skriver det ind, tjekker det mod tre spørgsmål og arbejder videre, hvor der mangler noget – eller går direkte til højtlæsning og tone-brief |
| **Hele vejen** | Har ikke – eller kun en fornemmelse | Alle moduler |

**To veje gennem Modul 2:**

| Vej | Hvem | Ser |
|---|---|---|
| **Med brandpersonlighed** | Har været i Hvem er du (`personlighed[]` findes) | Oversætter hvert af sine træk til lyd: samme ord, et andet ord på skrift, eller udeladt |
| **Uden brandpersonlighed** | Har ikke været i Hvem er du | Tekstprøver → tre ord fra en ordliste → sådan / ikke sådan |

**Brandpersonlighed og stemme:** brandpersonligheden i Hvem er du handler om, hvordan praksissen *opleves* som helhed – rummet, bookingen, priserne, behandlingen – og dens "sådan / ikke sådan" handler om adfærd. Stemmen her handler kun om, hvordan praksissen *lyder i ord*, og "sådan / ikke sådan" handler om sprog. Har hun en brandpersonlighed, er den udgangspunktet, og stemmen er oversættelsen.

**Ladede ord:** alle ord bærer en ladning – en energi, der går videre til den, der læser. Rummet kalder dem ikke gode og dårlige. Hun samler ord med en ladning, der passer til hendes praksis, og ord med en ladning, hun hellere vil undgå.

**Hvert modul har sit eget formål** (så det ikke føles som det samme arbejde to gange): Modul 2 handler om, hvordan hun *bruger* sproget (sproglig karakter). Modul 3 handler om, hvilke ord hun *vælger*. Modul 4 om, hvordan stemmen *tilpasser sig* situationen. Modul 5 om, om hun *kan genkende sig selv*, når hun hører teksten.

## Varianter for nystartede

Samme spørgsmål, svar hentet fra et andet sted (som i Hvem er du). Styres af `erfaring` (klienter / nystartet), som sættes i Brandings åbning eller i et andet rum. Har hun ikke svaret, spørger rummet selv (1.5). Bobler med nystartet-variant: 1.1, 1.5, 1.6, 1E.2, 2.1, 3.2, 3.3, 4.2, 5.2, 6.3, 6.5, 6.6.

## Det, rummet husker (til udvikling)

Alt gemmes lokalt på brugerens enhed.

- `erfaring` (klienter / nystartet) – fælles for Branding; sat i 1.5, hvis det ikke er kendt
- `myter[]` (1.2)
- `harStemme` (beskrevet / ufaerdig / fornemmelse / ikkeTaenkt) – styrer eftersyn eller hele vejen
- `stemmeEftersyn` ({ beskrivelse, tekstproeve, svar: { retning, ikkeSaadan, klient } }) – kun eftersyn
- `klientSituation` og `klientSaetninger` (1.6) – kan bruges som tekstprøve i tone-briefen
- `retning[]` (1–2 valg i 2.1, inkl. eget svar)
- **Vej med brandpersonlighed:** `oversaettelse[]` ({ traek, valg: samme / andetOrd / udeladt, ord }) (2.3)
- **Vej uden brandpersonlighed:** `tekstproeverSvar` ({ provId: lyderSomMig / lidt / ikkeMig }) (2.4)
- `toneOrd[]` ({ ord, kilde: personlighed / ordliste / eget, saadan, ikkeSaadan }) – det samlede resultat af begge veje; 2–4 ord er i orden
- `toneFaerreEndAnbefalet` (2.3 / 2.5)
- `retningOgOrd` (passer / traekker) (2.7)
- Modul 3: `ordPasser[]` og `ordUndgaa[]` (ladede ord; 3.1, 3.4 og 3.5 lægger til `ordUndgaa[]`), `klientOrd[]` ({ ord, kilde: hoert / foreloebigt }) (3.2), `fagsprog` (ja / afhaenger / nej / vedIkke) og `fagordForklaring` (valgfri) (3.3), `invitation` ({ valgtEksempel, egenSaetning, saelgerUdtryk[] }) (3.4), `loefteOrdTilfoejet` (3.5)
- Modul 4: `situationer[]` (én eller to), `situationTekster` ({ situationId: tekst }), `situationTilHoejtlaesning` (valgfri), `situationerLyderSomMig` (ja / enIkke)
- Modul 5: `hoejtlaesningTekst` ({ kilde, tekst }), `hoejtlaesningSvar` ({ somMig, afslappet, staaInde }), `justeretTekst` (valgfri), `lyderSomStemmen` (ja / noget / ikkeRigtig)
- Modul 6: `toneBrief` ({ huskeseddel, karakter, retning, sprog, saadanIkkeSaadan, tekstproeve, dato }), `stemmeTjekliste` ({ brugNu[], vendeTilbage[], ikkeArbejdet[] }), `brandguide.del04` ({ toneBrief, tjekliste, markering, dato }), `biografi.stemme` ({ startsaetning, toLinjer, medIBiografi }), `rumFaerdigt`
- `ideBank[]` (tværgående; hint i 1.6, 2.7, 3.6 og 6.4)

**Læses fra andre rum (kun som forslag, kræves aldrig):** `personlighed[]` og `arenaNotat` (Hvem er du), Billeders ord fra 5.4 og stil fra 6.2 (`modul5_ord`, `modul6_stil`), målgruppens egne ord (Hvem kan du bedst hjælpe? – findes ikke endnu), formuleringen af, hvad der gør praksissen til noget særligt (Din værdi og plads på markedet – findes ikke endnu).

---

## Modul 1 — Når du taler med en klient *(alle)*

### Boble 1.1 — Velkommen

- **Hvad brugeren møder på denne skærm:**
  - *Overskrift:* Sådan lyder din praksis
  - *Lille linje under:* (det, man også kalder tone of voice)
  - *Kommer fra Brandings åbning, hvor hun ikke svarede et klart ja til "Føles dine tekster som dig?":* Du nævnte, at dine tekster ikke helt lyder som dig. Det er et godt sted at begynde. Her finder vi ud af, hvordan din praksis lyder, når den er bedst.
  - *Kommer direkte til rummet:* Velkommen. Her skal det handle om, hvordan din praksis lyder – på din hjemmeside, i dine opslag og i de beskeder, du sender. Den gode nyhed er, at du ikke skal finde på noget. Du har allerede en stemme. Du bruger den, hver gang du taler med en klient. Her finder vi ud af, hvordan den lyder, så du kan tage den med over i det, du skriver.
  - *Lille linje nederst (alle):* Du kan holde pause, når du vil, og komme tilbage. Det, du har lavet, bliver gemt.
- **Hvad der leder videre:** Knappen "Lad os begynde".

### Boble 1.2 — Hvad har du hørt?

- **Hvad brugeren møder på denne skærm:** Når man skal skrive om sin praksis, følger der tit nogle forestillinger med om, hvordan det *bør* lyde. Nogle af dem gør det sværere, end det behøver at være. Genkender du nogen af dem? Vælg dem, der ringer en klokke.
- **Eventuel interaktion:** Brugeren vælger ingen, én eller flere: "Jeg skal skrive formelt for at virke professionel" / "Jeg er ikke god til at skrive, så jeg har ikke rigtig en stemme" / "Jeg skal lyde som de andre behandlere" / "At sælge passer ikke til en behandler" / "Hvis jeg skriver, som jeg taler, virker jeg ikke seriøs" / "Ingen af dem, jeg vil bare i gang". *("Ingen af dem" kan ikke vælges sammen med en myte, samme mønster som 1.2 i Hvem er du.)*
- **Hvad der leder videre:** Knappen "Vis mig". Brugeren ser kun de myte-bobler (1.3a-e), hun har valgt, og går derefter videre til 1.4.
- **Gemmes/får betydning senere:** `myter[]`.

### Boble 1.3a-e — Myte-bobler *(vises kun for valgte myter)*

Korte bobler – højst et lille afsnit hver.

- **1.3a, formelt = professionelt:** Professionelt handler om at være klar, troværdig og til at stole på. Det kan man sagtens være uden at lyde som et brev fra kommunen. Tænk på, hvordan du taler med en klient i dit rum: venligt, tydeligt og med styr på det. Det er professionelt. Og det kan også stå på skrift.
- **1.3b, ikke god til at skrive:** At have en stemme og at være god til at skrive er to forskellige ting. Din stemme er den måde, du møder mennesker på – dine ord, din rytme, din varme eller din tydelighed. Den har du allerede. Vi skal bare hjælpe den med over på skrift.
- **1.3c, lyde som de andre:** Det er nærliggende at kigge på, hvordan andre behandlere skriver, og gøre det samme. Men når alle lyder ens, er det svært for klienten at mærke, hvem der passer til hende. Din stemme er en af de ting, der gør det lettere at finde dig.
- **1.3d, salg passer ikke:** Mange behandlere får lidt ondt i maven ved ordet "salg". Men at fortælle tydeligt, hvad du tilbyder, og hvordan man booker en tid, er en hjælp til klienten, ikke et pres. Det handler ikke om at lyde som en sælger. Det handler om at invitere på din egen måde – og det kigger vi på senere.
- **1.3e, skrive som man taler:** Det er tit lige omvendt. Når du skriver, som du taler, kan klienten mærke, hvem hun skal møde. Det skaber tillid, allerede inden hun har sat sig i dit rum. Du må gerne rette lidt til – fjerne et "øh" eller samle en tanke – men det, der gør dig til dig, skal blive stående.
- **Hvad der leder videre:** "Videre" til næste valgte myte eller 1.4.

### Boble 1.4 — Hvad har du allerede? *(skillepunktet)*

- **Hvad brugeren møder på denne skærm:** Nogle har allerede skrevet ned, hvordan deres praksis skal lyde – til en hjemmeside, en designer eller en tekstforfatter. Andre har en idé, der ikke helt er færdig. Og nogle har det kun som en fornemmelse. Alle tre er et fint sted at starte. Hvor er du?
- **Eventuel interaktion:** Brugeren vælger ét:
  - "Jeg har allerede beskrevet, hvordan min praksis skal lyde"
  - "Jeg har en grundlæggende idé, men den føles ufærdig"
  - "Jeg har en fornemmelse, men har ikke skrevet noget ned"
  - "Jeg har ikke tænkt over det endnu"
- **Eventuel respons eller feedback:**
  - *Har beskrevet det:* Godt. Så tager vi et kort eftersyn af det, du har, så du ikke laver arbejdet to gange.
  - *Ufærdig idé:* Godt. En ufærdig idé er et rigtig godt sted at starte. Vi kigger på det, du har, og finder ud af, hvad der mangler – så du kun arbejder med det, der trænger.
  - *Fornemmelse / ikke tænkt over det:* Så tager vi det i små bidder, og vi starter et sted, du kender godt: samtalen med en klient.
- **Hvad der leder videre:** Knappen "Videre" → 1.5, hvis `erfaring` ikke er kendt. Ellers: *beskrevet* og *ufærdig* → 1E.1 (eftersyn); de to andre → 1.6.
- **Gemmes/får betydning senere:** `harStemme`.

### Boble 1.5 — Har du allerede klienter? *(kun hvis `erfaring` ikke er kendt)*

- **Hvad brugeren møder på denne skærm:** Et lille spørgsmål, inden vi går i gang. Har du allerede klienter?
- **Eventuel interaktion:** Brugeren vælger ét: "Ja" / "Jeg er lige startet, eller er stadig ved at lære faget". Intet er valgt på forhånd. Er der et gemt svar, vises det som valgt med linjen: *"Du har svaret tidligere. Du kan ændre det her."*
- **Eventuel respons eller feedback:**
  - *Ja:* Godt. Så har du en masse samtaler at lytte efter.
  - *Nystartet:* Så lytter vi efter andre steder: hvordan du fortæller om dit fag til venner og familie, hvordan du har talt med dem, du har øvet dig på, og hvordan du selv gerne vil mødes, når du er klient. Det er lige så godt et udgangspunkt.
  - **Se også:** Velkommen til Branding (Branding). *Hvor du står med din praksis, og hvad det betyder for resten af dit arbejde med branding.*
- **Hvad der leder videre:** Knappen "Lad os gå i gang" → 1E.1 eller 1.6 (som ovenfor).
- **Gemmes/får betydning senere:** `erfaring` (fælles for Branding).

### Vej: Eftersyn *(hun har beskrevet, hvordan praksissen lyder – helt eller som en ufærdig idé)*

#### Boble 1E.1 — Skriv det her

- **Hvad brugeren møder på denne skærm:**
  - *Har beskrevet det:* Skriv det, du har, sådan som det står nu. Det må gerne være stikord. Har du også en sætning eller en lille tekst, du synes lyder præcis som din praksis, så sæt den ind nedenunder.
  - *Ufærdig idé:* Skriv din idé, sådan som den er nu – også selvom den føles ufærdig. Stikord og halve sætninger er helt fint. Har du en sætning eller en lille tekst, du synes lyder som din praksis, så sæt den ind nedenunder.
- **Eventuel interaktion:** Fritekst "Sådan skal min praksis lyde" + valgfrit felt "En tekst, der lyder som mig".
- **Hvad der leder videre:** Knappen "Lad os kigge på det".
- **Gemmes/får betydning senere:** `stemmeEftersyn.beskrivelse`, `stemmeEftersyn.tekstproeve`.

#### Boble 1E.2 — Holder det?

- **Hvad brugeren møder på denne skærm:** *(Hendes beskrivelse vises øverst.)* Tre små spørgsmål. Svar ærligt – det er kun dig, der ser det.
- **Eventuel interaktion:** Tre ja/nej-valg:
  - "Ved jeg, hvad en klient skal sidde tilbage med, når hun har læst noget fra mig?"
  - "Står der også, hvordan min praksis *ikke* skal lyde?"
  - "Passer det til de klienter, jeg helst vil skrive til?" *(Nystartet: "Passer det til de klienter, jeg gerne vil have?")*
- **Eventuel respons eller feedback (reel forgrening):**
  - *Tre gange ja:* Så har du allerede en god beskrivelse at arbejde videre fra. Lad os høre, hvordan den lyder. → 5.1. *(Satte hun en tekst ind i 1E.1, er den forslaget i 5.2. Gjorde hun ikke, står "Jeg skriver en lille prøvetekst" øverst i 5.2 – så har hun altid noget at læse højt.)*
  - *Et eller flere nej:* Det er helt almindeligt. De fleste beskrivelser mangler en lille del – og en ufærdig idé er netop ufærdig. Vil du arbejde lidt med det, eller er det godt nok for nu? To knapper: "Ja, lad os arbejde med det" → 2.1 (hendes beskrivelse vises øverst i hele Modul 2) / "Det er godt nok for nu" → 5.1. *(Delene, hun svarede nej til, står under "vil vende tilbage til" i tjeklisten i 6.3.)*
  - *Valgte hun "ufærdig idé" i 1.4, og svarer hun tre gange ja:* teksten indledes i stedet med *"Den er mere færdig, end du troede."*
- **Gemmes/får betydning senere:** `stemmeEftersyn.svar`.

### Vej: Hele vejen

#### Boble 1.6 — Sig det, som du ville sige det *(øvelse og refleksion på samme skærm)*

- **Hvad brugeren møder på denne skærm:**
  - *Har klienter:* Vi starter i dit rum, ikke ved tastaturet. Vælg én af de her situationer, og skriv et par sætninger, præcis som du ville sige dem til en klient. Ikke som du tror, det bør lyde – som det faktisk lyder, når du er dig.
  - *Nystartet:* Vi starter et sted, du kender, ikke ved tastaturet. Vælg én af de her situationer, og skriv et par sætninger, præcis som du ville sige dem. Ikke som du tror, det bør lyde – som det faktisk lyder, når du er dig.
- **Eventuel interaktion:** Brugeren vælger **én** situation og skriver 2–4 sætninger:
  - *Har klienter:* "Du byder en ny klient velkommen" / "Du forklarer, hvad der skal ske i en behandling" / "En klient fortæller, at hun er lidt nervøs"
  - *Nystartet:* "En veninde spørger, hvad du egentlig laver, og hvorfor du har valgt det" / "Du fortæller familien om dit fag" / "Du tænker på, hvordan du selv gerne vil mødes, når du er klient – skriv det, du gerne ville høre"

  En lille, grå linje over feltet: *Tip: Sig det højt først, og skriv det bagefter. Det er der, din stemme er.*
- **Eventuel respons eller feedback (vises under feltet, når hun trykker "Det er sådan, jeg lyder"):**
  - *Har klienter:* Læs det, du lige har skrevet. Det er din stemme, som den lyder, når du ikke tænker over det. Læg mærke til den: Hvilke ord bruger du? Er sætningerne korte eller lange? Lyder det varmt, roligt, tydeligt – eller noget helt fjerde?

    Mange skriver helt anderledes, når de sætter sig for at lave en tekst til hjemmesiden. Mere stift. Mere korrekt. Mindre dem selv. Det her er det, vi gerne vil have med over.
  - *Nystartet:* Læs det, du lige har skrevet. Det her er et første bud på din stemme. Den bliver tydeligere, når du begynder at møde dine klienter – men du har allerede noget at tage udgangspunkt i. Læg mærke til den: Hvilke ord bruger du? Er sætningerne korte eller lange? Lyder det varmt, roligt, tydeligt – eller noget helt fjerde?
  - 💬 *Guide (avatar: Heidi):* Du skal ikke lære at lyde som en dygtig behandler. Du skal finde en måde at skrive på, hvor andre kan mærke den behandler, du allerede er.
- **Idé-bank-hint (vises med refleksionen):** "Var der en sætning her, der lød præcis som dig? Læg den i idé-banken."
- **Hvad der leder videre:** Først knappen "Det er sådan, jeg lyder" (viser refleksionen), derefter "Hvad skal klienten høre?" → 2.1.
- **Gemmes/får betydning senere:** `klientSituation`, `klientSaetninger` – kan bruges som tekstprøve i tone-briefen; evt. `ideBank[]`.

---

## Modul 2 — Det, klienten skal høre *(hele vejen)*

Modulets formål: hendes sproglige karakter – hvordan hun *bruger* sproget. Først retningen (2.1), som er for alle. Derefter deler modulet sig: har hun en brandpersonlighed fra Hvem er du, oversætter hun den til lyd (2.2–2.3). Har hun ikke, finder hun sine ord via tekstprøver og en ordliste (2.4–2.6). Begge veje mødes i 2.7.

### Boble 2.1 — Hvad skal hun sidde tilbage med? *(alle)*

- **Hvad brugeren møder på denne skærm:** *(Kommer hun fra eftersynet, vises hendes beskrivelse øverst.)* Før vi finder ud af, hvordan din praksis lyder, ser vi på, hvor du gerne vil hen. Når en kommende klient har læst noget fra dig – en tekst på din hjemmeside, et opslag, en besked – hvad håber du så, hun sidder tilbage med? Vælg én eller to.
- **Eventuel interaktion:** Brugeren vælger 1–2: "Jeg føler mig velkommen" / "Jeg føler mig forstået" / "Jeg har fået noget at tænke over" / "Jeg har lyst til at tage næste skridt" / "Jeg føler mig tryg ved at kontakte hende" / "Jeg ved præcis, hvad jeg får" + felt "Mit eget svar". *(Højst to: vælger hun en tredje, vises linjen "Vælg de to, der betyder mest. De andre forsvinder ikke – de er bare ikke det første, du vil have, hun mærker.")*
- **Eventuel respons eller feedback:** *Nystartet (lille linje under):* Du har ikke klienter, der har læst dine tekster endnu – så tænk på den klient, du gerne vil have.
- **Hvad der leder videre:** Knappen "Videre" → 2.2, hvis `personlighed[]` findes. Ellers → 2.4.
- **Gemmes/får betydning senere:** `retning[]`. Bliver til "Retning" i tone-briefen.

### Vej: Med brandpersonlighed *(`personlighed[]` findes fra Hvem er du)*

#### Boble 2.2 — Fra oplevelse til lyd

- **Hvad brugeren møder på denne skærm:** *(Hendes træk fra Hvem er du vises som kort, hver med sit "sådan / ikke sådan" i lille skrift.)* Du har allerede fundet ud af, hvordan din praksis skal *opleves*. Det gælder det hele: dit rum, din booking, dine priser, din måde at tage imod på. Nu skal vi finde ud af, hvordan det *lyder*, når du skriver.

  Du skal ikke finde nye ord. Vi tager dine træk ét ad gangen og oversætter dem til sprog. Nogle passer lige over. Andre hedder noget lidt andet på skrift. Og nogle hører mere til i rummet end i teksten.
- **Hvad der leder videre:** Knappen "Lad os oversætte".

#### Boble 2.3a-d — Hvordan lyder [træk]? *(én boble pr. træk)*

- **Hvad brugeren møder på denne skærm:** *(Trækket står som overskrift, med hendes "sådan / ikke sådan" fra Hvem er du i lille skrift under.)* Din praksis skal opleves **[træk]**. Hvordan lyder det, når du skriver?
  - *Kun hvis der findes ord fra Billeder, som en lille linje nederst:* *Dine billeder skal føles: [stil fra Billeder] · [ord fra Billeder]. Det, man ser, og det, man hører, skal gerne hænge sammen.*
- **Eventuel interaktion:** Først ét valg:
  - "Det samme ord passer" → ordet beholdes
  - "På skrift hedder det noget andet" → felt: "Mit ord på skrift" *(fx faglig → klar, hjemlig → personlig)*
  - "Det hører mere til i rummet end i mine tekster" → trækket udelades fra stemmen *(det står stadig i hendes brandpersonlighed)*

  Er ordet beholdt eller oversat, kommer to felter: **"Sådan lyder det"** og **"Sådan lyder det ikke"**. Grå hjælpelinje: *Skriv om sproget – ordene, sætningerne, rytmen. Ikke om det, du gør.*
  - *Kun i den første af boblerne, som et lille eksempel, der kan foldes ud:* Ahmed, massør, har trækket **ligetil**. I hans brandpersonlighed står der: *"Klare priser, korte beskeder og ingen fremmedord."* Det handler om, hvad han gør. Oversat til lyd: *Sådan:* "Korte sætninger. Jeg siger tingene, som de er, og skriver 'du' til klienten." *Ikke sådan:* "Så kort, at det lyder afvisende."
- **Hvad der leder videre:** "Videre" til næste træk, eller 2.7 efter det sidste.
- **Eventuel respons eller feedback (logik-tjek efter sidste træk):**
  - *To eller flere ord tilbage:* → 2.7. Fire ord er i orden, hvis hun beholder alle fire træk.
  - *Kun ét eller intet ord tilbage (hun har udeladt de fleste):* Det giver god mening – mange træk viser sig i det, du gør, mere end i det, du skriver. Lad os finde et par ord, der hører særligt til dine tekster. → 2.4 (tekstprøverne), og ordene fra 2.4–2.5 lægges til det ord, hun har. *(Gemmes som `toneFaerreEndAnbefalet`, hvis hun alligevel fortsætter med ét.)*
- **Gemmes/får betydning senere:** `oversaettelse[]`, `toneOrd[]` ({ ord, kilde: personlighed, saadan, ikkeSaadan }). Bliver til "Karakter" og "Sådan / ikke sådan" i tone-briefen.

### Vej: Uden brandpersonlighed *(hun har ikke været i Hvem er du – eller vil finde flere ord)*

#### Boble 2.4 — Hvilken lyder som dig?

- **Hvad brugeren møder på denne skærm:** Her er den samme lille besked, skrevet på fem forskellige måder. Den handler om en klients første behandling. Ingen af dem er forkerte – de lyder bare forskelligt. Læs dem, gerne højt, og mærk efter: Hvilken lyder mest som din praksis?

  Vælg ikke den, der lyder bedst. Vælg den, du lettest kan forestille dig selv skrive eller sige.
- **Eventuel interaktion:** Fem tekstprøver, hver med tre knapper: "Det lyder som mig" / "Lidt" / "Ikke mig".
  - **A:** "Hvor er det dejligt, at du har lyst til at komme. Du skal ikke forberede noget. Tag bare dig selv med, så tager vi den derfra."
  - **B:** "Din første behandling varer 75 minutter. Vi starter med en kort samtale om, hvad du gerne vil have ud af det. Tag gerne behageligt tøj på."
  - **C:** "Jeg glæder mig til at møde dig! Første gang handler om at lære hinanden at kende – og om at finde ud af, hvad der giver mening for dig."
  - **D:** "Når du træder ind ad døren, må tempoet gerne falde. Første gang tager vi os god tid til at lande, før vi begynder."
  - **E:** "Bare rolig – du skal ikke kunne noget som helst. Det er mig, der har øvet mig. Du skal bare møde op og ligge godt."
- **Eventuel respons eller feedback:**
  - **Se også (kun hvis hun ikke har været i Hvem er du):** Hvem er du som behandler? (Branding). *Hvordan din praksis skal opleves – det kan gøre det lettere at finde ud af, hvordan den skal lyde.*
- **Hvad der leder videre:** Knappen "Videre" → 2.5.
- **Gemmes/får betydning senere:** `tekstproeverSvar`.
- *Note til udvikling: prøverne er bygget på Nielsen Norman Groups fire tonedimensioner (A: uformel, varm · B: saglig, klar · C: entusiastisk · D: seriøs, rolig-poetisk · E: sjov, uformel). Teorien nævnes ikke for brugeren. Hver prøve har tre ord, der markeres som forslag i 2.5: A varm · ligetil · imødekommende / B klar · faglig · tryg / C levende · glad · nysgerrig / D rolig · nærværende · poetisk / E humoristisk · afslappet · ligetil.*

#### Boble 2.5 — Dine tre ord

- **Hvad brugeren møder på denne skærm:** *(Hendes retning fra 2.1 står øverst: "Klienten skal sidde tilbage med: …". Kommer hun fra 2.3 med ét ord, står det også øverst: "Du har allerede: …")* Find nu de ord, din praksis skal lyde som – ord, der kan bære det, du gerne vil have, at klienten sidder tilbage med. Nogle af dem er allerede markeret ud fra de tekster, du valgte. Du må gerne vælge andre.
- **Eventuel interaktion:** Ord-kort, der kan vælges til og fra (forslag fra 2.4 er markeret og står først; har hun ord fra Billeder, står de også som forslag): varm · rolig · klar · ligetil · faglig · tryg · jordnær · nærværende · imødekommende · ærlig · blid · direkte · enkel · levende · glad · nysgerrig · legende · humoristisk · poetisk · inspirerende · afslappet. Plus et felt: "Mit eget ord". *(Kommer hun fra 2.3, vælger hun så mange, at hun ender med tre i alt.)*
- **Eventuel respons eller feedback:**
  - En lille, grå linje under kortene: *Vælg det, din praksis lyder som – ikke det, der lyder pænest.*
  - *Færre end tre i alt:* Du har [antal]. Vi anbefaler tre, men to ærlige ord er bedre end tre, hvor det sidste er valgt for at nå antallet. To knapper: "Jeg kigger lidt mere" (bliver i 2.5) / "Jeg fortsætter med dem, jeg har" → 2.6. *(Gemmes som `toneFaerreEndAnbefalet`.)*
  - *Flere end tre:* Der kan vælges højst tre i alt. Prøver hun at vælge et fjerde: *Vælg de tre, der lyder mest som dig. De andre kan du stadig bruge, når du skriver.*
- **Hvad der leder videre:** Knappen "Det er dem" → 2.6.
- **Gemmes/får betydning senere:** `toneOrd[].ord` (kilde: ordliste / eget).

#### Boble 2.6a-c — Sådan og ikke sådan *(én boble pr. nyt ord)*

- **Hvad brugeren møder på denne skærm:** *(Ordet står som overskrift.)* Et ord kan betyde mange ting, og det kan skride lidt, hvis man ikke passer på. Varm kan blive klistret. Klar kan blive kold. Derfor beskriver du både, hvordan det skal lyde – og hvordan det ikke skal lyde.
  - *Kun i den første af boblerne, som et lille eksempel, der kan foldes ud:* Lise, zoneterapeut, har valgt **rolig**. *Sådan:* "Jeg skriver i hele, rolige sætninger og giver mig tid til at forklare." *Ikke sådan:* "Langsom og uklar, så man ikke kan finde tid og pris."
- **Eventuel interaktion:** To felter: "Sådan lyder det" og "Sådan lyder det ikke". Grå hjælpelinje: *Skriv om sproget – ordene, sætningerne, rytmen.*
- **Hvad der leder videre:** "Videre" til næste ord, eller 2.7 efter det sidste.
- **Gemmes/får betydning senere:** `toneOrd[]` ({ ord, kilde, saadan, ikkeSaadan }).

### Boble 2.7 — Hænger det sammen? *(begge veje, reel forgrening)*

- **Hvad brugeren møder på denne skærm:** *(Hendes retning og hendes ord vises side om side.)* Her er det, klienten skal sidde tilbage med, og de ord, din praksis skal lyde som. Kan ordene bære retningen?
- **Eventuel interaktion:** "Ja, de passer sammen" / "Noget trækker i hver sin retning".
- **Eventuel respons eller feedback:**
  - *Ja:* Godt. Så har du både en retning og en stemme, der kan tage dig derhen.
  - *Trækker i hver sin retning:* Det er ikke en fejl – det er værd at lægge mærke til. Fx kan "rolig" og "lyst til at tage næste skridt" godt leve sammen, men det kræver, at du også siger tydeligt, hvordan man booker. Vil du justere et ord, eller beholde det hele og høre, hvordan det lyder, når du læser højt senere? To knapper: "Justér et ord" → ordets boble (2.3 eller 2.6) → tilbage til 2.7 / "Jeg beholder det" → 3.1.
  - 💬 *Guide (avatar: Sophia):* En stemme behøver ikke være én ting. Den skal bare kunne genkendes.
- **Idé-bank-hint:** "Er der et af dine ord, du gerne vil kunne høre i et navn eller en overskrift? Læg det i idé-banken."
- **Hvad der leder videre:** Knappen "Videre til dine ord" → Modul 3.
- **Gemmes/får betydning senere:** `retningOgOrd`.

---

## Modul 3 — Dine ord *(hele vejen)*

Modulets formål: hvilke ord hun *vælger* – og hvilken energi de giver videre. Ingen skriveregler. Modulet hjælper hende også med tre ting, der har særlig betydning for en behandler: klienternes egne ord, fagsprog og hvordan hun inviterer. Til sidst en rolig boble om ord, der lover for meget.

### Boble 3.1 — Ord med en ladning

- **Hvad brugeren møder på denne skærm:** *(Hendes sætninger fra "Sig det, som du ville sige det" vises i en lille boks øverst – eller hendes tekst fra eftersynet.)* Alle ord bærer en ladning. De giver en bestemt energi videre til den, der læser. Nogle ord åbner og løfter, så klienten slapper af og får lyst til at læse videre. Andre ord presser, tynger eller skaber afstand – også selvom de er pænt ment.

  Det handler ikke om gode og dårlige ord. Det handler om, hvilken energi du gerne vil give videre fra din praksis. Kig på det, du skrev, og på de tekster, du selv møder hos andre. Hvilke ord har en ladning, der passer til dig – og hvilke vil du hellere undgå?

  Der er ingen regler her. Skriver du langt, poetisk eller gentager du bestemte ord, er det en del af din stemme.
- **Eventuel interaktion:** To lister, hvor hun skriver korte ord eller vendinger (som små kort, der kan slettes igen):
  - **Ord med en ladning, der passer til min praksis** – grå hjælpelinje: *fx "lande", "tag dig god tid", "nysgerrig", "sammen"*
  - **Ord med en ladning, jeg hellere vil undgå** – grå hjælpelinje: *fx "kæmpe med", "lider af", "du skal", "problem", "fastlåst", "desværre"*

  Under den anden liste et lille link, der kan foldes ud: **"Hvad kan en negativ ladning være?"** → *Det er ofte ord, der gør klienten mindre, end hun er ("lider af", "kan ikke"), ord, der presser ("du skal", "nu"), eller ord, der får det hele til at lyde tungere ("kæmpe med", "problem"). Mange bruger dem uden at tænke over det. Du må gerne bruge dem, hvis de passer til dig – men det er godt at vælge dem bevidst.*

  Mindst ét ord i én af listerne for at gå videre.
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** `ordPasser[]`, `ordUndgaa[]`. Bliver til "Mine ord" i tone-briefen.

### Boble 3.2 — Dine klienters ord

- **Hvad brugeren møder på denne skærm:**
  - *Findes målgruppens egne ord (Hvem kan du bedst hjælpe?):* *(Ordene vises som kort.)* Det her er de ord, du har hørt dine klienter bruge om det, de kommer med. Det er gode ord at have med i dine tekster – for så kan en ny klient genkende sig selv, når hun læser. Tryk på dem, du gerne vil bruge.
  - *Findes de ikke:* Når dine klienter fortæller, hvorfor de kommer, hvilke ord bruger de så? Ikke dine ord for det – deres. Det er gode ord at have med i dine tekster, for så kan en ny klient genkende sig selv, når hun læser.
  - *Nystartet (findes ikke):* Tænk på de mennesker, du gerne vil hjælpe. Når de fortæller, hvad de slås med, hvilke ord tror du så, de bruger? Ikke fagets ord – deres. Det er et første bud, og det bliver skarpere, når du begynder at lytte til dem.
- **Eventuel interaktion:** Valg af kort (første udgave) eller 1–5 korte felter (de to andre). Plus knappen "Spring over".
  - **Se også (kun hvis målgruppens ord ikke findes):** Hvem kan du bedst hjælpe? (Branding). *Hvordan du finder ud af, hvem du bedst kan hjælpe – og lytter til, hvordan de selv taler.*
- **Eventuel respons eller feedback:** En lille, grå linje: *Klienternes egne ord kan godt have en tung ladning – fx "stresset" eller "presset". Det er helt i orden at bruge dem, når det er hendes beskrivelse af sig selv. Så føler hun sig forstået.*
- **Hvad der leder videre:** Knappen "Videre" eller "Spring over" → 3.3.
- **Gemmes/får betydning senere:** `klientOrd[]` ({ ord, kilde }) – *hoert* (fra målgruppe-rummet eller hendes egne klienter) eller *foreloebigt* (nystartet). Foreløbige ord vises i tone-briefen under "Foreløbige bud på mine kommende klienters ord", så de ikke ligner noget, klienterne faktisk har sagt. Lægges også til `ordPasser[]`.

### Boble 3.3 — Fagsprog *(forgrening i svaret)*

- **Hvad brugeren møder på denne skærm:** Fagsprog er hverken godt eller skidt. Det kommer an på, hvem du skriver til. Nogle klienter forventer fagets ord – de viser, at du ved, hvad du taler om. Andre falder fra, hvis de ikke forstår dem. Hvordan er det med dine klienter?
- **Eventuel interaktion:** Brugeren vælger ét: "De kender fagets ord og forventer dem" / "Det er forskelligt" / "De fleste kender dem ikke" / "Det ved jeg ikke endnu" *(vises øverst for nystartede)*.
- **Eventuel respons eller feedback:**
  - *Kender dem:* Så brug dem aktivt. Det er en del af din stemme, og det skaber tillid hos dem, der ved, hvad de leder efter.
  - *Forskelligt:* Så kan du bruge fagordet og forklare det kort første gang – fx "zoneterapi, hvor jeg arbejder med punkter under fødderne". Så føler ingen sig udenfor, og dem, der kender ordet, genkender det.
  - *Kender dem ikke:* Så sig det, som klienten selv ville sige det. Du må gerne nævne fagordet – men lad det ikke stå alene.
  - *Ved ikke endnu:* Det er helt fint. Start med at forklare kort, så er du dækket ind begge veje. Du finder hurtigt ud af, hvad dine klienter foretrækker.
- **Eventuel interaktion (valgfri, alle):** Feltet "Et fagord, jeg bruger – og sådan forklarer jeg det" + "Spring over".
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** `fagsprog`, `fagordForklaring`. Indgår i "Mine ord" i tone-briefen.

### Boble 3.4 — Sådan inviterer din praksis

- **Hvad brugeren møder på denne skærm:** Det er helt i orden at sælge. Det er det, der gør, at klienten kan finde dig og få booket en tid. Spørgsmålet er ikke, *om* du inviterer – men hvordan det lyder, når din praksis gør det.

  Her er den samme invitation på tre måder. Hvilken lyder mest som dig?
- **Eventuel interaktion:**
  - Tre eksempler, hun vælger ét af (eller "Ingen af dem"):
    - "Jeg glæder mig til at se dig. Find en tid, der passer dig, her."
    - "Book din tid her. Første behandling varer 75 minutter."
    - "Har du lyst til at prøve? Skriv til mig, så finder vi en tid sammen."
  - Derefter feltet: **"Sådan inviterer jeg"** – én sætning med hendes egne ord *(udfyldt på forhånd med det valgte eksempel, så hun kan rette i det)*.
  - Til sidst en lille tjekliste med overskriften **"Udtryk, der kan lyde sælger-agtige"**: *Nogle udtryk bruger mange, når de sælger – men de kan give en klang af at være sælger, og den passer ikke til alle praksisser. Sæt kryds ved dem, der ikke passer til din. Så kommer de med på din liste over ord, du hellere vil undgå.* "Kun 3 ledige tider tilbage!" / "Book nu, før det er for sent" / "Tilbuddet gælder kun i dag" / "Du fortjener det!" / "Livsforandrende" *(bruger tjekliste-komponenten; `mailKnap: false`)*
- **Eventuel respons eller feedback:** En lille linje under: *At være tydelig om, hvordan man booker, er ikke pres. Det er service.*
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** `invitation` ({ valgtEksempel, egenSaetning, saelgerUdtryk[] }); afkrydsede udtryk lægges til `ordUndgaa[]`. Indgår i "Mine ord" i tone-briefen.

### Boble 3.5 — Ord, der lover for meget

- **Hvad brugeren møder på denne skærm:** En sidste ting om ord – og den er vigtig, men ikke farlig. Når man skriver om alternativ behandling, må man ikke love, at en behandling helbreder sygdom. Det gælder alle behandlere, og det er nemt at holde sig til, når man ved det.

  Det handler om at beskrive, hvad du gør, og hvordan det er at komme hos dig – ikke om at love en virkning.
  - *Sådan:* "Mange kommer hos mig for at finde ro i en travl hverdag."
  - *Ikke sådan:* "Jeg kurerer stress."

  Vil du lægge de ord, der lover for meget, på din liste over ord, du hellere vil undgå?
- **Eventuel interaktion:** "Ja, læg dem på min liste" (tilføjer: helbrede · kurere · garanti · virker altid) / "Nej tak".
  - 💬 *Guide (avatar: Marcus):* Du behøver ikke love store livsforandringer. Det er nok, at din klient kan mærke, hvem der er behandleren, hun kommer til.
  - **Se også:** Den gode praksis. *Det, du skal vide om regler og jura, når du driver din praksis.*
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** `loefteOrdTilfoejet`; evt. lægges ordene til `ordUndgaa[]`.
- *Note: teksten er bevidst kort og rolig ("rettigheds- og frygtemner får ro, ikke alarm"). Ikke juridisk rådgivning – kun det almindelige først.*

### Boble 3.6 — Dine ord samlet

- **Hvad brugeren møder på denne skærm:** *(Hendes ord vises i to kolonner: "Ord, der passer til min praksis" – inkl. klienternes ord og hendes invitation – og "Ord, jeg hellere vil undgå". Hendes valg om fagsprog står som én linje under.)* Det her er dine ord. Ikke regler, du skal følge – men en lille ordbog over din stemme og den energi, du gerne vil give videre. Når du skriver, kan du kigge på den og mærke efter: lyder det her som mig?
- **Eventuel interaktion:** Hun kan trykke på et ord for at slette det eller skrive et nyt ind.
- **Idé-bank-hint:** "Er der et ord her, der kunne blive til en overskrift eller en del af et navn? Læg det i idé-banken."
- **Hvad der leder videre:** Knappen "Videre" → Modul 4.

---

## Modul 4 — Mød klienten, hvor hun er *(hele vejen)*

Modulets formål: at mærke, at stemmen kan *tilpasse sig* situationen. En afprøvning, ikke en kvalitetskontrol – ikke et skrivekursus og ikke undervisning i empati.

### Boble 4.1 — Samme stemme, forskellige rum

- **Hvad brugeren møder på denne skærm:** Du lyder ikke ens, når du skriver et glad opslag, og når du svarer en klient, der har det svært. Det skal du heller ikke. Det gør du allerede hver dag i dit rum: du møder hver klient, hvor hun er – og du er stadig dig.

  Det er det samme, når du skriver. Din stemme er den samme. Det er bare lyden, der tilpasser sig situationen. Og du behøver ikke overveje hvert ord. Du ved godt, hvordan man møder et menneske.
  - 💬 *Guide (avatar: Heidi):* Stol på det, du allerede kan i rummet. Det virker også på skrift.
- **Hvad der leder videre:** Knappen "Lad mig prøve".

### Boble 4.2 — Vælg to situationer

- **Hvad brugeren møder på denne skærm:** Vælg to situationer, du gerne vil prøve din stemme af i. Tag gerne nogle, der er forskellige – eller dem, du synes er sværest.
- **Eventuel interaktion:** Brugeren vælger to:
  - "Teksten på forsiden af min hjemmeside"
  - "Et opslag på sociale medier"
  - "En sms til en klient om hendes næste tid"
  - "En aflysning eller en ændring"
  - "Et svar på en kritisk kommentar"
  - "En besked til en klient, der har det svært"
  - *Nystartet, i stedet for sms og aflysning:* "En besked til en, der spørger, hvad du tilbyder" / "Et opslag om, at du starter din praksis"

  Under valgene et lille link: **"Jeg vil hellere nøjes med én"** – så bliver knappen aktiv ved ét valg.
- **Hvad der leder videre:** Knappen "Videre" (aktiv ved to valg – eller ét, hvis hun har valgt at nøjes med én). Hun ser kun de situationsbobler, hun har valgt.
- **Gemmes/får betydning senere:** `situationer[]`.

### Boble 4.3a-h — Én boble pr. valgt situation

Alle situationsbobler har samme opbygning: overskrift, én kort linje, der hjælper hende i gang, hendes ord fra Modul 2 i lille skrift i siden, og et felt, hvor hun skriver, som hun ville skrive det. Ingen færdige eksempler – hun skriver selv. **Én linje er nok:** knappen "Videre" er aktiv, så snart der står noget i feltet.

- **Forsiden af hjemmesiden:** Det er tit det første, en ny klient læser. Skriv et par linjer, der byder hende velkommen og fortæller, hvad hun kan finde hos dig.
- **Et opslag:** Vælg noget, du kunne finde på at dele – en tanke, en lille hverdagsting fra din praksis, en ledig tid. Skriv det, som du ville skrive det.
- **Sms om næste tid:** Kort og venligt. Hvordan ville du skrive det, så det lyder som dig – og ikke som en automatisk besked?
- **Aflysning eller ændring:** Det sker for alle. Hvordan kan du være ærlig og venlig på samme tid?
- **Svar på en kritisk kommentar:** Du behøver ikke være enig, og du behøver ikke forsvare dig. Hvordan svarer du roligt, så det stadig lyder som dig? *(Findes hendes arena-notat fra Hvem er du, vises det i en lille boks i siden: "Dit arena-notat: …")*
- **En klient, der har det svært:** Du ved, hvad du skal gøre – du gør det i dit rum. Skriv det, som du ville sige det, hvis hun sad over for dig.
- *Nystartet –* **En, der spørger, hvad du tilbyder:** Forestil dig, at en skriver til dig og spørger. Hvad svarer du – med dine egne ord?
- *Nystartet –* **Opslag om, at du starter:** Du åbner din praksis. Hvordan fortæller du det, så det lyder som dig?
- **Eventuel respons eller feedback:** En lille, grå linje under feltet: *Det er helt fint at skrive bare én linje.*
- **Hvad der leder videre:** "Videre" til næste situation, eller 4.4 efter den sidste.
- **Gemmes/får betydning senere:** `situationTekster`. Kan læses højt i Modul 5 og bruges som tekstprøve i tone-briefen.

### Boble 4.4 — Kunne du høre dig selv? *(reel forgrening)*

- **Hvad brugeren møder på denne skærm:** *(Hendes tekster vises – to side om side, eller én.)* Du behøver ikke have skrevet perfekte tekster. Det vigtigste er, at du har prøvet din stemme af.
  - *To tekster:* De lyder forskelligt – og det skal de. Kan du høre dig selv i begge?
  - *Én tekst:* Kan du høre dig selv i den?
- **Eventuel interaktion:** "Ja, det er mig" / "Den lyder ikke helt som mig" *(ved to tekster: "Den ene lyder ikke helt som mig")*.
- **Eventuel respons eller feedback:**
  - *Ja:* Så kan din stemme følge med, uanset hvor du skriver. Det er præcis det, det handler om.
  - *Ikke helt:* Godt, du kan høre det. *(Ved to tekster: Hvilken? Hun vælger.)* Vil du skrive den om, eller tage den med og læse den højt om lidt – så kan du høre, hvor den skurrer? To knapper: "Skriv den om" → situationens boble i 4.3 → tilbage til 4.4 / "Jeg tager den med" → står øverst som forslag i 5.2.
- **Hvad der leder videre:** Knappen "Lad os læse højt" → 5.1.
- **Gemmes/får betydning senere:** `situationerLyderSomMig`, evt. `situationTilHoejtlaesning`.

---

## Modul 5 — Læs det højt *(alle)*

Modulets formål: om hun *kan genkende sig selv*, når hun hører teksten. Lytning, ikke korrektur. Eftersyns-vejen kommer ind her.

### Boble 5.1 — Ørerne hører mere end øjnene

- **Hvad brugeren møder på denne skærm:** Når du læser en tekst med øjnene, springer du let hen over det, der ikke lyder som dig. Når du læser den højt, hører du det med det samme: sætningen, du snubler over, ordet, du aldrig ville sige, stedet, hvor du pludselig lyder som en anden.

  Det her er ikke en korrekturopgave. Du skal ikke lede efter kommafejl eller perfekte formuleringer. Du skal bare lytte.
- **Hvad der leder videre:** Knappen "Vælg en tekst".

### Boble 5.2 — Hvilken tekst vil du læse?

- **Hvad brugeren møder på denne skærm:** Vælg én tekst at læse højt.
- **Eventuel interaktion:** Brugeren vælger ét. **Kun tekster, der findes, vises.** Rækkefølgen (Heidi, runde 5):
  1. **Det, rummet foreslår** *(øverst, hvis det findes)*: den situation, hun markerede i 4.4 / hendes tekst fra eftersynet (1E.1). *Eftersyn uden tekst:* "Jeg skriver en lille prøvetekst" står øverst i stedet.
  2. **Tekster fra rummet:** "En af mine situationer" (fra Modul 4) · "Mine sætninger fra starten" (fra 1.6)
  3. **En tekst, hun allerede har:** "En tekst fra min hjemmeside eller et opslag" → hun læser den der, hvor den står *(intet felt; valgfrit at sætte den ind, se 5.3)*
  4. **En ny prøvetekst:** "Jeg skriver en lille prøvetekst" → felt med grå startsætning *"Hos mig …"*
     - *Nystartet, linje under:* Du behøver ikke have en hjemmeside eller et opslag endnu. Skriv tre linjer, som du kunne forestille dig at bruge, når du fortæller om din praksis.
  - *Findes formuleringen af, hvad der gør praksissen til noget særligt (Din værdi og plads på markedet):* "Det, der gør min praksis til noget særligt" (under punkt 2) – med linjen *"Giv den lyd – læs den højt, og hør, om den lyder som dig."*
- **Hvad der leder videre:** Knappen "Nu læser jeg højt".
- **Gemmes/får betydning senere:** `hoejtlaesningTekst` ({ kilde, tekst – tom, hvis hun læser der, hvor teksten står }).

### Boble 5.3 — Læs højt, og lyt *(reel forgrening; justering på samme skærm)*

- **Hvad brugeren møder på denne skærm:** *(Teksten vises stort, hvis den findes i rummet. Ellers: "Find din tekst frem, og læs den højt.")* Læs teksten højt – gerne i den stemme, du bruger, når du taler med en klient. Lyt bagefter efter de her tre ting:
- **Eventuel interaktion:** Tre små spørgsmål, hver med "Ja" / "Ikke helt":
  - "Lyder det som noget, jeg selv ville sige?"
  - "Lyder jeg lige så afslappet, som jeg er i mit rum?"
  - **"Kan jeg stå inde for det, der står?"** *(fremhævet)*
- **Eventuel respons eller feedback (vises under spørgsmålene):**
  - *Tre gange ja:* Så har du en tekst, der lyder som dig – og som du kan stå inde for. Den kan du bruge som eksempel i din tone-brief om lidt.
  - *Et eller to "ikke helt", men ja til at stå inde for det:* Godt lyttet. Det er små ting, og nu ved du, hvor de sidder. Vil du justere teksten lidt?
  - *"Ikke helt" til at stå inde for det:* Det er vigtigt, at du lagde mærke til det. En tekst, du ikke kan stå inde for, kommer til at lyde forkert – uanset hvor pæn den er. Vil du justere den? *(Teksten foreslås ikke som tekstprøve i tone-briefen.)*
  - 💬 *Guide (avatar: Marcus):* Det er ikke kommaerne, der tæller. Det er, om du kan genkende dig selv.
- **Justering (fold-ud på samme skærm, valgfri):** Ved et "ikke helt" vises linket **"Justér teksten"**, der folder et tekstfelt ud under svarene: *Ret de steder, hvor du snublede, eller hvor det ikke lød som dig. Du skal ikke gøre den perfekt – bare mere dig. Læs den højt igen bagefter.* *(Er teksten fra rummet, er feltet udfyldt på forhånd. Læste hun en tekst, der står et andet sted, står der: "Sæt din tekst ind her, hvis du vil rette i den" – helt valgfrit.)* Hendes ord og "sådan / ikke sådan" vises i lille skrift i siden. Under feltet: "Jeg har læst den højt igen" → *Lyder den mere som dig nu?* "Ja" / "Lidt". *Ja:* Så har du en tekst, du kan bruge som eksempel. *Lidt:* Det er helt fint. Den bliver bedre, jo oftere du læser dine tekster højt.
- **Hvad der leder videre:** Knappen "Videre" → 5.4.
- **Gemmes/får betydning senere:** `hoejtlaesningSvar` ({ somMig, afslappet, staaInde }), evt. `justeretTekst` – foreslås som tekstprøve i tone-briefen.

### Boble 5.4 — Lyder den som din stemme?

- **Hvad brugeren møder på denne skærm:** *(Teksten vises med hendes ord og "sådan / ikke sådan" ved siden af. Kommer hun fra eftersynet uden ord, vises hendes beskrivelse i stedet.)* Et sidste lille kig: lyder teksten som den stemme, du har fundet?
- **Eventuel interaktion:** "Ja" / "Noget af den" / "Ikke rigtig".
- **Eventuel respons eller feedback:**
  - *Ja:* Så hænger din stemme og din tekst sammen. Det er der, det begynder at blive let at skrive.
  - *Noget af den:* Det er helt normalt. En tekst behøver ikke rumme alle dine ord på én gang – en kort sms lyder anderledes end din forside. Det vigtige er, at intet går imod din stemme.
  - *Ikke rigtig:* Så kan det være teksten, der skal justeres – eller din beskrivelse af stemmen, der skal kigges på igen. Begge dele er helt i orden. Du kan markere det i tjeklisten om lidt, så du ved, hvad du vil vende tilbage til.
- **Hvad der leder videre:** Knappen "Saml det hele" → Modul 6.
- **Gemmes/får betydning senere:** `lyderSomStemmen`. *Ikke rigtig* betyder, at "Mine ord, og hvordan de lyder" står under "vil vende tilbage til" i 6.3 som udgangspunkt (hun kan ændre det).

---

## Modul 6 — Din tone-brief og din brandguide *(alle)*

Samler rummets resultater i en tone-brief – hendes egen huskeseddel, et arbejdsredskab til en helt almindelig tirsdag aften – og i brandguidens del 04 · Stemme.

### Boble 6.1 — Det, man også kalder tone of voice *(opsamling og forklaring på samme skærm)*

- **Hvad brugeren møder på denne skærm:** Tag et øjeblik og kig på det, du har fundet. *(Her vises hendes arbejde kort: retningen, hendes ord, hendes ladede ord, hvordan hun inviterer, og hendes tekster. Eftersyn: hendes beskrivelse og tekst.)* Det er ikke noget, du har fundet på. Det er din stemme – sat ord på.

  Det, du har arbejdet med her, kalder man *tone of voice*. Det er det faglige ord for, hvordan en virksomhed lyder – og det er godt at kende. For en dag får du måske hjælp til en tekst. Af en tekstforfatter, en designer, en, der laver din hjemmeside, eller et værktøj. Så er det ofte det første, de spørger om: "Hvad er din tone of voice?" Nu har du svaret.

  Men først og fremmest er det til dig. Når du sidder med et opslag, en besked eller en side på din hjemmeside, kan du tage den frem og mærke efter: lyder det her som min praksis?
- **Hvad der leder videre:** Knappen "Vis mig min tone-brief".

### Boble 6.2 — Din tone-brief

- **Hvad brugeren møder på denne skærm:** Her er din tone-brief. Den er samlet af det, du allerede har lavet – du skal ikke skrive noget nyt. Øverst står din huskeseddel: den korte udgave, du kan kigge på, hver gang du skal skrive noget. Resten kan du folde ud.
- **Eventuel interaktion:**
  - **Huskeseddel** *(øverst, altid synlig, fem korte linjer, redigerbare)*:
    - **Min praksis lyder:** hendes ord *(fx "varm, ligetil og rolig")*
    - **Klienten skal sidde tilbage med:** hendes retning
    - **Jeg bruger:** et uddrag af ord, der passer + hendes valg om fagsprog i én linje
    - **Jeg undgår:** et uddrag af ord, hun hellere vil undgå
    - **Husk:** Jeg må gerne være tydelig og invitere til booking. *(fast linje; hendes egen invitationssætning fra 3.4 står under, hvis den findes)*
  - **Hele briefen** *(kan foldes ud, fem dele, redigerbare)*:
    1. **Sådan skal min praksis lyde** – hendes ord *(karakter)*
    2. **Det skal klienten sidde tilbage med** – hendes retning
    3. **Mine ord** – ord, der passer · ord, jeg hellere vil undgå · mine klienters ord *(foreløbige bud står for sig med overskriften "Foreløbige bud på mine kommende klienters ord")* · sådan bruger jeg fagsprog · sådan inviterer jeg
    4. **Sådan og ikke sådan** – hendes "sådan / ikke sådan" pr. ord
    5. **Sådan lyder jeg** – en tekstprøve. Hun vælger hvilken *(kun de, der findes; den justerede tekst er foreslået, hvis den findes; en tekst, hun ikke kunne stå inde for, vises ikke)*: hendes sætninger fra "Sig det, som du ville sige det" / en af hendes situationer / den tekst, hun læste højt / den justerede tekst / hendes tekst fra eftersynet.

  Knapperne "Kopiér huskesedlen", "Kopiér hele briefen" og "Gem".
- **Eventuel respons eller feedback:**
  - *En del er tom (fx eftersyn uden ord, eller hun sprang noget over):* delen vises med linjen *"Kan skrives ind senere"* – ikke som en fejl.
  - Efter "Kopiér": *Kopieret. Du kan sætte den ind, hvor du har brug for den.*
  - En lille, grå linje under briefen: *Briefen er en huskeseddel, ikke en kontrakt. Den må gerne vokse med din praksis.*
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** `toneBrief`. Den endelige version overføres til brandguiden i Brandings fælles samling.

### Boble 6.3 — Hvad kan du bruge nu? *(tjekliste med tre tilstande)*

- **Hvad brugeren møder på denne skærm:** Ikke alt behøver at være på plads på én gang. Sæt kryds ved de dele, du kan bruge nu. Dem uden kryds er dem, du vil vende tilbage til – og det er helt i orden.
- **Eventuel interaktion:** Tjekliste med overskriften **"Det kan jeg bruge nu"** *(bruger tjekliste-komponenten; `mailKnap: true`)* – kun de dele, hun **har arbejdet med**:
  - Det, klienten skal sidde tilbage med
  - Mine ord, og hvordan de lyder
  - Ord, der passer – og ord, jeg hellere vil undgå
  - Mine klienters ord
  - Sådan bruger jeg fagsprog
  - Sådan inviterer jeg
  - Mine situationer
  - Min tekstprøve
  - *Eftersyn uden at have arbejdet videre:* "Min beskrivelse af, hvordan min praksis lyder" i stedet for de første tre

  *Udgangspunkt: alle punkter, hun har arbejdet med, er afkrydset, undtagen dem, hendes svar peger på, at hun vil vende tilbage til (nej-svar i eftersynet, "Ikke rigtig" i 5.4, "Ikke helt" til at stå inde for teksten i 5.3). Hun kan ændre alt.*

  **Under tjeklisten (ikke afkrydsbar):** **"Det har du ikke arbejdet med endnu"** – de dele, hun har sprunget over (fx klienternes ord, fagsprog, sin invitation, eller hele Modul 2–4 på eftersynsvejen), med linjen: *Du kan altid gå tilbage og tage dem, når du har lyst.* Vises kun, hvis der er noget.
- **Eventuel respons eller feedback:**
  - *Alle afkrydset og intet sprunget over:* Så er din stemme klar til brug. Du kan altid komme tilbage og justere.
  - *Nogle uden kryds eller sprunget over:* Godt, du ved, hvad du vil vende tilbage til. De dele står i din brandguide med en lille markering, så du kan finde dem igen.
  - *Nystartet (tilføjes):* Når dine første klienter kommer, så læs din tone-brief igen. Det er der, du hører, om den holder.
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** `stemmeTjekliste` ({ brugNu[], vendeTilbage[], ikkeArbejdet[] }). Del 04 · Stemme gemmes som *afklaret*, når alt er under "brugNu" og intet er "ikkeArbejdet"; ellers *hypotese*. Brugeren ser kun tjeklisten, ikke ordene. Brandguiden skelner mellem de tre tilstande.

### Boble 6.4 — To linjer om dig selv *(biografi, valgfri)*

- **Hvad brugeren møder på denne skærm:** En lille ekstra øvelse, hvis du har lyst. Skriv to linjer om dig selv – i din praksis' stemme. Ikke en hel "Om mig"-side, bare et lille bud på, hvordan den kunne lyde. Du bestemmer selv, hvor personligt det er.
- **Eventuel interaktion:** Hun vælger en startsætning (eller ingen): *"Jeg er …"* / *"Som behandler …"* / *"Min baggrund …"* / *"Jeg skriver selv min start"*. Den valgte startsætning sættes ind i et lille felt (2 linjer), hvor hun skriver videre. Plus knappen "Med i min biografi" (slået til, når hun har skrevet noget) og "Spring over". Hendes ord vises i lille skrift i siden.
- **Idé-bank-hint:** "Kom der en formulering, du gerne vil bruge et andet sted? Læg den i idé-banken."
- **Hvad der leder videre:** Knappen "Videre" eller "Spring over".
- **Gemmes/får betydning senere:** `biografi.stemme` ({ startsaetning, toLinjer, medIBiografi }). Samles til biografi-udkastet i Brandings fælles samling, hvor det også giver tonen for resten af udkastet.

### Boble 6.5 — Din brandguide · Stemme

- **Hvad brugeren møder på denne skærm:** Her er den del af din brandguide, der handler om, hvordan din praksis lyder. *(Forhåndsvisning af del 04 · Stemme: huskesedlen øverst, hele briefen under, dato, og de dele, hun vil vende tilbage til eller ikke har arbejdet med endnu, med en rolig markering.)*

  Sådan kan du bruge den:
  - *Når du skriver et opslag eller en besked:* kig på din huskeseddel, og læs teksten højt. Lyder det som din praksis?
  - *Når du skal have hjælp til en tekst:* giv din tone-brief til den, der skriver.
  - *Når du læser en tekst, en anden har skrevet til dig:* lyder den som dig – eller som alle andre?

  *(Nystartet: "Når du skriver din første tekst til hjemmesiden", "Når du fortæller, at du åbner din praksis", "Når du skal have hjælp til en tekst".)*
- **Eventuel interaktion:** Knappen "Gem i min brandguide".
- **Eventuel respons eller feedback:** *Gemt. De andre dele af din brandguide fylder du ud i de andre rum om branding – i den rækkefølge, du selv vil.*
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** `brandguide.del04` ({ toneBrief, tjekliste, markering, dato }). Gemmes lokalt på samme måde som del 01 fra Hvem er du og samles i Brandings fælles samling.

### Boble 6.6 — Hvor går du hen nu?

- **Hvad brugeren møder på denne skærm:** Din stemme hænger sammen med de andre rum om branding:
  - **Hvem er du som behandler?** – *vises kun, hvis hun ikke har været der:* hvordan din praksis skal opleves som helhed. Din stemme kan blive et godt udgangspunkt.
  - **Hvem kan du bedst hjælpe?** – når du ved, hvem du skriver til, bliver det lettere at ramme den rigtige lyd.
  - **Din værdi og plads på markedet** – det, der gør din praksis til noget særligt, skal også have sin lyd.

  Du vælger selv, hvor du vil hen – eller om du vil holde en pause først. Du har [antal] ting i din idé-bank.
  - 💬 *Guide (avatar: Sophia):* Din stemme var der hele tiden. Nu kan du også høre den, når du skriver. *(Nystartet: "…og den bliver tydeligere, når dine første klienter kommer.")*
- **Hvad der leder videre:** Knappen "Tilbage til Branding" → områdets "vælg rum"-side (`saveAndFinish()`, jf. `duf-vaekstrum-motor.md`). Rummet markeres som gennemført.
- **Gemmes/får betydning senere:** `rumFaerdigt`.

---

## Spørgsmål til jer, inden I bygger videre

- **Motoren:** rummet har eftersyn/hele vejen (styret af `harStemme`), to veje gennem Modul 2 (styret af om `personlighed[]` findes), nystartet-varianter (styret af `erfaring`), "vis kun valgte bobler" (1.3, 4.3), reelle forgreninger (1E.2, 2.3-logik-tjek, 2.7, 3.3, 4.4, 5.3) og hop tilbage med retur (2.7 → 2.3/2.6, 4.4 → 4.3). Samme retning som Hvem er du og Logo. Bekræft det konkrete i koden.
- **Fold-ud og trinvis visning på samme skærm:** 1.6 viser refleksionen under feltet efter første knaptryk, og 5.3 har en justering, der foldes ud. Det er nye mønstre i forhold til én skærm = én ting.
- **Læsning fra andre rum:** rummet læser `personlighed[]` og `arenaNotat` (Hvem er du) og Billeders `modul5_ord` og `modul6_stil` – kun som forslag. Ingen af dem må være en forudsætning; rummet skal virke fuldt ud uden. Målgruppens egne ord og formuleringen fra Din værdi og plads på markedet findes ikke endnu – byg pladsen til dem, men skjul mulighederne, indtil data findes.
- **`erfaring` på tværs af Branding:** gemmes ét sted, så det kun skal besvares én gang (samme som Hvem er du).
- **Tjekliste-komponenten bruges på to nye måder:** i 3.4 lægger afkrydsning ord til `ordUndgaa[]`, og i 6.3 er punkterne afkrydset på forhånd ud fra tidligere svar, og afkrydsningen bruges til at udlede afklaret/hypotese og markere dele i brandguiden. Under tjeklisten står desuden en ikke-afkrydsbar liste ("ikke arbejdet med endnu"). Komponenten er i dag rent selvvurderende (jf. `claude/DUF Teknisk - Tjekliste-komponent (afkrydsningspunkter).md`), så det skal Sophia sige god for.
- **Tre tilstande pr. del:** brug nu / vende tilbage / ikke arbejdet med. Rummet skal kunne afgøre "ikke arbejdet med" ud fra, hvilke bobler hun har sprunget over eller ikke set (eftersynsvejen springer Modul 2–4 over).
- **Nye svarmåder:** ord-kort, hun selv skriver (3.1, 3.6), tre-knaps-vurdering pr. tekstprøve (2.4), "samme / andet ord / udeladt" pr. træk (2.3), valgfri indsæt-og-ret-tekst (5.3), redigerbar tone-brief med huskeseddel og to kopiér-knapper (6.2), valg af startsætning (6.4), "nøjes med én" (4.2).
- **Ordlisten (2.5), tekstprøverne (2.4), invitationerne og sælger-udtrykkene (3.4), eksemplerne på ladede ord (3.1) og huskesedlens faste "Husk"-linje (6.2)** skal ligge i datafilen, så de let kan redigeres.
- **Brandguiden findes ikke endnu:** del 04 · Stemme, tone-briefen og biografiens byggesten gemmes lokalt og samles i Brandings fælles samling, når den bygges. Tomme dele vises som "kan skrives ind senere", aldrig som fejl.
- **Juridisk:** tekstprøverne, invitationerne, eksemplerne i 3.5 og de fiktive behandlere (Lise, Ahmed) er skrevet uden helbredsløfter, men skal gennemgås, når DUF's interne juridiske guideline findes.
- **Se også-skilte** peger på rum, der ikke er bygget endnu (Velkommen til Branding, Hvem kan du bedst hjælpe?, Den gode praksis). De er kun informative.
- **Mobil:** højtlæsning (5.3) virker på telefon uden teknik. Bobler med to lister (3.1), to tekster side om side (4.4, 2.7), fold-ud (1.6, 5.3) og briefen (6.2) skal testes på smal skærm – side om side bliver til under hinanden.
- **Hvem er du skal besøges bagefter** (Heidi 2026-11-30), så det virker den anden vej:
  - 4.2 / 4.4: findes `toneOrd[]`, vises hendes ord som forslag, og hendes "sådan / ikke sådan" om sprog vises i lille skrift – *"Du har fundet ud af, hvordan din praksis lyder. Nu ser vi på, hvordan den opleves som helhed."*
  - 4.6 og 7.6: "Tone of voice" skal hedde **"Sådan lyder din praksis"**.
  - Tjek, at myterne i de to rum ikke føles som en gentagelse.
  - Overvej, om Hvem er du's 3.5 ("det, din praksis ikke skal forbindes med") og `ordUndgaa[]` her kan vises som forslag for hinanden.
- **Branding Context og rummets Context** bruger stadig ordene "tone of voice" som rummets navn og "rigtige / fremmede ord". Manuskriptet her er gældende; de to Context-dokumenter opdateres ved næste gennemgang.
