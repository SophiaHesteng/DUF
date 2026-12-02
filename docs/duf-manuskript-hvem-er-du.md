# MANUSKRIPT — Hvem er du som behandler?

*Status: Godkendt af Heidi 2026-11-29. Opdateret samme aften efter Heidis test af fase 1, og 2026-11-30 efter test af Modul 3 (tid til at tænke og et eksempel til hver værdi i 3.4, "Videre" kræver mindst ét felt i 3.4 og 4.4; se rettelse 7–9). Rettelser fra fase 1 (rettelse 1–6 i [[DUF Opdatering - Hvem er du (samles under test)]]: nystartet-udgaver af 2.2/2.3a/2.3c, ingen forudsat uddannelse, 1.6 uden forvalg, den lille idé-bank, "dit hvorfor" i stedet for "why" og en blødere start i 1.2 og 1.4). Skrevet fra bunden (intet ChatGPT-udkast) ud fra [[DUF Vækstrum Context - Hvem er du som behandler]] og [[DUF Vækstområde Context - Branding]], i tonen fra [[DUF Proces - Manuskript-revision og tone]], over otte runder med Heidi og to second opinions fra ChatGPT. Ændringslog, besvarede spørgsmål og begrundelser ligger i [[DUF Manuskript-revision - Hvem er du som behandler]]. Vækstrum-ID: BRA-HVEM-001 · uddybende · hjem: Branding. Side: `hvem-er-du.html`. Repo-kopi: `docs/duf-manuskript-hvem-er-du.md`.*

**Sådan læses dette dokument:** hvert modul er delt i bobler (én boble = én skærm). Hver boble har feltet "Hvad brugeren møder på denne skærm" og udfylder kun de øvrige felter, når det er relevant. **Se også** er det lille skilt, der viser, at emnet hører til et andet rum (kun informativt, ét pr. boble). En 💬-linje er en Guide-bemærkning med avatar. **Tekster, brugeren ser, henviser aldrig til modul- eller boblenumre.** *Kursiv i parentes* er noter til design og udvikling, ikke brugertekst.

## Tre dele, to veje gennem hver

Rummet arbejder med tre byggesten: **hvorfor** (Modul 2), **værdier** (Modul 3) og **brandpersonlighed** (Modul 4). I Modul 1 fortæller brugeren, hvilke af dem hun allerede har formuleret. For hver byggesten får hun så én af to veje:

| Vej | Hvem | Ser |
|---|---|---|
| **Eftersyn** | Har allerede formuleret byggestenen og bruger den | Skriver den ind, tjekker den mod tre spørgsmål og vælger selv, om hun vil arbejde mere med den |
| **Hele vejen** | Har den ikke – eller kun "inderst inde" | Hele modulets øvelser |

Modul 5 (kritik), 6 (prøv det af) og 7 (ind i brandguiden) er for alle. En bruger med alle tre byggesten på plads møder ca. 14 bobler; en bruger, der starter fra bunden, ca. 30 (anslået).

## Varianter for nystartede

En bruger, der endnu ikke har klienter (lige startet eller stadig ved at lære faget), får de samme spørgsmål – hun henter bare sine svar fra et andet sted: det, hun har lært (på en uddannelse, et kursus eller på egen hånd), øvebehandlinger, egne oplevelser som klient og det arbejdsliv, hun kommer fra. Derfor er det **varianter, ikke et eget spor**. Hvor erfaring indgår, spørges der fremad ("hvad skal klienten kunne mærke?") i stedet for bagud ("hvad oplever klienten?"), og det er helt naturligt at gemme svarene som hypotese.

Styres af `erfaring` (klienter / nystartet), som sættes i Brandings åbning. Har brugeren ikke været der, spørger rummet selv i 1.6. Bobler med en nystartet-variant: 1.6, 2E.2, 2.1, 2.2, 2.3a, 2.3b, 2.3c, 2.5, 3E.2, 3.4, 3.6, 4.6, 5.2, 5.4, 5.5, 6.2, 7.4, 7.5, 7.6.

*Afvigelse fra Context: Context beskriver ét samlet "kort eftersyn" i stedet for hele rummet. Her er eftersynet delt op pr. byggesten, så en, der har sit hvorfor men ikke sine værdier, kun springer det over, hun allerede har. Se spørgsmål 1.*

## Det, rummet husker (til udvikling)

Alt gemmes lokalt på brugerens enhed (samme princip som resten af DUF).

- `erfaring` (klienter / nystartet) – læses fra Brandings åbning, ellers sat i 1.6. Styrer nystartet-varianterne.
- `myter[]` (Modul 1: hvilke myter hun valgte)
- `harAllerede[]` (why / vaerdier / personlighed / ingen) – styrer eftersyn eller hele vejen i Modul 2–4
- `whyEftersyn` ({ merEndHjaelpe, kanGenkendes, kanSigesHoejt }) – kun eftersyn
- `whySpoergsmaal[]` (hvilke af de fire spørgsmål hun valgte) og `whySvar` ({ startede, oejeblikke, utaalmodig, skabe })
- `drivkraefter[]` (1–3 korte ord eller sætninger)
- `why` (1–2 sætninger) og `whyMarkering` (afklaret / hypotese)
- `ideBank[]` (tværgående i DUF; hints i Modul 2–4)
- Modul 5: `kritikForhold` (rammer / alleTilfredse / afviser / trækkerSigTilbage / ikkeMeget), `lytTil` ({ udvikle, klientOplevelse, ikkeBetydning }), `feedbackOevelse` (valgfri, kun lokalt), `arenaNotat`
- Modul 6: `beslutning` ({ type, tekst }), `afproevning` ({ why, vaerdier[], traek[] }: passer / passerIkke / vedIkke), `hjalpDet` (ja / lidt / nej)
- Modul 7: `arenaIBrandguide` (ja / nej), `brandguide.del01` ({ why, drivkraefter, vaerdier, personlighed, markeringer, dato }), `biografi.hvemErDu` ({ begyndte, staarFor, erfaringer, klienterSkalVide, medIBiografi{} }), `rumFaerdigt`
- **Status (fælles for hvorfor, værdier og brandpersonlighed):** *afklaret* = "jeg kan genkende det og bruge det nu"; *hypotese* = "mit bedste foreløbige bud, som jeg vil afprøve". Afklaret betyder ikke færdig for altid – alt kan justeres. Brugeren vælger altid selv status; intet bliver automatisk hypotese, fordi hun er nystartet. Eftersynets "godt nok for nu" er hendes eget valg af hypotese.
- `faerreEndAnbefalet` (værdier / træk) og `vaerdiPrioriteret` (false, hvis hun beholder flere end fem værdier) – så brandguiden kan nævne det roligt, ikke som en fejl.
- Uddybninger kan mangle (eftersyn med "Gem bare navnene/trækkene", eller en værdi, hun sprang over). Brandguiden skal vise det som "kan skrives ind senere", ikke som et tomt felt eller en fejl.
- Modul 3: `vaerdiEftersyn` ({ betydning, klientOplever, hjulpetValg }), `vaerdiKort[]` (valgte ord i 3.2, inkl. egne), `vaerdier[]` ({ navn, betydning, handling, valg, markering }), `vaerdiMarkering` (afklaret / hypotese), `ikkeForbindes[]` (valgfri, til pejlemærkerne)
- Modul 4: `personlighedEftersyn` ({ passer, ikkeSaadan, udenRolle }), `personlighedTraek[]` (valgte træk i 4.2), `personlighed[]` ({ traek, saadan, ikkeSaadan }), `personlighedMarkering` (afklaret / hypotese)
- **Læses fra andre rum (kun som forslag, kræves aldrig; tilføjet 2026-12-01):** `toneOrd[]` ({ ord, saadan, ikkeSaadan }) fra "Sådan lyder din praksis" – læses fra det rums endelige resultat (side-id `saadan-lyder-din-praksis`). Bruges i 4.2 og 4.4. Mangler det, ser 4.2 og 4.4 ud som før.

## Modul 1 — Hvorfor din praksis findes *(alle)*

### Boble 1.1 — Velkommen

- **Hvad brugeren møder på denne skærm:**
  - *Kommer fra Brandings åbning, hvor hun ikke svarede et klart ja til "Ved du, hvad der driver dig i dit arbejde, og hvad din praksis står for?" (spørgsmål 5 i kortlægningen, jf. Branding Context):* Du nævnte, at det kan være svært at sætte ord på, hvad din praksis står for. Det er et godt sted at begynde. Her finder vi ordene frem sammen.
  - *Kommer direkte til rummet:* Velkommen. Her skal det handle om, hvorfor din praksis findes, hvad den står for, og hvordan den skal opleves. Du har måske allerede en fornemmelse af det, eller også er det stadig svært at sætte ord på. Begge dele er et fint sted at starte. Vi undersøger det sammen, så du ender med noget, du kan bruge. Der er ingen rigtige eller forkerte svar, og du bestemmer selv, hvor meget af dig selv du vil dele.
- **Hvad der leder videre:** Knappen "Lad os begynde".

### Boble 1.2 — Hvad har du hørt?

- **Hvad brugeren møder på denne skærm:** Når man skal sætte ord på, hvorfor man gør det, man gør, og hvad man står for, følger der tit nogle forestillinger med. Nogle af dem kan gøre opgaven større og tungere, end den behøver at være. Genkender du nogen af dem? Vælg dem, der ringer en klokke.
- **Eventuel interaktion:** Brugeren vælger ingen, én eller flere: "Min grund til at være behandler skal være en stor, gribende historie" / "Der findes ét rigtigt svar, og jeg skal finde det" / "Jeg vil jo bare gerne hjælpe – det burde være nok" / "Værdier er pæne ord, man skriver på hjemmesiden" / "Ingen af dem, jeg vil bare i gang". *("Ingen af dem" kan ikke vælges sammen med en myte, samme mønster som Logo 1.2.)*
- **Hvad der leder videre:** Knappen "Vis mig". Brugeren ser kun de myte-bobler (1.3a-d), hun har valgt, og går derefter videre til 1.4.
- **Gemmes/får betydning senere:** `myter[]`.

### Boble 1.3a-d — Myte-bobler *(vises kun for valgte myter)*


- **1.3a, den store historie:** Dit hvorfor behøver ikke være en dramatisk historie. For mange er det noget stille: en nysgerrighed, kærlighed til håndværket eller ønsket om at arbejde på sin egen måde. Det er lige så ægte – og lettere at leve op til i hverdagen.
- **1.3b, det ene rigtige svar:** Der er ikke ét rigtigt hvorfor, der ligger og venter på at blive fundet. Du kan have flere ting, der driver dig, og de tæller alle sammen. Det, du skriver her, gælder nu. Det må gerne vokse med dig.
- **1.3c, "jeg vil bare hjælpe":** At ville hjælpe er et fint udgangspunkt. Det vil bare næsten alle behandlere. Det interessante er, hvad der ligger under – og det graver vi lidt i om lidt.
- **1.3d, pæne ord:** Gode værdier er mere end pynt. De hjælper dig med at vælge: hvad du siger ja til, og hvad du siger nej til. Det er den slags, vi arbejder med her.
- **Hvad der leder videre:** "Videre" til næste valgte myte eller 1.4.

### Boble 1.4 — Hvad, hvordan og hvorfor

- **Hvad brugeren møder på denne skærm:** Hvorfor gør du egentlig det, du gør? Det lyder som et enkelt spørgsmål, men det kan være overraskende svært at svare på. Mange siger "fordi jeg gerne vil hjælpe" – og det er et fint sted at begynde. Her er et enkelt billede, der kan hjælpe dig lidt dybere ned. Din praksis kan beskrives i tre lag:
  - **Hvad** du gør: fx zoneterapi, kranio-sakral terapi eller massage. Det er det, de fleste skriver om først.
  - **Hvordan** du gør det: din måde, din metode, det særlige ved at komme hos dig.
  - **Hvorfor** du gør det: det, der driver dig, og som er med til at præge den måde, du driver din praksis på. Det er ofte det sværeste at sætte ord på.

  *(Lille linje under de tre lag:)* Billedet kommer fra forfatteren Simon Sinek, som kalder det "why". Vi kalder det bare dit hvorfor.

  Når du bliver mere bevidst om dit hvorfor, kan det blive lettere at sætte ord på resten. Derfor begynder vi der. Bagefter kigger vi på dine værdier, og på hvordan din praksis skal opleves.
- **Hvad brugeren møder (fortsat, lille boks nederst):** Vi arbejder med din *praksis*, med dig som afsender – ikke med dit private liv. Du behøver ikke dele mere, end du har lyst til.
  - 💬 *Guide (avatar: Heidi):* Du skal ikke finde på noget. Vi tager udgangspunkt i det, du allerede ved, og undervejs må det gerne tage form.
- **Hvad der leder videre:** Knappen "Hvor står jeg?".

### Boble 1.5 — Hvad har du allerede? *(skillepunktet)*

- **Hvad brugeren møder på denne skærm:** Nogle har allerede skrevet noget af det her ned, andre har det kun i maven. Begge dele er et fint sted at starte. Hvad har du allerede sat ord på – så du kan skrive det ned her og bruge det som udgangspunkt?
- **Eventuel interaktion:** Brugeren vælger ingen, én eller flere: "Hvorfor min praksis findes" / "Mine værdier" / "Hvordan min praksis skal opleves" / "Ingen af dem endnu – eller kun inderst inde". *("Ingen af dem" slukker de andre og omvendt.)*
- **Eventuel respons eller feedback:**
  - *Ingen valgt / "Ingen af dem":* Så tager vi det hele fra begyndelsen, i små bidder. Du kan holde pause, når du vil, og komme tilbage.
  - *Én eller to valgt:* Godt. Det, du allerede har, tjekker vi kort, så du ikke laver arbejdet to gange. Resten tager vi i ro og mag.
  - *Alle tre valgt:* Så er du godt på vej. Vi tager et kort eftersyn af det hele og ser, om det holder, når du skal bruge det i praksis.
- **Hvad der leder videre:** Knappen "Videre" → 1.6, hvis `erfaring` ikke allerede er kendt fra Brandings åbning. Ellers direkte til Modul 2: 2E.1 (eftersyn), hvis hvorfor er valgt, ellers 2.1 (hele vejen).
- **Gemmes/får betydning senere:** Ja, `harAllerede[]` styrer eftersyn eller hele vejen i Modul 2, 3 og 4.

### Boble 1.6 — Har du allerede klienter? *(kun hvis Brandings åbning ikke har spurgt)*

- **Hvad brugeren møder på denne skærm:** Et sidste spørgsmål, inden vi går i gang. Har du allerede klienter?
- **Eventuel interaktion:** Brugeren vælger ét: "Ja" / "Jeg er lige startet, eller er stadig ved at lære faget". Intet er valgt på forhånd. Er der et gemt svar, vises det som valgt med linjen: *"Du har svaret tidligere. Du kan ændre det her."*
- **Eventuel respons eller feedback:**
  - *Ja:* Godt. Så kan du hente mange af dine svar fra det, du har oplevet sammen med dine klienter.
  - *Nystartet:* Så henter du dine svar fra andre steder: det, du har lært – på en uddannelse, et kursus eller på egen hånd –, dine øvebehandlinger, de gange du selv har været klient, og det arbejdsliv, du kommer fra. Det er lige så gyldigt. Det, du skriver, bliver et første bud, som tager form, når klienterne kommer – og du kan altid komme tilbage og justere.
  - **Se også:** Velkommen til Branding (Branding). *Hvor du står med din praksis, og hvad det betyder for resten af dit arbejde med branding.*
- **Hvad der leder videre:** Knappen "Lad os gå i gang" → 2E.1 eller 2.1 (som ovenfor).
- **Gemmes/får betydning senere:** `erfaring`. Gemmes, så Brandings andre rum også kan bruge svaret.

## Modul 2 — Find dit hvorfor

### Vej: Eftersyn *(hun har allerede formuleret sit hvorfor)*

#### Boble 2E.1 — Skriv dit hvorfor her

- **Hvad brugeren møder på denne skærm:** Skriv dit hvorfor, som du har det nu. Det må gerne være i stikord, og det behøver ikke være pænt.
- **Eventuel interaktion:** Fritekst (1–3 sætninger).
- **Hvad der leder videre:** Knappen "Lad os kigge på det".
- **Gemmes/får betydning senere:** `why`.

#### Boble 2E.2 — Holder det?

- **Hvad brugeren møder på denne skærm:** *(Brugerens hvorfor vises øverst.)* Tre små spørgsmål. Svar ærligt – det er kun dig, der ser det.
- **Eventuel interaktion:** Tre ja/nej-valg:
  - "Siger det noget mere konkret end, at jeg gerne vil hjælpe?"
  - "Kan jeg genkende det i den måde, jeg driver min praksis på?" *(Nystartet: "Kan jeg se det for mig i den praksis, jeg er ved at bygge op?")*
  - "Føles det ærligt og naturligt, når jeg læser det?"
- **Eventuel respons eller feedback (reel forgrening):**
  - *Tre gange ja:* Så har du et hvorfor, der kan bruges. Vi gemmer det, som det er. → 2.6 (`whyMarkering` sættes til afklaret)
  - *Et eller flere nej:* Det er helt normalt. Et hvorfor, der er skrevet for et stykke tid siden, kan godt have brug for et kig. Vil du arbejde lidt med det, eller er det godt nok for nu? To knapper: "Ja, lad os arbejde med det" → 2.2 i eftersyns-udgave (se dér) / "Det er godt nok for nu" → hvorfor'et gemmes som **hypotese** → 2.6
- **Gemmes/får betydning senere:** `whyEftersyn`, `whyMarkering`. Svarene på de tre spørgsmål følger med, hvis hun arbejder videre (vises i 2.4).

### Vej: Hele vejen

#### Boble 2.1 — Hvad driver dig?

- **Hvad brugeren møder på denne skærm:**
  - *Har klienter:* Vi starter ikke med at skrive et hvorfor. Vi starter med at kigge på din praksis, på det, du har gjort, og det, du mærker. Svarene kommer ofte frem, når man kigger tilbage på konkrete øjeblikke frem for at tænke stort. Lad os prøve.
  - *Nystartet:* Vi starter ikke med at skrive et hvorfor. Vi starter med at kigge på det, du har oplevet og mærket på vejen hertil – mens du har lært faget, i dine øvebehandlinger, som klient selv eller i dit tidligere arbejdsliv. Svarene kommer ofte frem, når man kigger på konkrete øjeblikke frem for at tænke stort. Lad os prøve.
- **Hvad der leder videre:** Knappen "Vis mig spørgsmålene".

#### Boble 2.2 — Vælg dine spørgsmål

- **Hvad brugeren møder på denne skærm:**
  - *Hele vejen:* Her er fire spørgsmål, der kan hjælpe dig med at finde frem til, hvad der driver din praksis. Vælg gerne to eller tre, der vækker noget i dig. Du må også vælge dem alle – eller nøjes med ét, hvis det er dér, du finder noget vigtigt.
  - *Eftersyns-udgave (kommer fra 2E.2):* *(Hendes hvorfor vises øverst.)* Vi tager udgangspunkt i det, du allerede har skrevet. Du behøver ikke begynde forfra. Vælg et eller flere af spørgsmålene her, og brug dem til at undersøge, om der er noget, du vil tilføje, ændre eller sige anderledes.
- **Eventuel interaktion:** Brugeren vælger mindst ét (to eller tre anbefales, men det er ikke en regel): "Hvad fik dig i gang?" *(nystartet: "Hvad fik dig til at vælge det her fag?")* / "Hvornår i en behandling giver det allermest mening for dig?" *(nystartet: "Hvornår har du mærket, at det her er det rigtige for dig?")* / "Hvad i din branche gør dig utålmodig?" / "Hvad vil du gerne være med til at skabe?"
- **Hvad der leder videre:** Knappen "Lad os begynde". Brugeren ser kun de spørgsmålsbobler (2.3a-d), hun har valgt.
- **Gemmes/får betydning senere:** `whySpoergsmaal[]`.

#### Boble 2.3a-d — Spørgsmålsbobler *(vises kun for valgte spørgsmål)*

Hver boble har et fritekstfelt og en grå startsætning i feltet, som brugeren kan skrive videre på eller slette.

- **2.3a, hvad fik dig i gang?** Tænk tilbage på dengang, du begyndte. Var det en oplevelse, en person, en nysgerrighed – eller noget helt fjerde? Du bestemmer selv, hvor meget af din historie du tager med. Et par ord er nok.
  - *Startsætning:* "Jeg begyndte, fordi …"
  - *Nystartet:* Tænk tilbage på dengang, du valgte at blive behandler. Var det en oplevelse, en person, en nysgerrighed – eller noget helt fjerde? Du bestemmer selv, hvor meget af din historie du tager med. Et par ord er nok. *Startsætning:* "Jeg valgte det, fordi …"
- **2.3b, hvornår giver det mest mening?** Tænk på en behandling, hvor du gik derfra og tænkte: *det er derfor, jeg gør det her.* Hvad skete der? Hvad var det, der gjorde det så meningsfuldt?
  - *Startsætning:* "Det giver mest mening, når …"
  - *Nystartet:* Tænk på en øvebehandling, en dag hvor du lærte noget nyt om faget, eller en gang, du selv var klient, hvor du tænkte: *sådan vil jeg gøre det.* Hvad skete der? Hvad var det, der gjorde det så rigtigt? *Startsætning:* "Jeg mærkede det, da …"
- **2.3c, hvad gør dig utålmodig?** Det, der gør dig utålmodig, kan nogle gange pege på noget, der betyder meget for dig. Er der noget i din branche – en tone, en måde at gøre tingene på, noget der mangler – som får dig til at tænke: *det kan gøres bedre?*
  - *Startsætning:* "Jeg bliver utålmodig, når …"
  - *Nystartet:* Det, der gør dig utålmodig, kan nogle gange pege på noget, der betyder meget for dig. Er der noget i din branche – noget, du har mødt, mens du lærte faget, som klient selv eller bare set udefra – som får dig til at tænke: *det kan gøres bedre?* *Startsætning:* uændret.
- **2.3d, hvad vil du skabe?** Forestil dig, at din praksis har fungeret i fem år. Hvad har den været med til at skabe – for dine klienter, for dig, eller for den måde, folk tænker om dit fag?
  - *Startsætning:* "Jeg vil gerne være med til at …"
- **Hvad der leder videre:** "Videre" til næste valgte spørgsmål eller 2.4.
- **Gemmes/får betydning senere:** `whySvar`.

#### Boble 2.4 — Det har du skrevet

- **Hvad brugeren møder på denne skærm:** *(Brugerens svar vises samlet. Kommer hun fra eftersynet, vises hendes oprindelige hvorfor øverst.)* Læs det igennem i ro. Er der noget, der går igen? Et ord, en følelse, en retning? Skriv de ting ned, der driver dig – ét til tre. Det kan være ét ord eller en kort sætning. Dine drivkræfter må gerne være forskellige og behøver ikke passe sammen til én fortælling. De tæller alle sammen.
- **Eventuel interaktion:** 1–3 korte felter ("Drivkraft").
- **Eventuel respons eller feedback:** En lille, grå hjælpelinje under felterne: *Fx "jeg elsker mit fag", "jeg vil gerne bestemme over min egen arbejdsdag" eller "jeg savner en roligere tilgang i branchen".*
- **Idé-bank-hint:** "Var der et ord her, du gerne vil huske til et navn eller en overskrift? Læg det i idé-banken."
- **Hvad der leder videre:** Knappen "Lad os samle det".
- **Gemmes/får betydning senere:** `drivkraefter[]`, evt. `ideBank[]`.

#### Boble 2.5 — Dit foreløbige hvorfor

- **Hvad brugeren møder på denne skærm:** *(Brugerens drivkræfter vises øverst.)* Nu samler vi det i et par sætninger. Det er ikke en livsmission, du skal kunne forsvare resten af livet. Det er en formulering af det, der driver din praksis nu, og den må gerne være lidt ru i kanten. Du behøver heller ikke presse det hele ind i én sætning: dine drivkræfter bliver gemt, så nuancerne ikke forsvinder.

  Her er nogle eksempler fra behandlere, vi har fundet på, så du kan se, hvor forskellige de kan være:
  - *Lise, zoneterapeut:* "Min praksis findes, fordi jeg tror på, at alle har brug for et sted at lande. Jeg vil gerne skabe et sted, hvor mine klienter kan få den oplevelse."
  - *Ahmed, massør:* "Jeg arbejder med det, jeg gør, fordi jeg elsker håndværket, og fordi jeg synes, kropsbehandling skal være ligetil og uden mystik."
  - *Birthe, kranio-sakral terapeut:* "Jeg arbejder med kranio-sakral terapi, fordi jeg holder af det stille og nærværende arbejde med mennesker. Jeg vil gerne være med til at give plads til en anden måde at møde kroppen på."
  - *Camilla, akupunktør:* "Jeg har min praksis, fordi jeg holder af at fordybe mig i mit fag og gerne vil have friheden til at tilrettelægge mit arbejde på min egen måde."

  Lån gerne en startsætning, men ikke indholdet. Dit hvorfor skal lyde som dig.
- **Eventuel interaktion:** Fritekst (1–3 sætninger; udfyldt på forhånd med hendes hvorfor, hvis hun kommer fra eftersynet) med valgfri startsætning: "Min praksis findes, fordi …" / "Jeg arbejder med det, jeg gør, fordi …" / "Jeg vil gerne være med til at …". Derefter et valg: "Det føles rigtigt" (afklaret) / "Det er et første bud" (hypotese).
- **Eventuel respons eller feedback:**
  - *Afklaret:* Godt. Så har du noget at holde dine valg op imod.
  - *Hypotese:* Det er helt fint. Et første bud, du kan arbejde videre med, er mere værd end en formulering, du aldrig får skrevet. Du kan altid komme tilbage og rette det.
  - *Nystartet (tilføjes under begge svar):* Når dine første klienter kommer, så kig på det igen. Det er der, du finder ud af, om det holder – og det er helt i orden, hvis det ændrer sig.
  - 💬 *Guide (avatar: Heidi):* Det behøver ikke være færdigt. Det skal bare være dit.
- **Hvad der leder videre:** Knappen "Gem mit hvorfor".
- **Gemmes/får betydning senere:** `why`, `whyMarkering`. Skrives senere ind i brandguidens del 01 · Identitet (Modul 7).

#### Boble 2.6 — Hvor dit hvorfor peger hen *(begge veje)*

- **Hvad brugeren møder på denne skærm:** *(Brugerens hvorfor vises.)* Dit hvorfor peger ofte i en retning. Måske mod en bestemt måde at arbejde på, eller mod noget, du gerne vil sige til verden. Det er der, din metode og dit budskab begynder – og dem arbejder vi med et andet sted, når du er klar. Lige nu er det nok at vide, at hvorfor'et er på plads.
  - **Se også:** Din værdi og plads på markedet (Branding). *Hvordan dit hvorfor bliver til en metode, et budskab og et svar på "hvorfor dig?".*
- **Idé-bank-hint:** "Fik du en tanke om en metode eller et budskab? Læg den i idé-banken, så venter den på dig."
- **Hvad der leder videre:** Knappen "Videre til dine værdier" → Modul 3: 3E.1 (eftersyn), hvis værdier er valgt i 1.5, ellers 3.1.

## Modul 3 — Dine værdier

### Vej: Eftersyn *(hun har allerede formuleret sine værdier)*

#### Boble 3E.1 — Skriv dine værdier her

- **Hvad brugeren møder på denne skærm:** Skriv de værdier, du allerede arbejder ud fra. Et ord eller en kort sætning for hver er nok.
- **Eventuel interaktion:** 1–7 korte felter ("Værdi"). *(Flere end fem er tilladt her; det tager vi fat på i næste boble.)*
- **Hvad der leder videre:** Knappen "Lad os kigge på dem".
- **Gemmes/får betydning senere:** `vaerdier[].navn`.

#### Boble 3E.2 — Kan de bruges?

- **Hvad brugeren møder på denne skærm:** *(Hendes værdier vises øverst.)* Tre små spørgsmål om dine værdier som helhed.
- **Eventuel interaktion:** Tre ja/nej-valg:
  - "Ved jeg, hvad hver af dem betyder for min praksis – ikke bare som ord?"
  - "Kan jeg pege på, hvordan en klient oplever dem, når hun er hos mig?" *(Nystartet: "Kan jeg beskrive, hvad en klient skal kunne mærke af dem?")*
  - "Har de hjulpet mig med at sige ja eller nej til noget?" *(Nystartet: "Har de hjulpet mig med at vælge noget til eller fra, fx mens jeg har bygget min praksis op?")*
- **Eventuel respons eller feedback (reel forgrening):**
  - *Tre gange ja, og højst fem værdier:* Så har du værdier, der er i brug. Du kender dem godt – vil du også skrive, hvad de betyder for dig, så det står i din brandguide? To knapper: "Ja, lad mig skrive det ind" → 3.4 (navnene er udfyldt på forhånd) / "Gem bare navnene" → 3.5. *(Vælger hun det sidste, viser brandguiden kun navnene, med en rolig linje om, at uddybningen kan skrives ind senere – ikke som en fejl.)*
  - *Tre gange ja, men flere end fem:* Dine værdier virker. Der er bare mange af dem, og det kan gøre dem sværere at prioritere efter. Vil du vælge de 3–5 vigtigste? To knapper: "Ja, lad os prioritere" → 3.3 i eftersyns-udgave / "Nej, de bliver alle sammen" → værdierne gemmes med `vaerdiPrioriteret: false` (ikke som hypotese – hun vælger selv status i 3.6) → 3.5
  - *Et eller flere nej:* Det er helt almindeligt. Mange har gode værdier, de aldrig har haft tid til at fylde ud. Vil du arbejde lidt med dem? To knapper: "Ja, lad os fylde dem ud" → 3.3 i eftersyns-udgave, hvis hun har flere end fem, ellers direkte til 3.4 / "Det er godt nok for nu" → gemmes som **hypotese** → 3.5
- **Gemmes/får betydning senere:** `vaerdiEftersyn`, `vaerdiMarkering`.

### Vej: Hele vejen

#### Boble 3.1 — Værdier, der kan bruges

- **Hvad brugeren møder på denne skærm:** En værdi er noget, din praksis står på. Ikke et ord, der lyder godt, men noget, du kan mærke, når du skal vælge. Derfor tager vi det i tre trin: først finder du de ord, der siger dig noget, så vælger du de vigtigste, og til sidst fylder du dem ud, så de kan bruges i hverdagen.
- **Hvad der leder videre:** Knappen "Vis mig ordene".

#### Boble 3.2 — Hvilke ord siger dig noget?

- **Hvad brugeren møder på denne skærm:** Her er en række ord, som mange behandlere bruger om deres praksis. Tryk på dem, der siger dig noget. Vælg så mange, du vil – vi sorterer bagefter. Mangler du et ord, så skriv det selv.
- **Eventuel interaktion:** Værdi-kort, der kan vælges til og fra: nærvær · tryghed · ro · ærlighed · faglighed · grundighed · enkelhed · respekt · ligeværd · omsorg · nysgerrighed · mod · frihed · fordybelse · humor · glæde · åbenhed · tillid · ansvar · kvalitet · tilgængelighed · fællesskab · balance · naturlighed. Plus et felt: "Mit eget ord".
- **Eventuel respons eller feedback:** En lille, grå linje, når hun har valgt ord, som mange bruger (nærvær, tryghed, omsorg): *Det er helt fint at vælge et ord, mange andre også bruger. Det, der gør det til dit, er det, du fylder i det om lidt.*
- **Eventuel respons eller feedback (færre end tre ord):** Du har valgt [antal]. Vi anbefaler tre til fem, så du har lidt at vælge imellem, når det bliver svært. Vil du kigge efter et par ord mere, eller fortsætte med dem, du har? To knapper: "Jeg kigger lidt mere" (bliver i 3.2) / "Jeg fortsætter med dem, jeg har" → 3.4. *(Gemmes som `faerreEndAnbefalet`, så Modul 7 kan nævne det roligt.)*
- **Hvad der leder videre:** Knappen "Videre". 3–5 ord → 3.4 (3.3 springes over). Flere end fem → 3.3. Færre end tre → svaret ovenfor.
- **Gemmes/får betydning senere:** `vaerdiKort[]`.

#### Boble 3.3 — De vigtigste

- **Hvad brugeren møder på denne skærm:**
  - *Hele vejen:* *(Hendes valgte ord vises som kort.)* Nu skal vi ned på 3–5. Forestil dig, at du står over for en svær beslutning i din praksis. Måske et samarbejde, der lyder spændende, men ikke helt føles rigtigt. Hvilke værdier vil du helst kunne se tilbage på og vide, at du ikke gik på kompromis med? Vælg dem.
  - *Eftersyns-udgave (kommer fra 3E.2):* *(Hendes egne værdier vises som kort.)* Samme øvelse: forestil dig en svær beslutning i din praksis. Hvilke af dine værdier vil du helst kunne se tilbage på og vide, at du holdt fast i? Vælg 3–5.
- **Eventuel interaktion:** Brugeren vælger 3–5 kort. Knappen er grå, indtil der er valgt mindst tre, og der kan ikke vælges flere end fem.
- **Eventuel respons eller feedback:** Hvis hun prøver at vælge et sjette: *Det er svært at vælge fra. De andre ord forsvinder ikke – de er stadig en del af dig. Vi vælger bare dem, du vil lade dine beslutninger hvile på.*
- **Hvad der leder videre:** Knappen "Det er dem".
- **Gemmes/får betydning senere:** `vaerdier[].navn`. De fravalgte ord gemmes i `vaerdiKort[]`, så de kan ses igen.

#### Boble 3.4a-e — Fyld dine værdier ud *(én boble pr. valgt værdi)*

- **Hvad brugeren møder på denne skærm:** *(Værdiens navn står som overskrift.)*
  - *Kun i den første værdi-boble:* Tag dig god tid her. Det er ikke en prøve, og ingen venter på svaret. Læs spørgsmålene, kig på eksemplet, og mærk efter, hvad værdien faktisk betyder for dig – ikke hvad der lyder rigtigt. Det er helt i orden at gå en tur, sove på det og komme tilbage. Dine svar bliver gemt undervejs.
  - *I de næste værdi-bobler, én linje øverst:* Tag den tid, du har brug for.
  - *I alle værdi-bobler:* Tre spørgsmål til **[værdi]**. Korte svar er nok.
  - **Eksempel (i alle værdi-bobler, en lille boks, der kan foldes ud: "Se et eksempel"):** eksemplet til netop den værdi (se "Eksempler til værdierne" nedenfor). Har hun skrevet sit eget ord, vises Lises eksempel ("ro") med linjen: *"Sådan kunne en anden behandler fylde sin værdi ud."*
- **Eventuel interaktion:** Tre felter med en grå startsætning i hvert:
  1. "Hvad betyder det for dig og din praksis?" – *"For mig betyder [værdi] …"*
  2. "Hvordan kan det ses i det, du gør – hvad oplever klienten?" – *"Klienten mærker det ved, at …"* *(Nystartet: "Hvordan skal det kunne ses – hvad skal klienten kunne mærke?" – "Klienten skal kunne mærke det ved, at …")*
  3. "Hvad betyder det for dine valg – hvad vælger du til og fra?" – *"Derfor vælger jeg … og siger nej til …"* *(Nystartet: "Derfor vil jeg vælge … og sige nej til …")*

  Plus et lille link: "Jeg springer denne over for nu" (værdien gemmes som **hypotese** uden udfyldning).
  *"Videre" er grå, indtil hun har skrevet i mindst ét af de tre felter (Heidi 2026-11-30). Hun skal ikke udfylde alle tre. Vil hun videre uden at skrive noget, er "Jeg springer denne over for nu" vejen.*
- **Idé-bank-hint (kun i den sidste værdi-boble):** "Var der et ord, der dukkede op undervejs? Læg det i idé-banken – det kan blive til en overskrift eller en del af et navn."
- **Hvad der leder videre:** "Videre" til næste værdi, eller 3.5 efter den sidste.
- **Gemmes/får betydning senere:** `vaerdier[]` ({ navn, betydning, handling, valg, markering }). Skrives ind i brandguidens del 01 · Identitet.

#### Eksempler til værdierne (bruges i 3.4)

Ét eksempel pr. værdi-ord i 3.2, fra fiktive behandlere (Lise, Ahmed, Birthe og Camilla er de samme som i 2.5). Ligger i datafilen, så de kan rettes. Ingen af dem lover en virkning på helbred eller sygdom; gennemgås igen, når DUF's juridiske guideline er klar.

| Værdi | Eksempel |
|---|---|
| **Nærvær** | *Mette, massør:* "Nærvær betyder, at jeg er helt til stede med den, der ligger på briksen. Klienten mærker det ved, at jeg ikke kigger på uret eller telefonen. Derfor har jeg altid lidt luft mellem to aftaler og siger nej til at have telefonen med ind i rummet." |
| **Tryghed** | *Hanne, zoneterapeut:* "Tryghed betyder, at ingen skal være i tvivl om, hvad der skal ske. Klienten mærker det ved, at jeg fortæller, hvad jeg gør, før jeg gør det. Derfor sender jeg en kort beskrivelse før første besøg og siger nej til overraskelser undervejs." |
| **Ro** | *Lise, zoneterapeut:* "Ro betyder, at ingen skal skynde sig hos mig. Klienten mærker det ved, at der altid er tid til at lande, før vi går i gang. Derfor booker jeg aldrig behandlinger tæt efter hinanden, og jeg siger nej til at have travle drop-in-dage." |
| **Ærlighed** | *Jonas, kropsterapeut:* "Ærlighed betyder, at jeg siger tingene, som de er. Klienten mærker det ved, at jeg også siger det, hvis jeg tror, en anden kan hjælpe bedre. Derfor henviser jeg gerne videre og siger nej til at love mere, end jeg kan holde." |
| **Faglighed** | *Birthe, kranio-sakral terapeut:* "Faglighed betyder, at jeg hele tiden lærer mere om mit fag. Klienten mærker det ved, at jeg kan forklare, hvad jeg gør og hvorfor. Derfor bruger jeg tid på kurser hvert år og siger nej til at tilbyde metoder, jeg ikke kender godt nok." |
| **Grundighed** | *Kasper, massør:* "Grundighed betyder, at jeg tager mig tid til at forstå, hvad klienten kommer med. Klienten mærker det ved en grundig snak før første behandling. Derfor varer første besøg længere og siger jeg nej til at springe snakken over." |
| **Enkelhed** | *Ahmed, massør:* "Enkelhed betyder, at det skal være let at komme hos mig. Klienten mærker det ved klare priser og en booking, der tager to minutter. Derfor har jeg få ydelser og siger nej til komplicerede pakker." |
| **Respekt** | *Susanne, refleksolog:* "Respekt betyder, at det altid er klienten, der bestemmer over sin egen krop. Klienten mærker det ved, at jeg spørger, før jeg ændrer noget. Derfor taler vi om grænser fra start, og jeg siger nej til at presse på." |
| **Ligeværd** | *Anna, healer:* "Ligeværd betyder, at jeg ikke er eksperten på klientens liv – det er hun. Klienten mærker det ved, at vi taler i øjenhøjde. Derfor spørger jeg mere, end jeg forklarer, og siger nej til at give gode råd, ingen har bedt om." |
| **Omsorg** | *Gitte, zoneterapeut:* "Omsorg betyder, at klienten skal føle sig taget godt imod. Klienten mærker det ved et varmt tæppe, en kop te og tid til at sige farvel. Derfor slutter jeg aldrig en behandling i hast og siger nej til at have ventetid i døren." |
| **Nysgerrighed** | *Peter, akupunktør:* "Nysgerrighed betyder, at jeg aldrig tror, jeg har set det hele. Klienten mærker det ved, at jeg spørger ind og lytter. Derfor skriver jeg noter efter hver gang og siger nej til at behandle alle efter samme skabelon." |
| **Mod** | *Rikke, kropsterapeut:* "Mod betyder, at jeg tør gøre tingene på min egen måde. Klienten mærker det ved, at jeg står ved min tilgang, også når den er anderledes. Derfor fortæller jeg åbent om min metode og siger nej til at gøre som alle andre bare for at passe ind." |
| **Frihed** | *Camilla, akupunktør:* "Frihed betyder, at jeg selv tilrettelægger min arbejdsdag. Klienten mærker det ved, at jeg har overskud, når hun kommer. Derfor har jeg faste dage uden klienter og siger nej til aftaler, der presser min kalender." |
| **Fordybelse** | *Marianne, kranio-sakral terapeut:* "Fordybelse betyder, at jeg går helt ind i mit håndværk. Klienten mærker det ved, at jeg er fuldt koncentreret om hende. Derfor tager jeg få klienter om dagen og siger nej til at fylde kalenderen helt op." |
| **Humor** | *Lars, massør:* "Humor betyder, at det må være let at komme hos mig. Klienten mærker det ved, at vi tit griner lidt, inden vi går i gang. Derfor er tonen afslappet, også på min hjemmeside, og jeg siger nej til at gøre det mere højtideligt, end det er." |
| **Glæde** | *Sofie, zoneterapeut:* "Glæde betyder, at jeg holder af mit arbejde, og at det må kunne mærkes. Klienten mærker det ved, at jeg glæder mig til at se hende. Derfor passer jeg på min energi og siger nej til flere behandlinger, end jeg kan give med glæde." |
| **Åbenhed** | *Mads, healer:* "Åbenhed betyder, at klienten altid ved, hvad hun får. Klienten mærker det ved, at jeg fortæller, hvad jeg gør, og hvad jeg ikke gør. Derfor står mine priser og min tilgang tydeligt på hjemmesiden, og jeg siger nej til skjulte tillæg." |
| **Tillid** | *Helle, refleksolog:* "Tillid betyder, at klienten kan regne med mig. Klienten mærker det ved, at jeg holder, hvad jeg siger, og at det, hun fortæller, bliver mellem os. Derfor møder jeg altid til tiden og siger nej til at aflyse i sidste øjeblik." |
| **Ansvar** | *Thomas, kropsterapeut:* "Ansvar betyder, at jeg kender mine grænser. Klienten mærker det ved, at jeg spørger ind til hendes situation og henviser til en læge, når det er det rigtige. Derfor er jeg tydelig om, hvad jeg kan og ikke kan, og siger nej til at love mere." |
| **Kvalitet** | *Pia, massør:* "Kvalitet betyder, at alt skal være i orden – fra rene håndklæder til den måde, jeg arbejder på. Klienten mærker det ved, at hun ikke skal tænke over noget. Derfor bruger jeg gode materialer og siger nej til at skære hjørner for at spare tid." |
| **Tilgængelighed** | *Nadia, zoneterapeut:* "Tilgængelighed betyder, at flere skal kunne komme hos mig. Klienten mærker det ved, at der er tider om aftenen og en klinik uden trapper. Derfor har jeg aftentider to dage om ugen og siger nej til et lokale, man skal kæmpe for at komme ind i." |
| **Fællesskab** | *Ida, healer:* "Fællesskab betyder, at ingen skal stå alene med det, de går med. Klienten mærker det ved, at jeg også holder små gruppeforløb. Derfor samler jeg mine klienter et par gange om året og siger nej til kun at tænke i enkelttimer." |
| **Balance** | *Kirsten, akupunktør:* "Balance betyder, at jeg også passer på mig selv. Klienten mærker det ved, at jeg er udhvilet og til stede. Derfor holder jeg fri i weekenderne og siger nej til at svare på beskeder sent om aftenen." |
| **Naturlighed** | *Maja, zoneterapeut:* "Naturlighed betyder, at alt skal være så enkelt og ægte som muligt. Klienten mærker det ved rolige farver, naturlige materialer og en uformel tone. Derfor bruger jeg duftfri olie og siger nej til at pynte mere på rummet, end det har brug for." |

#### Boble 3.5 — Og det, din praksis ikke skal forbindes med *(valgfri, begge veje)*

- **Hvad brugeren møder på denne skærm:** Nogle gange er det lettere at sige, hvad man *ikke* vil være. Er der noget, du ikke vil have, at din praksis bliver forbundet med? Det kan være en bestemt tone, et løfte, en måde at sælge på eller noget helt fjerde. Det er helt frivilligt, men det kan blive nyttigt senere.
- **Eventuel interaktion:** 1–3 korte felter med startsætningen *"Min praksis skal ikke forbindes med …"*. Plus knappen "Spring over".
- **Hvad der leder videre:** Knappen "Videre" eller "Spring over" → 3.6.
- **Gemmes/får betydning senere:** `ikkeForbindes[]` – råmateriale til pejlemærkerne i brandguidens del 05 (fælles samling).

#### Boble 3.6 — Dine værdier *(begge veje)*

- **Hvad brugeren møder på denne skærm:** *(Hendes 3–5 værdier vises som kort, hver med sine tre svar.)* Her er de værdier, din praksis står på lige nu. Hvordan føles de?
- **Eventuel interaktion:** "Det føles rigtigt" (afklaret) / "Det er et første bud" (hypotese). *(Er hun kommet fra eftersynet med "godt nok for nu", er hypotese forvalgt.)* Hun kan trykke på et værdi-kort for at rette netop den værdi (åbner dens boble i 3.4 og vender tilbage hertil) uden at skulle igennem rækken igen.
- **Eventuel respons eller feedback:**
  - *Afklaret:* Godt. Næste gang du står med en beslutning, har du noget at holde den op imod.
  - *Hypotese:* Fint. Du finder ud af, om de holder, når du bruger dem. Det kommer vi til om lidt.
  - *Nystartet (tilføjes under begge svar):* Dine værdier bliver for alvor prøvet af, når du får dine første klienter. Kig på dem igen til den tid.
  - 💬 *Guide (avatar: Sophia):* En værdi bliver virkelig stærk, når den også kan ses i de ting, du gør.
  - **Se også:** Hvem kan du bedst hjælpe? (Branding). *Dine værdier kan pege på, hvem du helst vil arbejde med.*
- **Hvad der leder videre:** Knappen "Videre" → Modul 4: 4E.1 (eftersyn), hvis "Hvordan min praksis skal opleves" er valgt i 1.5, ellers 4.1.
- **Gemmes/får betydning senere:** `vaerdiMarkering`.

## Modul 4 — Praksissens brandpersonlighed

### Vej: Eftersyn *(hun ved allerede, hvordan praksissen skal opleves)*

#### Boble 4E.1 — Skriv det her

- **Hvad brugeren møder på denne skærm:** Hvordan skal din praksis opleves? Skriv de ord, du allerede bruger – fx "rolig", "ligetil" eller "faglig".
- **Eventuel interaktion:** 1–5 korte felter ("Træk").
- **Hvad der leder videre:** Knappen "Lad os kigge på dem".
- **Gemmes/får betydning senere:** `personlighed[].traek`.

#### Boble 4E.2 — Holder de?

- **Hvad brugeren møder på denne skærm:** *(Hendes træk vises øverst.)* Tre små spørgsmål.
- **Eventuel interaktion:** Tre ja/nej-valg:
  - "Passer de til min praksis – og ikke bare til det, der lyder godt?"
  - "Ved jeg, hvad hvert træk ikke må blive til (fx at rolig ikke bliver kedelig)?"
  - "Kan jeg være sådan i min praksis uden at spille en rolle?"
- **Eventuel respons eller feedback (reel forgrening):**
  - *Tre gange ja:* Så ved du, hvordan din praksis skal opleves. Vil du også skrive "sådan / ikke sådan" ind for hvert træk, så det står i din brandguide? To knapper: "Ja, lad mig skrive det ind" → 4.4 (trækkene er udfyldt på forhånd) / "Gem bare trækkene" → 4.6. *(Vælger hun det sidste, viser 4.6 og brandguiden kun trækkene, med en rolig linje om, at "sådan / ikke sådan" kan skrives ind senere.)*
  - *Nej til det første:* Så kan det være en hjælp at se, hvilke andre måder en praksis kan opleves på. → 4.2 (hendes egne træk er valgt på forhånd, og hun kan fravælge dem, der ikke længere passer)
  - *Ja til det første, men nej til det andet og/eller tredje:* Trækkene passer, de skal bare fyldes lidt ud. → 4.4 (hendes træk er udfyldt på forhånd)
  - Under alle nej-svar: knappen "Det er godt nok for nu" → gemmes som **hypotese** → 4.6
- **Gemmes/får betydning senere:** `personlighedEftersyn`, `personlighedMarkering`.

### Vej: Hele vejen

#### Boble 4.1 — Din praksis er ikke dit privatliv

- **Hvad brugeren møder på denne skærm:** Nu skal det handle om, hvordan din praksis skal opleves. Hvordan klienten har det, når hun læser din hjemmeside, skriver til dig eller sidder i dit rum. Det kalder man praksissens *brandpersonlighed*.

  Det lyder måske, som om du skal finde på en personlighed eller spille en rolle. Det skal du ikke. Din praksis behøver heller ikke være en kopi af dig. En stille behandler kan sagtens have en praksis, der opleves varm, rolig og jordnær. En meget udadvendt behandler kan have en praksis, der opleves grundig og tryg. Det handler om at blive bevidst om, hvordan du vil have, at din praksis opleves – og så vise det på en måde, der føles naturlig for dig.
- **Hvad der leder videre:** Knappen "Vis mig eksempler".

#### Boble 4.2 — Fem måder en praksis kan opleves på

- **Hvad brugeren møder på denne skærm:** Der er mere end én rigtig måde at være behandler på. Her er fem måder, en praksis kan opleves på. Du skal ikke vælge én af dem. Kig dem igennem, og tryk på de træk, der passer til *din* praksis – også selvom de kommer fra forskellige steder.
- **Eventuel interaktion:** Fem kort, hvert med en kort beskrivelse og 4–5 træk, der kan vælges:
  - **Varm og ægte** – den praksis, hvor man føler sig velkommen fra første besked. Ærlig, imødekommende og uden facade. *Træk:* varm · ærlig · jordnær · imødekommende · hjemlig
  - **Faglig og tryg** – den praksis, hvor man har tillid til, at behandleren ved, hvad hun gør. Grundig og rolig. *Træk:* faglig · grundig · pålidelig · rolig · klar
  - **Levende og modig** – den praksis, der tør gå nye veje og smitter med sin energi. *Træk:* nysgerrig · inspirerende · modig · frisk · legende
  - **Smuk og forfinet** – den praksis, hvor alt er tænkt igennem, og hvor man føler sig forkælet. *Træk:* æstetisk · blid · elegant · omhyggelig · stilfuld
  - **Ligetil og robust** – den praksis uden dikkedarer, hvor man ved, hvad man får. *Træk:* ligetil · praktisk · direkte · naturnær · stærk

  Plus et felt: "Mit eget ord".
- **Hvis brugeren har været i "Sådan lyder din praksis" først** (der findes `toneOrd[]`; tilføjet 2026-12-01): over de fem kort står *"Du har fundet ud af, hvordan din praksis lyder. Nu ser vi på, hvordan den opleves som helhed."* Hendes ord vises som en lille linje: *"Sådan lyder din praksis: [ord] · [ord] · [ord]"*. Træk på kortene med samme ord som et af hendes ord er markeret som forslag (hun vælger stadig selv).
- **Eventuel respons eller feedback:** En lille, grå linje under kortene: *Vælg det, der passer til din praksis – ikke det, der lyder mest attraktivt.*
- **Eventuel respons eller feedback (færre end tre træk):** Du har valgt [antal]. Vi anbefaler tre, men to ærlige træk er bedre end tre, hvor det sidste er valgt for at nå antallet. Vil du kigge lidt mere, eller fortsætte med dem, du har? To knapper: "Jeg kigger lidt mere" (bliver i 4.2) / "Jeg fortsætter med dem, jeg har" → 4.4. *(Gemmes som `faerreEndAnbefalet`.)*
- **Hvad der leder videre:** Knappen "Videre". 3–4 træk → 4.4 (4.3 springes over). Flere end fire → 4.3. Færre end tre → svaret ovenfor.
- **Gemmes/får betydning senere:** `personlighedTraek[]`.
- *Note til udvikling: de fem kort bygger på Jennifer Aakers fem dimensioner (oprigtighed, kompetence, spænding, sofistikation, robusthed). Teorien nævnes ikke for brugeren, jf. beslutningen 2026-11-16.*

#### Boble 4.3 — Tre eller fire træk

- **Hvad brugeren møder på denne skærm:** *(Hendes valgte træk vises.)* Lad os gøre det skarpere. Vælg de tre eller fire træk, som du allerhelst vil have, at en klient ville bruge om din praksis, hvis en veninde spurgte, hvordan det var.
- **Eventuel interaktion:** Brugeren vælger 3–4 træk.
- **Hvad der leder videre:** Knappen "Det er dem".
- **Gemmes/får betydning senere:** `personlighed[].traek`.

#### Boble 4.4a-d — Sådan og ikke sådan *(én boble pr. træk)*

- **Hvad brugeren møder på denne skærm:** *(Trækket står som overskrift.)* Ethvert træk kan skride lidt, hvis man ikke passer på. Rolig kan blive kedelig. Ligetil kan blive kort for hovedet. Derfor beskriver du både, hvordan det skal være – og hvordan det ikke skal være.
  - **Eksempel (i alle træk-bobler, en lille boks, der kan foldes ud: "Se et eksempel"):** eksemplet til netop det træk (se "Eksempler til trækkene" nedenfor), i formen: *[Navn, fag], har valgt **[træk]**. Sådan: "…" Ikke sådan: "…"* Har hun skrevet sit eget træk ("Mit eget ord"), vises Ahmeds eksempel (**ligetil**) med linjen: *"Sådan kunne en anden behandler beskrive sit træk."* *(Rettet 2026-12-02 efter test: før stod Ahmeds eksempel kun i den første boble.)*
- **Hvis brugeren har været i "Sådan lyder din praksis" først** (tilføjet 2026-12-01): findes der et ord i `toneOrd[]`, der er det samme som trækket, vises dets "sådan / ikke sådan" om sprog i lille, grå skrift under felterne: *"Sådan lyder det: … / Sådan lyder det ikke: …"*.
- **Eventuel interaktion:** To felter: "Sådan" og "Ikke sådan". Plus et lille link: "Jeg springer dette over for nu" (trækket gemmes uden "sådan / ikke sådan"). *"Videre" er grå, indtil hun har skrevet i mindst ét af felterne – samme regel som i 3.4 (Heidi 2026-11-30).*
- **Hvad der leder videre:** "Videre" til næste træk, eller 4.5 efter det sidste.
- **Gemmes/får betydning senere:** `personlighed[]` ({ traek, saadan, ikkeSaadan }).

#### Eksempler til trækkene (bruges i 4.4)

*Tilføjet 2026-12-02 efter test.* Ét eksempel pr. træk i 4.2, fra fiktive behandlere. Ligger i datafilen (`TRAEK_EKSEMPLER` i `js/data/hvemErDu.js`), så de kan rettes ét sted. Gennemgås igen, når DUF's juridiske guideline er klar.

| Træk | Behandler | Sådan | Ikke sådan |
|---|---|---|---|
| **varm** | Gitte, zoneterapeut | Et varmt tæppe, en kop te og tid til at sige ordentligt goddag og farvel. | Så personlig, at klienten føler, hun skal passe på mig. |
| **ærlig** | Jonas, kropsterapeut | Jeg siger tingene, som de er – også når en anden kan hjælpe bedre. | Så direkte, at det føles som en dom. |
| **jordnær** | Maja, zoneterapeut | Ingen mystik – jeg forklarer, hvad jeg gør, så alle kan forstå det. | Så hverdagsagtig, at det ikke føles som noget særligt at komme. |
| **imødekommende** | Nadia, zoneterapeut | Det er let at spørge om noget, og jeg svarer venligt og hurtigt. | Så ivrig efter at sige ja, at jeg glemmer mine egne rammer. |
| **hjemlig** | Sofie, zoneterapeut | Rummet føles som at komme ind i en stue, ikke en klinik. | Rodet eller privat – det er stadig mit arbejdsrum. |
| **faglig** | Birthe, kranio-sakral terapeut | Jeg kan forklare, hvad jeg gør og hvorfor, og jeg holder mig opdateret. | Så fyldt med fagord, at klienten føler sig dum. |
| **grundig** | Kasper, massør | Første besøg starter altid med en god snak, og intet bliver sprunget over. | Så langsom, at klienten aldrig ved, hvornår vi er færdige. |
| **pålidelig** | Helle, refleksolog | Jeg møder til tiden, holder, hvad jeg lover, og svarer, når jeg siger, jeg gør. | Så stiv, at der ingen plads er til en ændring. |
| **rolig** | Lise, zoneterapeut | Ingen skal skynde sig – der er altid tid til at lande. | Så langsom, at tider og priser er svære at finde. |
| **klar** | Pia, massør | Klare priser, tydelige tider og en booking, der er let at finde ud af. | Så kort, at det føles koldt. |
| **nysgerrig** | Peter, akupunktør | Jeg spørger ind og lytter, før jeg begynder. | Så mange spørgsmål, at det føles som et forhør. |
| **inspirerende** | Rikke, kropsterapeut | Klienten går derfra med en tanke eller en lille idé til hverdagen. | Belærende, med for mange gode råd på én gang. |
| **modig** | Mads, healer | Jeg står ved min måde at arbejde på, også når den er anderledes. | Så skarp, at jeg taler andre metoder ned. |
| **frisk** | Ida, healer | Nye idéer, årstidernes skift og små overraskelser i praksissen. | Så meget nyt hele tiden, at klienten ikke ved, hvad hun får. |
| **legende** | Lars, massør | Plads til humor og et grin, inden vi går i gang. | Så fjollet, at klienten tvivler på, om jeg tager hende alvorligt. |
| **æstetisk** | Marianne, kranio-sakral terapeut | Rummet, hjemmesiden og detaljerne er tænkt igennem og smukke at se på. | Så pænt, at klienten ikke tør røre ved noget. |
| **blid** | Susanne, refleksolog | Bløde bevægelser, en rolig stemme og respekt for grænser. | Så forsigtig, at jeg ikke tør sige noget tydeligt. |
| **elegant** | Camilla, akupunktør | Enkelt, stilrent og uden overflødige detaljer. | Så eksklusivt, at nogen føler, de ikke hører til. |
| **omhyggelig** | Hanne, zoneterapeut | Rene håndklæder, den rigtige temperatur og alt klar, når klienten kommer. | Så pertentlig, at det føles stift. |
| **stilfuld** | Anna, healer | Farver, lys og musik passer sammen og giver en helhed. | Mere stil end indhold. |
| **ligetil** | Ahmed, massør | Klare priser, korte beskeder og ingen fremmedord. | Kort for hovedet eller ligeglad. |
| **praktisk** | Thomas, kropsterapeut | Parkering ved døren, betaling med MobilePay og tider, der passer ind i en travl uge. | Så effektivt, at det føles som samlebånd. |
| **direkte** | Kirsten, akupunktør | Jeg siger, hvad jeg tænker, og spørger direkte, hvad klienten har brug for. | Så kontant, at det føles afvisende. |
| **naturnær** | Mette, massør | Planter, dagslys og naturlige materialer – og nogle gange en behandling udendørs. | Så rustikt, at det ikke føles rart at være der. |
| **stærk** | Morten, massør | Fast greb, tydelig struktur og en behandler, man kan læne sig op ad. | Så hård, at der ikke er plads til det bløde. |

#### Boble 4.5 — Kan du være det?

- **Hvad brugeren møder på denne skærm:** *(Hendes træk vises med "sådan / ikke sådan".)* Et sidste tjek. Læs dine træk igennem. Kan du være sådan i din praksis uden at skulle spille en rolle?
- **Eventuel interaktion:** "Ja, det kan jeg" / "Et af trækkene føles som en rolle".
- **Eventuel respons eller feedback (reel forgrening):**
  - *Ja:* → 4.6
  - *Et føles som en rolle:* Det er godt, du mærker det. Hvilket af dem? *(Hun vælger trækket.)* Du kan fjerne det, eller du kan beskrive det på en måde, der passer bedre til dig. To knapper: "Fjern det" (er der færre end tre tilbage, får hun samme valg som i 4.2: kig efter flere eller fortsæt med dem, hun har) / "Beskriv det igen" → trækkets boble i 4.4 → tilbage til 4.5.
- **Gemmes/får betydning senere:** Opdaterer `personlighed[]`.

#### Boble 4.6 — Sådan skal din praksis opleves *(begge veje)*

- **Hvad brugeren møder på denne skærm:** *(Hendes 3–4 træk vises med "sådan / ikke sådan".)* Det her er din praksis' brandpersonlighed. Den er ikke noget, du skal spille. Den er en bevidsthed om, hvordan din praksis skal opleves, som du kan holde dine tekster, billeder og valg op imod. Også dine farver og billeder kan bygge videre på den.
- **Eventuel interaktion:** "Det føles rigtigt" (afklaret) / "Det er et første bud" (hypotese).
- **Eventuel respons eller feedback:**
  - *Nystartet:* Det her er den praksis, du er ved at bygge. Når klienterne kommer, kan du mærke efter, om den opleves sådan – og justere, hvis den ikke gør.
  - 💬 *Guide (avatar: Heidi):* Du skal ikke være en anden. Din praksis skal bare kunne mærkes.
  - **Se også:** Sådan lyder din praksis (Branding). *Hvordan din brandpersonlighed bliver til ord, der lyder som din praksis.* *(Navnet rettet fra "Tone of voice" 2026-12-01.)*
- **Idé-bank-hint:** "Er der et af dine træk, du gerne vil kunne se i et navn eller et slogan? Læg det i idé-banken."
- **Hvad der leder videre:** Knappen "Videre" → Modul 5 (Selektiv med kritik).
- **Gemmes/får betydning senere:** `personlighedMarkering`. Skrives ind i brandguidens del 01 · Identitet; kan vises som forslag i Farver og Billeder.

## Modul 5 — Selektiv med kritik *(alle)*

Ingen eftersyns-vej her: modulet er for alle. Forgreningen sker i 5.2, hvor brugerens forhold til kritik afgør, hvilken boble hun møder (5.3a-d).

### Boble 5.1 — Arenaen

- **Hvad brugeren møder på denne skærm:** Når du står frem med din praksis, kommer der reaktioner. Nogle er gode. Nogle er brugbare. Og nogle rammer et sted, hvor det gør ondt.

  Forskeren Brené Brown bruger et billede, hun har lånt fra en gammel tale af Theodore Roosevelt: arenaen. Den, der står inde i arenaen, er den, der prøver – med sved på panden og risikoen for at fejle. Meget af den kritik, der rammer hårdest, kommer fra tilskuerpladserne. Fra folk, der ikke selv står derinde.

  Pointen er ikke, at du skal lukke ørerne. Det handler om at vide, hvem du lytter til – og hvad du vil bruge det, du hører, til.
- **Hvad der leder videre:** Knappen "Hvordan har jeg det med kritik?".

### Boble 5.2 — Hvordan har du det med kritik?

- **Hvad brugeren møder på denne skærm:** Vi har alle vores måde at reagere på. Hvad ligner dig mest lige nu?
- **Eventuel interaktion:** Brugeren vælger ét:
  - "Det rammer mig hårdt, også når det er småt" → 5.3a
  - "Jeg lytter til alt og prøver at gøre alle tilfredse" → 5.3b
  - "Jeg ryster det meste af mig – også det, jeg måske burde lytte til" → 5.3c
  - "Jeg trækker mig lidt tilbage, når usikkerheden tager over" → 5.3e
  - "Jeg har ikke fået ret meget endnu" → 5.3d *(vises øverst for nystartede)*
- **Gemmes/får betydning senere:** `kritikForhold` (rammer / alleTilfredse / afviser / trækkerSigTilbage / ikkeMeget).

### Boble 5.3a-e — Én boble pr. svar *(reel forgrening)*

**5.3a — Det rammer hårdt**
- **Hvad brugeren møder:** Det er helt forståeligt. Når man har bygget noget med hjertet, kan kritik føles personlig. Men kritik af din praksis er ikke kritik af dig.

  Forestil dig, at du solgte kaffe fra en lille vogn. Hvis nogen gik forbi uden at købe, fordi de ikke drikker kaffe, ville du næppe tage det personligt. De er bare ikke din kunde – og det siger intet om, hvem du er. Og hvis nogen syntes, kaffen var for stærk, ville du overveje, om de havde en pointe, uden at føle, at det handlede om dig som menneske.

  Sådan er det også med din praksis. Når nogen ikke kan lide din hjemmeside, din pris eller din måde at arbejde på, kan de sagtens have en pointe, som er værd at lytte til. Men det er ikke en dom over dig som menneske. Og når nogen slet ikke er interesseret i det, du tilbyder, er de bare ikke din klient. Det skel er en af grundene til, at vi har skilt din praksis og dit privatliv ad.

**5.3b — Alle skal være tilfredse**
- **Hvad brugeren møder:** Det er en smuk egenskab at ville gøre det godt for alle. Men en praksis, der prøver at passe til alle, ender tit med ikke at passe rigtigt til nogen. Dine værdier og din brandpersonlighed er netop dét, der hjælper dig med at vælge. Det er okay, at ikke alle synes, din praksis er noget for dem.

**5.3c — Rystes af**
- **Hvad brugeren møder:** Det er en god evne ikke at lade sig vælte. Men pas på den modsatte fælde: at intet trænger ind. Især klienternes oplevelse er altid værd at lytte til – også selvom de ikke selv er behandlere. De ved ikke nødvendigvis noget om din metode, men de ved præcis, hvordan det var at komme hos dig.

**5.3d — Ikke meget endnu**
- **Hvad brugeren møder:** Så er det her en god forberedelse. Kritik og feedback kommer, når du står frem – og så er det rart allerede at vide, hvem du vil lytte til. Måske har du allerede fået lidt: fra medstuderende, undervisere, øveklienter, familie eller venner. Det kan du sagtens bruge her.

**5.3e — Trækker sig tilbage**
- **Hvad brugeren møder:** Det kender mange. Når usikkerheden tager over, gør man som skildpadden: trækker hovedet ind under skjoldet og venter på, at det går over. Det er en helt naturlig måde at passe på sig selv. Skjoldet beskytter – men under det kommer man ikke ret langt, og dem, der kunne have glæde af din praksis, får svært ved at finde dig.

  Du behøver ikke smide skjoldet. Men når du ved, hvis mening der tæller, behøver du heller ikke gemme dig for alle de andres. Det er det, vi skal se på nu.

- **Hvad der leder videre (alle fem):** Knappen "Hvem skal jeg lytte til?" → 5.4.

### Boble 5.4 — Hvem skal du lytte til?

- **Hvad brugeren møder på denne skærm:** Feedback kommer fra mange sider, og ikke det hele vejer lige meget. Prøv at dele det op i tre slags. Skriv, hvem eller hvad der hører til hver – roller er nok, du behøver ikke skrive navne.
- **Eventuel interaktion:** Tre felter med en grå hjælpelinje i hvert:
  1. **Kritik, der kan hjælpe mig med at udvikle min praksis** – *fx en kollega i samme fag, en mentor, en underviser*
  2. **Feedback om klienternes oplevelse** – *fx det, klienter siger efter en behandling, en anmeldelse, en besked* *(nystartet: "fx øveklienter eller dem, du har behandlet, mens du lærte faget")*
  3. **Meninger, jeg ikke behøver lade styre mine valg** – *fx en, der aldrig har prøvet en behandling, en anonym kommentar, en, der ikke kender din praksis*
- **Eventuel respons eller feedback:** En lille linje under felt 3: *Det handler om, hvem der skal have indflydelse på dine valg – ikke om, hvorvidt andre må mene noget. Og ubehagelig feedback hører ikke automatisk til her.*
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** `lytTil` ({ udvikle, klientOplevelse, ikkeBetydning }) – går ind i arena-notatet.

### Boble 5.5 — At lytte er ikke det samme som at ændre

- **Hvad brugeren møder på denne skærm:** At lytte, at forstå, at overveje og at beslutte er fire forskellige ting. Selv god feedback betyder ikke automatisk, at du skal ændre noget. Hvis en klient fx savner en type behandling, du ikke tilbyder, kan du sagtens lytte og forstå – og stadig vælge at blive ved det, du gør. Spørgsmålet er: *Hvad kan jeg lære af det her – uden nødvendigvis at skulle ændre noget?*

  Prøv det på noget, du selv har hørt. *(Nystartet: "Prøv det på noget, du har hørt – eller noget, du er bange for at høre.")*
- **Eventuel interaktion (valgfri):** *(Hendes hvorfor og værdier vises i en lille boks i siden.)*
  - "Hvad blev der sagt?" (fritekst)
  - "Hvad slags feedback var det?" (vælg: "Kritik, der kan hjælpe mig med at udvikle min praksis" / "Feedback om klientens oplevelse" / "En mening, jeg ikke behøver lade styre mine valg") *(Rettet 2026-12-02 efter test: overskriften var "Hvem kom det fra?", som ikke passede til svarene. Svarene bruger nu de samme ord som de tre kategorier i 5.4.)*
  - "Hvad kan jeg lære af det?" (fritekst)
  - "Hvad gør jeg?" (vælg: "Jeg ændrer noget" / "Jeg tager det med mig, men ændrer ikke noget lige nu" / "Det har ikke betydning for mine valg")

  Plus knappen "Spring over" → 5.6, med linjen: *Øvelsen er kun til dig, hvis du har lyst. Du mangler ikke noget, hvis du springer den over.*
- **Eventuel respons eller feedback:** Ved "Jeg tager det med mig": *Det er et helt gyldigt valg. Du har lyttet. Det er nok.* Hvis kritikken stadig gør ondt (lille link: "Det gør stadig ondt"): *Det er helt forståeligt, og det betyder ikke, at du gør det forkert. Det bliver lettere, jo flere gange du øver dig på at spørge, hvem det kommer fra, og hvad du kan bruge det til.*
- **Hvad der leder videre:** Knappen "Videre" → 5.6.
- **Gemmes/får betydning senere:** `feedbackOevelse` (kun lokalt; går ikke ind i brandguiden).

### Boble 5.6 — Dit arena-notat

- **Hvad brugeren møder på denne skærm:** Her er dit arena-notat. Det er dit eget – ikke en del af det, praksissen viser udadtil. Ret i det, så det lyder som dig. Skriv det gerne på en post-it, og sæt den ved computeren, så du har den ved hånden, når du læser mails, kommentarer og anden feedback.
- **Eventuel interaktion:** Et redigerbart notat, udfyldt på forhånd:
  - **Jeg lytter til:** *(felt 1 og 2 fra 5.4)*
  - **Jeg behøver ikke lade mig styre af:** *(felt 3 fra 5.4)*
  - **Når der kommer feedback, spørger jeg mig selv:** Hvem kommer det fra? Hvad kan jeg lære af det? Passer det med det, min praksis står for?

  Plus knappen "Vis som post-it" (en lille, printvenlig udgave, der også kan gemmes som billede på mobilen).
- **Eventuel respons eller feedback:**
  - 💬 *Guide (avatar: Heidi):* Du behøver ikke lukke døren. Du skal bare vide, hvem der har en nøgle.
- **Hvad der leder videre:** Knappen "Videre" → Modul 6 (6.2).
- **Gemmes/får betydning senere:** `arenaNotat`. I Modul 7 vælger hun, om det også skal gemmes som tillæg i brandguiden. Arena-tanken bruges igen i Brandings fælles samling.

## Modul 6 — Prøv det af *(alle)*

En afprøvning, ikke en ny opgave: brugeren skal ikke producere noget, kun holde én beslutning op mod det, hun allerede har skrevet.


### Boble 6.2 — Prøv det på én beslutning

- **Hvad brugeren møder på denne skærm:** Du har skrevet en hel del ned nu. Lad os se, om det kan bruges. Det er ikke en ny opgave – vælg bare én lille, aktuel beslutning, du står med, så holder vi den op mod det, du har skrevet. Det kan også være noget, du har hørt og overvejer at lytte til.
- **Eventuel interaktion:** Brugeren vælger ét og beskriver det kort (1–2 sætninger):
  - *Har klienter:* "En forespørgsel om et samarbejde" / "Et opslag, jeg overvejer at lave" / "En idé til en ny ydelse" / "En kommentar eller kritik, jeg har fået" / "Noget andet"
  - *Nystartet:* "Et navn, jeg overvejer til min praksis" / "En tekst eller et opslag om min nye praksis" / "En idé til min første ydelse" / "Et tilbud om et lokale eller et samarbejde" / "Noget andet"
- **Eventuel respons eller feedback:** Vælger hun "En kommentar eller kritik", står hendes arena-notat med i næste boble.
  - **Se også (kun ved en idé til en ydelse):** Produktudvikling. *Hvordan du afprøver en idé til en ydelse, før du satser på den.*
- **Hvad der leder videre:** Knappen "Hold den op".
- **Gemmes/får betydning senere:** `beslutning` ({ type, tekst }).

### Boble 6.3 — Hold den op

- **Hvad brugeren møder på denne skærm:** *(Beslutningen står øverst. Hendes hvorfor, hver værdi og hvert træk vises som små, kompakte kort på én skærm, så det går hurtigt.)* Passer beslutningen med det, der står? Mærk efter – du behøver ikke kunne begrunde det.
- **Eventuel interaktion:** Ved hvert kort tre små knapper: "Passer" / "Passer ikke" / "Ved ikke".
- **Hvad der leder videre:** Knappen "Hvad viser det?", når alle kort har et svar.
- **Gemmes/får betydning senere:** `afproevning` ({ why, vaerdier[], traek[] }: passer / passerIkke / vedIkke).

### Boble 6.4 — Hvad viste det? *(reel forgrening)*

**6.4a — Det meste passer**
- **Hvad brugeren møder:** Så peger dine ord og din beslutning i samme retning. Det er et godt tegn på, at beslutningen er tro mod din praksis – og på, at det, du har skrevet, faktisk kan bruges.

**6.4b — Noget passer ikke**
- **Hvad brugeren møder:** *(De kort, hun markerede "passer ikke", vises.)* Det her passede ikke med din beslutning. Det er værdifuldt at opdage. Det kan betyde, at beslutningen ikke passer til din praksis – eller at der mangler noget i det, du har skrevet. Eller det kan være en lille ting, der ikke vejer så meget. Hvad tror du?
  - *Kun ét kort "passer ikke", resten "passer":* teksten indledes i stedet med: *Det meste passer. Der er bare én ting, der skurrer.*
- **Eventuel interaktion:** "Beslutningen passer ikke til min praksis – godt at vide" → 6.5 / "Der mangler noget i det, jeg har skrevet" → den del, kortet hører til (2.5, 3.6 eller 4.6), åbner, og hun vender tilbage til 6.5 bagefter / "Det er en lille ting – jeg lader det være" → 6.5.

**6.4c — Mest "ved ikke"**
- **Hvad brugeren møder:** Så kan det være, at ordene stadig er lidt brede – det er helt normalt i begyndelsen. Det kan også være, at beslutningen bare ikke har så meget med din identitet at gøre. Vil du prøve med en anden?
- **Eventuel interaktion:** "Ja, en anden beslutning" → 6.2 / "Nej, det er fint" → 6.5.

- *Note til udvikling:* "Det meste" = flere "passer" end "passer ikke" og "ved ikke" tilsammen. Er der mindst ét "passer ikke", vises 6.4b, også hvis resten passer. Mest "ved ikke" → 6.4c.
- *Bygget sådan (Heidi 2026-12-01):* mindst ét "passer ikke" → 6.4b; ellers flere "ved ikke" end "passer" → 6.4c; ellers 6.4a (også ved lige mange). Hører kortene, der ikke passede, til flere dele, vælger hun i 6.4b, hvilken del hun vil rette (én knap pr. del).
- 💬 *Guide (avatar: Sophia):* Det er først, når du bruger det, at du finder ud af, om det holder.

### Boble 6.5 — Hjalp det?

- **Hvad brugeren møder på denne skærm:** Et sidste spørgsmål. Gjorde det beslutningen lettere at have noget at holde den op imod?
- **Eventuel interaktion:** "Ja" / "Lidt" / "Nej, ikke rigtig".
- **Eventuel respons eller feedback:**
  - *Ja:* Så har du et værktøj, du kan bruge igen og igen. Det tager vi med ind i din brandguide om lidt.
  - *Lidt:* Det er en god start. Jo mere du bruger det, jo skarpere bliver det.
  - *Nej, ikke rigtig:* Tak for ærligheden. Det kan være, at ordene skal have lidt mere tid, eller at du får mere ud af det, når du står med en større beslutning. Det, du har skrevet, er stadig et godt udgangspunkt.
- **Hvad der leder videre:** Knappen "Videre til din brandguide" → Modul 7.
- **Gemmes/får betydning senere:** `hjalpDet` (bruges også til "Hvad skal vi lære?"). Er en del markeret som hypotese og passede i afprøvningen, foreslår Modul 7, at hun overvejer at ændre den til afklaret (hun vælger selv).

## Modul 7 — Ind i din brandguide *(alle)*

Samler rummets resultater i brandguidens del 01 · Identitet – uden at presse dem sammen til én glat fortælling. Hvorfor, værdier og brandpersonlighed står hver for sig, med hver sin status, og brandguiden viser, hvordan de bruges til at vælge.

### Boble 7.1 — Det her har du lavet

- **Hvad brugeren møder på denne skærm:** Tag et øjeblik og kig på det, du har lavet. Det er ikke småting. *(Her vises hendes arbejde i tre dele, hver for sig: hvorfor med drivkræfterne under, værdierne med deres tre svar, og brandpersonligheden med "sådan / ikke sådan". Hver del har sin status: "Det føles rigtigt" eller "Første bud". En enkelt værdi kan have sin egen status – fx hvis hun sprang den over i udfyldningen – uden at hele værdiafsnittet bliver et første bud.)*

  Det behøver ikke hænge perfekt sammen. Du må gerne have flere drivkræfter, og dine værdier må gerne trække lidt i hver sin retning. Det er sådan, en rigtig praksis ser ud.
- **Eventuel interaktion:** Hun kan trykke på en del for at rette i den (åbner 2.5, 3.6 eller 4.6 og vender tilbage hertil).
- **Hvad der leder videre:** Knappen "Videre".

### Boble 7.2 — Hvor står du med hver del?

- **Hvad brugeren møder på denne skærm:** Inden det kommer ind i din brandguide, ser vi lige på, hvor du står med hver del. "Det føles rigtigt" betyder: jeg kan genkende det og bruge det nu. "Første bud" betyder: det er mit bedste bud lige nu, og jeg vil prøve det af. Ingen af dem er færdige for altid – du kan altid komme tilbage.
- **Eventuel interaktion:** Status for hver af de tre dele kan skiftes her.
- **Eventuel respons eller feedback:**
  - *En del er "første bud" og passede i afprøvningen (alle delens kort fik "Passer", Heidi 2026-12-01):* en lille markering ved delen – *"Holdt, da du prøvede det af. Vil du ændre det til 'Det føles rigtigt'?"* Hun vælger selv.
  - *Hun valgte færre værdier eller træk end anbefalet, eller beholdt flere end fem værdier:* en rolig linje – *"Du har valgt [antal]. Det er helt i orden – du kan altid tilføje eller vælge fra senere."*
  - *Nogle uddybninger er ikke skrevet ind:* *"Nogle af dine værdier [eller træk] har ikke en uddybning endnu. Det kan du skrive ind, når du har lyst."*
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** Opdaterer `whyMarkering`, `vaerdiMarkering`, `personlighedMarkering`.

### Boble 7.3 — Dit arena-notat

- **Hvad brugeren møder på denne skærm:** *(Hendes arena-notat vises.)* Dit arena-notat er dit eget. Du kan gemme det i din brandguide som et personligt tillæg – adskilt fra det, praksissen viser udadtil – eller beholde det kun for dig selv. Uanset hvad gør det mest gavn på en post-it ved computeren.
- **Eventuel interaktion:** "Gem det som personligt tillæg" / "Det er kun til mig". Plus knappen "Vis som post-it" igen.
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** `arenaIBrandguide` (ja / nej).

### Boble 7.4 — Din brandguide · Identitet

- **Hvad brugeren møder på denne skærm:** Her er den første del af din brandguide. *(Forhåndsvisning af del 01 · Identitet: hvorfor, værdier og brandpersonlighed, hver med status og dato. Manglende uddybninger står som "kan skrives ind senere". Evt. arena-notatet som tillæg nederst, tydeligt markeret som personligt.)*

  En brandguide er ikke noget, du læser én gang og lægger væk. Den er til at vælge med. Sådan kan du bruge den:
  - *Når du overvejer et samarbejde:* læg dit hvorfor og dine værdier ved siden af. Hvilke dele af samarbejdet understøtter dem – og hvilke trækker i en anden retning?
  - *Når du skriver et opslag:* læs det igennem med dine "sådan / ikke sådan"-træk ved siden af. Lyder det som din praksis?
  - *Når du overvejer en ny ydelse:* passer den til det, din praksis findes for, og til det, du gerne vil stå for?
  - *Når der kommer feedback:* tag dit arena-notat frem. Hvem kommer det fra, og hvad kan du lære af det?

  *(Nystartet: "Når du får tilbudt et lokale eller et samarbejde", "Når du skriver dit første opslag", "Når du skal vælge navn til din praksis: hvilke ord fra dit hvorfor og dine værdier kunne det bygge på?", "Når der kommer feedback".)*
- **Eventuel interaktion:** Knappen "Gem i min brandguide".
- **Eventuel respons eller feedback:** *Gemt. De andre dele af din brandguide fylder du ud i de andre rum om branding – i den rækkefølge, du selv vil.*
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** `brandguide.del01` ({ why, drivkraefter, vaerdier, personlighed, markeringer, dato }) og evt. arena-tillægget. Gemmes lokalt på samme måde som Visuel style guide. Samles med de andre dele i Brandings fælles samling.

### Boble 7.5 — Til din biografi og din idé-bank

- **Hvad brugeren møder på denne skærm:** Noget af det, du har skrevet, kan senere blive til en "Om mig"-side. Du vælger selv, hvad der må komme med. Din personlige historie er et tilvalg, ikke et krav.
- **Eventuel interaktion:** Fire små felter med en knap "Med i biografien" ved hver:
  - *Hvorfor jeg begyndte* – fra hendes svar på "Hvad fik dig i gang?", hvis hun svarede *(slået fra som udgangspunkt, fordi det kan være privat)*
  - *Hvad jeg står for* – fra hendes hvorfor og værdier *(slået til som udgangspunkt, med linjen: "Vi har foreslået noget af det, du har skrevet om, hvad du står for. Læs det igennem, og vælg selv, om det skal med i din biografi." Hun kan rette teksten, inden den gemmes.)*
  - *Erfaringer, der har formet min måde at arbejde på* – tomt felt, valgfrit *(nystartet: "fx det, jeg har lært, eller mit tidligere arbejdsliv")*
  - *Det, jeg gerne vil have, at klienterne ved om mig* – tomt felt, valgfrit
- **Eventuel respons eller feedback:** Under felterne: *Du har [antal] ting i din idé-bank.* (link: "Se din idé-bank", som åbner idé-bank-panelet). Har hun skrevet noget i "Det, din praksis ikke skal forbindes med": *Det, du skrev om, hvad din praksis ikke skal forbindes med, gemmer vi til dine pejlemærker senere.*
- **Hvad der leder videre:** Knappen "Videre".
- **Gemmes/får betydning senere:** `biografi.hvemErDu` ({ begyndte, staarFor, erfaringer, klienterSkalVide, medIBiografi{} }). Samles til et biografi-udkast i Brandings fælles samling.

### Boble 7.6 — Hvor går du hen nu?

- **Hvad brugeren møder på denne skærm:** Det, du har lavet her, hænger sammen med de andre rum om branding:
  - **Sådan lyder din praksis** – din brandpersonlighed er det naturlige udgangspunkt for, hvordan din praksis skal lyde. *(Navnet rettet fra "Tone of voice" 2026-12-01.)*
  - **Din værdi og plads på markedet** – dit hvorfor kan hjælpe dig med at formulere den metode og det budskab, der gør det tydeligere, hvad din praksis står for.
  - **Hvem kan du bedst hjælpe?** – dine værdier kan vise, hvem du helst vil arbejde med.

  Du vælger selv, hvor du vil hen – eller om du vil holde en pause først.
  - 💬 *Guide (avatar: Heidi):* Det her er ikke færdigt. Det er dit udgangspunkt, og det må gerne vokse med dig. *(Nystartet: "…og kig på det igen, når dine første klienter er kommet.")*
- **Hvad der leder videre:** Knappen "Tilbage til Branding" → områdets "vælg rum"-side (jf. `duf-vaekstrum-motor.md`: `saveAndFinish()` sender altid til hubben, aldrig til forsiden). Rummet markeres som gennemført.
- **Gemmes/får betydning senere:** `rumFaerdigt`. *(Bygget 2026-12-01: det endelige resultat gemmes med `personlighed[]` og `arenaNotat` øverst, så andre rum kan læse dem, og den gemte plads ryddes som i Logo. Se SÅDAN-VIRKER-DET.md.)*

---

## Spørgsmål til jer, inden I bygger videre

- **Motoren:** rummet har eftersyn/hele vejen pr. byggesten (styret af `harAllerede[]`), nystartet-varianter (styret af `erfaring`), "vis kun valgte bobler" (1.3, 2.3), reelle forgreninger (2E.2, 3E.2, 4E.2, 4.5, 5.3a-e, 6.4a-c) og hop tilbage med retur (3.6 → 3.4, 6.4b → 2.5/3.6/4.6, 7.1 → 2.5/3.6/4.6). Motoren skal altså kunne vælge næste boble ud fra gemte svar og huske, hvor hun skal vende tilbage til – samme retning som Logo. Bekræft det konkrete i koden.
- **`erfaring` på tværs af Branding:** svaret sættes i Brandings åbning (spørgsmål 7, jf. Branding Context) eller her i 1.6, og skal gemmes ét sted, så det kun skal besvares én gang. Brandings åbning findes ikke endnu – indtil da spørger rummet altid selv.
- **Varianter:** nystartet-teksterne er skrevet direkte i boblerne. Hold dem i datafilen som to udgaver af samme felt, ikke som separate bobler.
- **Værdi-ordene (3.2) og trækkene (4.2)** skal ligge i datafilen, så listerne let kan redigeres (Heidi 2026-11-27).
- **Nye svarmåder:** værdi-kort, der kan vælges til og fra (3.2), 3–5-valg med lås (3.3), "Passer / Passer ikke / Ved ikke" pr. kort (6.3) og "Med i biografien"-knapper (7.5). Sophia har sagt god for, at mekanikken findes undervejs.
- **Post-it (5.6, 7.3):** "Vis som post-it" skal kunne printes og gemmes som billede på mobilen. Simpel udgave for nu; Marcus kan designe en rigtig post-it senere.
- **Brandguiden findes ikke endnu:** del 01 · Identitet, arena-tillægget og biografiens byggesten gemmes lokalt (samme princip som Visuel style guide) og samles i Brandings fælles samling, når den bygges. Manglende uddybninger og færre værdier/træk end anbefalet skal vises roligt ("kan skrives ind senere"), aldrig som fejl eller tomme felter.
- **Idé-banken** (Heidi 2026-11-29, efter test): en lille, delt idé-bank (`js/components/ideBank.js`, lokal lagring). Når hun gemmer fra et hint (2.4, 2.6, 3.4, 4.6), får hun en kort bekræftelse: *"Lagt i din idé-bank."* Rummets ramme har et lille link, *"Din idé-bank ([antal])"*, der åbner et panel, hvor hun kan se og slette det, hun har gemt. Komponenten skal kunne bruges i alle rum og blive grundlaget for idé-bankens egen side senere.
- **Afslutning (7.6):** `saveAndFinish()` sender til Brandings "vælg rum"-side (jf. `duf-vaekstrum-motor.md`). Heidi 2026-11-29: hubben skal give et overblik over, hvilke rum hun har været igennem, og hvilke hun mangler – som ✓-markeringen på Visuelt udtryks hub. Brandings hub og exit-konstant findes ikke endnu.
- **Se også-skilte** peger på rum, der ikke er bygget endnu (Din værdi og plads på markedet, Hvem kan du bedst hjælpe?, Sådan lyder din praksis, Velkommen til Branding, Produktudvikling). De er kun informative, så det er ikke et problem.
- **Juridisk:** eksemplerne (fiktive behandlere i 2.5, 3.4 og 4.4) er skrevet uden helbredsløfter, men skal gennemgås, når DUF's interne juridiske guideline findes.
- **"Smuk og forfinet" (4.2)** testes på brugerne; alternativet er "Sanselig og omhyggelig".
- **Mobil:** mange bobler har flere felter (3.4: tre felter pr. værdi, 5.4, 5.5, 7.5). Test på smal skærm, og sørg for, at hun kan holde pause og vende tilbage uden at miste noget.
