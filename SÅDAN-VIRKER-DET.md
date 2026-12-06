# Sådan virker det

En kort oversigt over, hvor tingene ligger i DUF, og hvordan de hænger sammen. Skrevet, så du kan finde ud af, hvor du skal gå ind og rette, uden at spørge en AI. Opdatér filen, når en ændring flytter, tilføjer eller fjerner noget, den beskriver.

Indholdsregler, tone og strukturen bag rummene står i `docs/` (start med `docs/duf-core-context.md`). Navigation mellem rum står i `docs/duf-vaekstrum-motor.md`.

## Ord vi bruger

- **Side**: én HTML-fil. Alle sider hedder deres emne, uden præfiks: `farver.html`, `branding.html`.
- **Emne**: det, brugeren ser. Over for brugerne kalder vi tingene ved deres emne ("Farver", "Branding"), og bruger "emner", når vi har brug for et samlet ord.
- **Rum** og **område**: teamets interne ord i `docs/` (dér hedder de "vækstrum" og "vækstområde"). I koden står der "rum" og "emne" i kommentarerne, og `side` i navnene (`data-side`, `sideId`).

## Siderne

| Slags | Filer |
|---|---|
| Faste sider | `index.html`, `about.html`, `contact.html`, `faq.html` (Spørgehjørnet), `library.html` (Biblioteket), `receptionen.html`, `proeverummet.html` |
| Emnesider (en dør hver) | `visuelt-udtryk.html`, `branding.html`, `markedsfoering.html`, `den-gode-praksis.html`, `produktudvikling.html`, `hjemmeside.html`, `det-gode-indhold.html`, `sociale-medier.html`, `ai.html` |
| Dørvalget | `vaelg-din-dor.html`: viser alle emnesider som døre |
| Inde i Visuelt udtryk | `vaelg-rum-visuelt-udtryk.html` (vælg rum), `velkommen-visuelt-udtryk.html` (første rum), `farver.html`, `logo.html`, `billeder.html`, `byggesten.html`, `visuel-style-guide.html` (samler det hele til sidst) |
| Inde i Branding | `vaelg-rum-branding.html` (vælg rum, med overblik over gennemførte og påbegyndte rum), `hvem-er-du.html` (Hvem er du som behandler?), `saadan-lyder-din-praksis.html` (Sådan lyder din praksis), `hvem-kan-du-hjaelpe.html` (Hvem kan du bedst hjælpe?). Kortet til Hvem kan du bedst hjælpe? får linket "Opdatér med det, jeg har hørt", når rummet er gennemført (se nedenfor). Åbningsrummet, Din værdi og plads på markedet og brandguiden er ikke bygget endnu og står som "Kommer snart" |

**Ny emneside?** Kopiér fx `ai.html`, og udfyld `href` i `js/data/doerkarrusel.js`, så døren kan klikkes.

## Sådan starter en side

Alle sider indlæser `js/app.js`. Den viser header og footer og ser derefter på `<body data-side="...">` for at se, hvilken side den er på. I `app.js` er der én liste, `sideStart`, der siger, hvad hver side skal starte (fx `farver` → `FarverEngine`). Sider uden egen motor (fx emnesiderne) har ingen `data-side` og får bare header og footer.

**Ny side med egen motor?** Tilføj én linje i `sideStart`, og sæt `data-side` på siden.

## Mapperne

- `js/engine/`: motorerne, ét sæt pr. rum (`farverEngine.js` + `farverUi.js` osv.; det første rum hedder `visueltEngine.js` + `visueltUi.js`). `exit.js` siger, hvor brugeren sendes hen, når et rum slutter (siden "vælg rum"). Branding har sin egen: `brandingExit.js` (`BRANDING_HUB`).
- `js/vaelgRumBranding.js` + `js/data/vaelgRumBranding.js`: Brandings vælg rum-side. Kortene, deres tekster og rækkefølge står i datafilen. Et rum med `href: null` vises som "Kommer snart". Får et rum sin side, så udfyld `href` dér.
- `js/data/`: teksterne til hvert rum (`farver.js`, `visuelt.js` ...), dørene (`doerkarrusel.js`) og teksten til style guiden (`visuel-style-guide.js`).
- `js/components/`: genbrugelige dele (header, footer, rammen om et rum, dørkarrussel, exit-døren ...). `tjekliste.js` (afkrydsningslister i Billeder, Logo og Sådan lyder din praksis) har fra 2026-12-02 fire valgfrie parametre: `forvalgt` (afkrydset, når intet er gemt), `onAendring` (kaldes ved hvert kryds), `mailAfsender` (mailens sidste linje, standard "Sendt fra DUF, Visuelt udtryk for din praksis.") og `intro` (lille tekst under overskriften). Den returnerer `{ afkrydsede() }`. Rum uden de nye parametre ser ud som før.
- `js/storage/storage.js`: gemmer brugerens svar og billeder i browseren (IndexedDB, databasen `duf-storage`). Funktionerne hedder `saveSideOutput`, `getSideOutput`, `getAllSideOutputs`, `getImagesForSide` osv.; listen står øverst i filen. `udgangspunkt.js` læser svarene fra det første rum, så de andre rum kan tilpasse sig. I Branding gør `brandingUdgangspunkt.js` det samme for svaret `erfaring` (har klienter / nystartet), som deles af alle Brandings rum. Indtil Brandings åbningsrum findes, spørger Hvem er du altid i 1.6. Intet er valgt første gang; har hun et gemt svar, står det valgt med linjen "Du har svaret tidligere. Du kan ændre det her." (`tidligereSvar` ved 1.6 i datafilen). Når åbningsrummet gemmer svaret (kilde `velkommen-branding`), springes 1.6 over. **Sådan lyder din praksis gør det anderledes** (Heidi 2026-12-02): det spørger kun (i 1.5), hvis `erfaring` ikke er kendt endnu, uanset hvilket rum svaret kom fra. `ideBank.js` er idé-bankens lager (se "Idé-banken" nedenfor).
- `js/visuelStyleGuide.js`: bygger siden `visuel-style-guide.html` ud fra det, brugeren har gemt. Hvert rum vises med sin gemte tekst (`documentation`) og sine billeder. Farver er en undtagelse: paletten tegnes som farveprøver ud fra `data.palette` (`paletteHtml()` på siden, `addPalette()` i PDF'en), og "Palette: ..."-sætningen fjernes fra teksten (`documentationText()`). Billeder, et rum gemmer i en anden "bucket" (fx Byggestens detaljebillede), skrives i `EXTRA_IMAGE_BUCKETS` i `js/data/visuel-style-guide.js`. PDF'ens skrift kan ikke tegne alle tegn, så `pdfSafeText()` fjerner fx "✓".
- `css/`: SCSS-filer, der samles i `css/style.scss` og kompileres til `css/style.css`. Kompilér med teamets sædvanlige Sass-opsætning (den tilføjer browser-præfikser). `_flow.scss` er exit-døren og flow-tilstanden, `_rum.scss` er rammen om et rum, `_colors.scss` er farverne. **`hvem-*`-klasserne i `_rum.scss` deles af begge Branding-rum** (Hvem er du og Sådan lyder din praksis), selvom navnet kun nævner det første. Retter du i dem, så tjek begge rum. Klasser, der kun bruges i Sådan lyder din praksis, hedder `lyder-*` og står i deres eget afsnit nederst i `_rum.scss`.

## Forgreninger i Billeder

Billeders bobler står i én liste i `js/data/billeder.js` og vises i den rækkefølge. Forgreninger styres af felter på den enkelte boble, som `js/engine/billederEngine.js` læser i `springesOver()` og `tilpasBoble()`:

- Modul 3: `kunMedEgneBilleder` (springes over uden egne billeder) og `udenEgneBilleder` (variant-tekst).
- Modul 7: `kunVej: ["selv", "begge"]` (vises kun for de veje, der står i listen; vejen vælges i 7.1) og `prVej` (fx en anden knaptekst for én vej).
- 7.11: `paragraphsUdenBilleder` (variant-tekst, når samlingen i `showImagesBucket` er tom, fx når brugeren har taget udvejen i 7.10). Galleriet skjules så.

Går brugeren tilbage til en boble med fritekstfelter (`textNote`, fx 6.3 og 9.2), viser motoren hendes gemte svar i felterne (`gemteSvar` i `showBoble()` i `js/engine/billederEngine.js`, brugt af `showTextNoteBoble()` i `js/engine/billederUi.js`).

Søgeordene i 7.8 oversættes via listen `oversaettelser` øverst i `js/data/billeder.js`, og hver søgning får et motivord fra listen `motivord` lige under. Ret ordene dér, men læs kommentaren over listen først: ord som "intimate" eller "sensual" giver seksuelle resultater i billedbankerne og må ikke bruges.

Stilene i 6.2 er koblet til ordene fra 5.4 i listen `stilOrdMatch`, også i `js/data/billeder.js`. Den bestemmer, hvilken stil der får noten "Ligger tæt på de ord, du valgte" (kun når præcis én stil har flest af brugerens ord). Notens udseende er klassen `.choice-card-note` i `css/_components.scss`. Selve udregningen ligger i `stileTaetPaaOrd()` i `js/engine/billederEngine.js`.

Formularen i 8.6, der bliver til en mail til DUF, styres af feltet `billedtjek` ved 8.6 i `js/data/billeder.js` (mailadresse, emne og alle tekster). Den bygges i `billedtjekHtml()` og `bindBilledtjek()` i `js/engine/billederUi.js`. Svarene gemmes ikke.

Udkastet i 9.2 ("Skriv det ned, så du kan finde det igen") bygges af `buildDokumentationsUdkast()` i `js/engine/billederEngine.js`. Sætningsstykkerne står i `udkast` ved 9.2 i `js/data/billeder.js`. Ret ordlyden dér.

## Byggesten: genbesøg og forgreninger

Byggestens tekster står i `js/data/byggesten.js` (boblerne i `BOBLER`, overgangene mellem emnerne i `OVERGANGE`, og teksterne til 7.1 og 7.2 i `saetTekster`). Logikken ligger i `js/engine/byggestenEngine.js`:

- **Tidligere svar ved et genbesøg** (Ret i 7.1, 6.3, modul-linjen): `prefillFor()` sender det gemte svar med til skærmen, så det står markeret eller udfyldt. 6.2 er bevidst undtaget.
- **Hvor et svar gemmes, og hvad det rydder op i**: `applyAnswer()`. Fx gemmer 5.1 kun sit valg (`andenStart`), og de tre 5.2-bobler sletter hinandens svar, så kun det seneste gælder.
- **Et valg, der fører et andet sted hen**: giv optionen `next` (og evt. `nextButtonText`, så knappen skifter tekst, når valget er markeret). Eksempel: "Ingen af dem" i 5.2b → 5.2a.
- **Varianter af en boble**: `resolveContent()` (fx 5.2a's overskrift, når brugeren kommer fra "Ingen af dem", og 4.6's påmindelser).
- **Rækkefølgen i Modul 7** er altid Ikoner → Fonte → Andre byggesten: `recapGrupper()`, `detSkalDuBruge()`, `tommelfingerEksempler()` og `buildBegrundelse()`.

Skærmene bygges i `js/engine/byggestenUi.js`, én funktion pr. boble-type (fx `showChoiceBoble()`, `showSaetBoble()`).

## Logo: spor og retning

Logos tekster står i `js/data/logo.js` (`BOBLER`, keyet på boble-id). Logikken ligger i `js/engine/logoEngine.js`, skærmene i `js/engine/logoUi.js`.

- **Spor (A-D)**: sættes i 2.1 og kan skifte undervejs i `applySideEffects()`. Spor A skifter til B, hvis hun vælger at arbejde med logoet selv (2a.1 "Nej" og 2a.2 "fuldt"); spor D skifter til B ved "Jeg laver det selv" (2d.1).
- **Retning (behold/justér/nyt)**: læs den altid via `effectiveRetning()`, ikke direkte fra `svar.retning`. En retning, hun selv har valgt, vinder; spor C får "nyt" som standard, fordi hun aldrig kommer gennem Modul 4.
- **Hvor flowet går hen**: et fast `next` på boblen eller optionen, ellers `customNext()`.
- **Svar, der betyder "ingen" eller "ved ikke"**: giv optionen `eksklusiv: true` i data. Så kan den ikke vælges sammen med de andre (styres i `showMultiChoiceBoble()` i `logoUi.js`).
- **Logo og inspiration side om side**: `sideOmSide: true` på boblen (bruges i 3.3b). Billederne hentes i `gatherContext()` og tegnes af `sideOmSideHtml()`.
- **Logo-varianter** (det fulde logo og den lille udgave): det fulde logo ligger i billed-bucket `logo`, den lille udgave i `logo-lille`. 6.5 har to upload-felter: det andet sættes med `ekstraUpload` i data og får id-præfikset `lille-` (`EKSTRA_UPLOAD_PREFIX` i `logoUi.js`), så de to felter ikke blander sig. `renderImageUploadHtml()` og `bindImageUpload()` i `js/components/imageGallery.js` tager derfor et valgfrit `idPrefix`. 8.2 laver åbent punkt, hvis den lille udgave mangler.
- **Pause og genoptagelse** (spor D venter på et logo, 2d.4/2d.5 og 6.vent/6.vent-se): `saveDPosition()` gemmer både pladsen (7.1) og ruten hertil (`this.historik.gem()` fra `js/engine/rumHistorik.js`), og `start()` bygger ruten op igen med `historik.genskab()`, så prikkerne og "Tilbage" virker efter pausen. Vente-boblerne står i `VENTE_BOBLER` øverst i `logoEngine.js` og tages ikke med i ruten. Laver du en ny venteskærm, skal den med i listen. En knap kan være en udgang for sig selv med `isExit: true` på optionen (2d.4, 6.vent).
- **Bestillingsgrenen** ("Bestil dit logo", når en anden eller DUF skal lave logoet): hvem der laver det, står i `svar.bestilling` ("anden" eller "duf"). Den sættes i 2d.1 og 6.2 (`applySideEffects()`), og hun sættes på spor D. Ruten: 2d.1 → 2d.1b (kun "en anden") → 2d.forbered → 2c.2 → Modul 3 → Modul 5 → 6.b1 → 6.b2 → 6.b3 (kun "en anden") → 6.b4 → 6.anden → 6.klar, eller 6.duf. Fra 6.2 går hun direkte til 6.b1. Vejvalgene står i `customNext()` (3.2, 5.2c/5.2d, 6.b2, 6.b4). Dem, der allerede er i gang med en anden, går stadig 2d.2 → 2d.3 i Modul 2.
  - **Tekster, der står to steder** (2d.2 og 6.anden, 2d.4/2d.5 og 6.vent/6.vent-se): de står én gang som konstanter øverst i `js/data/logo.js` (`BESTIL_AFSNIT`, `BESTIL_TJEKLISTE`, `BESTIL_EFTER_LISTE`, `KLAR_HEADING`, `VENT`, `VENT_SE`), og boblerne henter dem derfra. Ret dem dér.
  - **Logo-briefen** (6.b4): bygges af `buildLogoBrief()` i `logoEngine.js` og vises i et tekstfelt af `briefHtml()`/`bindBrief()` i `logoUi.js`. Overskrifterne og knapteksterne står i `brief` ved 6.b4 i `js/data/logo.js`. Den rettede brief gemmes som `svar.logoBrief` og bliver oplægget i 6.duf.
  - **Modul 6's titel**: hedder "Bestil dit logo" i bestillingsgrenen (`titelBestilling` i `moduler` i `js/data/logo.js`, valgt af `modulListe()` i `logoEngine.js`).
  - **3.1**: i bestillingsgrenen bruges `paragraphsBestilling` i stedet for `paragraphs` (uden sætningerne om selv at bruge et logo fra Looka).
- **Én respons for flere valg** (6.b1): `responsVedValg: { optionIds, tekst }` på en multiChoice-boble. Responsen står fremme, så længe mindst ét af valgene er valgt (`showMultiChoiceBoble()` i `logoUi.js`). Et tekstfelt i en textNote-boble kan få et eksempel med `placeholder` (6.b2).
- **DUF laver logoet** (6.duf, før 2d.duf): teksterne og mailadressen står i `bestilling` ved 6.duf i `js/data/logo.js`. Formularen bygges af `bestillingHtml()` og `bindBestilling()` i `logoUi.js` (samme mønster som billedtjekket i Billeder 8.6), og oplægget i den er logo-briefen. Pris og mailadresse er pladsholdere, markeret med PLADSHOLDER i kommentarerne. Når hun bestiller, sættes `spor = "D"` og `bestiltHosDuf = true`, og det ændrer teksten i 6.vent, 7.1 og 7.5.
- **Brugerens egen tekst i HTML** (8.2's opsamling, noterne fra 3.2, briefen og bestillingens oplæg): send den gennem `escapeHtml()` (øverst i `logoEngine.js`, og en kopi i `logoUi.js` til tekstfelterne), så et "<" i teksten ikke bliver læst som kode.

## Hvem er du som behandler? (Branding): veje, varianter og hop tilbage

Teksterne står i `js/data/hvemErDu.js` (`BOBLER`, keyet på boble-id som i Logo). Logikken ligger i `js/engine/hvemErDuEngine.js`, skærmene i `js/engine/hvemErDuUi.js` (én funktion pr. boble-type: `text`, `choice`, `multiChoice`, `eftersyn`, `skriv`, fra Modul 3-4 `ordKort`, `udvalg`, `samling` og `rolleTjek`, og fra Modul 5-7 `oevelse`, `beslutning`, `afproevning`, `knapper`, `oversigt`, `status`, `brandguide` og `biografi`).

Hele rummet (Modul 1-7) er bygget; Modul 5-7 kom 2026-12-01. Hvordan de hænger sammen, står i afsnittet "Hvem er du, Modul 5-7" nedenfor.

- **Eftersyn eller hele vejen**: valget i 1.5 gemmes som `svar.harAllerede` (`why`, `vaerdier`, `personlighed`). `vejFor("why")` giver "eftersyn" eller "heleVejen", og `customNext()` sender hende til den rigtige indgang (fx 2E.1 eller 2.1).
- **Nystartede**: svaret `erfaring` hentes fra `js/storage/brandingUdgangspunkt.js`. Rummet spørger altid i 1.6 (med det gemte svar forvalgt, så det kan ændres) og gemmer svaret dér, så Brandings andre rum kan læse det. Kun et svar fra Brandings åbningsrum (kilde `velkommen-branding`, når det er bygget) får 1.6 til at springes over. Nystartet-teksterne står i feltet `nystartet` på den boble, spørgsmålet, valget eller feltet, de hører til, og lægges oven på i `resolveContent()`. Ret dem i datafilen.
- **Hvor flowet går hen**: et fast `next` på boblen, ellers `customNext()`. Bobler, hun selv vælger (myterne i 1.3, spørgsmålene i 2.3), kører som en kø (`runSequence()`), som i Logo.
- **Svarene gemmes undervejs**: efter hver boble gemmer `gemPosition()` svarene og ruten (`saveSidePosition()`). Kommer hun tilbage, får hun "Fortsæt, hvor jeg slap" eller "Start forfra". Rummets færdige resultat gemmes først til sidst.
- **To slags svar**: `this.svar` er det, der gemmes, og det rulles tilbage ved et hop tilbage (som i Logo), så en forladt gren ikke kommer med. `this.husk` er det, hun har skrevet og valgt, og det bruges kun til at udfylde felterne igen (`prefillFor()`). Derfor står teksten der stadig, når hun går tilbage og frem igen.
- **Hop med retur**: "Ret" på en værdi i 3.6 sender hende til netop den værdis 3.4 og tilbage til 3.6; "Beskriv det igen" i 4.5 gør det samme med trækkets 4.4; "Der mangler noget" i 6.4b og "Ret" i 7.1 sender til 2.5, 3.6 eller 4.6 og tilbage. Hvor hun skal tilbage til, står i stakken `svar.retur`: en liste af `{ til, fra }`, hvor det sidst lagte tages først. `hopMedRetur(til, fra)` lægger et hop på (kaldes fra `applySideEffects()`), og `aktivRetur(id)` siger, om boblen, hun står på, skal sende hende tilbage (bruges i `advance()` og `showBoble()`). Det er en stak, fordi hop kan ligge inden i hinanden: fra 7.1 til 3.6, og derfra "Ret" på én værdi. Besøget får sit eget navn i ruten (`3.4-1-ret-3.6`), så historikken ikke skærer resten af ruten væk.
- **Én boble pr. værdi eller træk** (3.4 og 4.4): boblen står én gang i datafilen med `gentages` og `{navn}` i teksten. Motoren laver id'erne `3.4-0`, `3.4-1` ... og viser dem som en kø (`vaerdiKoe()`, `traekKoe()`). `tilpasGentaget()` sætter navnet ind, sætter "Tag dig god tid her …" ind i den første værdi og "Tag den tid, du har brug for." i de næste (`tidTilAtTaenke` på 3.4), sætter hvert træks eget eksempel ind i 4.4 og viser idé-bank-hintet kun i den sidste. Det, hun skriver, huskes pr. navn (`husk.vaerdiTekster`, `husk.traekTekster`), så teksten følger med, hvis hun vælger om.
- **Værdier og træk i svaret**: `svar.vaerdier` (`{ navn, betydning, handling, valg, markering }`) og `svar.personlighed` (`{ traek, saadan, ikkeSaadan }`). Listerne laves af `saetVaerdier()` og `saetTraek()` ud fra 3E.1/3.2/3.3 og 4E.1/4.2/4.3, og felterne fyldes af `gemGentaget()`. `svar.faerreEndAnbefalet` og `svar.vaerdiPrioriteret` gemmes til brandguiden i Modul 7.
- **Værdi-ordene (3.2) og de fem måder med deres træk (4.2)**: listerne `ord` og `grupper` ved de to bobler i datafilen. Ret, tilføj eller fjern ord dér.
- **Et eksempel til hver værdi (3.4)**: `VAERDI_EKSEMPLER` i datafilen, ét pr. ord i 3.2 (`{ hvem, tekst }`, keyet på ordet med små bogstaver). `eksempelTilVaerdi()` i motoren finder eksemplet ud fra værdiens navn; et eget ord får Lises "ro" med linjen fra `eksempelPrVaerdi` på 3.4. Tilføjer I et ord i 3.2, så tilføj også dets eksempel, ellers får ordet Lises.
- **Et eksempel til hvert træk (4.4)** (Heidi 2026-12-02): `TRAEK_EKSEMPLER` i datafilen, ét pr. træk i 4.2 (`{ hvem, saadan, ikkeSaadan }`, keyet på trækket med små bogstaver). `eksempelTilTraek()` i motoren bygger teksten "[Navn, fag], har valgt [træk]. Sådan: … Ikke sådan: …"; et eget træk får Ahmeds "ligetil" med linjen fra `eksempelPrTraek` på 4.4. Tilføjer I et træk i 4.2, så tilføj også dets eksempel. "Se et eksempel" (fold-ud-boksen i 3.4 og 4.4) er stylet som rummets andre små links i `.hvem-eksempel summary` i `css/_rum.scss`.
- **"Videre" kræver mindst ét felt** (3.4, 4.4 og de andre skærme med `kraeverTekst`): knappen er grå med `aria-disabled` i stedet for `disabled`, så skærmlæsere stadig kan nå den og får forklaringen (`SMAA_TEKSTER.videreKraeverTekst`, kun for skærmlæsere). Se `opdaterKnap()` i `showSkrivBoble()`. Den eneste vej videre med tomme felter er linket `springOver` ("Jeg springer denne/dette over for nu"): en værdi gemmes som hypotese, et træk uden "sådan / ikke sådan", og 3.6/4.6 viser `manglerTekst`.
- **Eftersyn med tre udfald** (3E.2, 4E.2): `eftersynRespons()` vælger svaret, og knappernes id'er (fx `skrivInd`, `godtNok`) styrer `customNext()` og `applySideEffects()`.
- **Startsætninger**: `startsaetning` på et felt står gråt i feltet og sættes ind, når hun klikker i det tomme felt. Skriver hun ikke videre, tæller feltet som tomt.
- **Idé-bank-hint**: `ideBank: { tekst }` på en boble giver et lille felt og en knap (se "Idé-banken" nedenfor).
- **"Hvorfor", ikke "why"**: brugerteksten siger altid "hvorfor" (Heidi 2026-11-29). Kun Sinek-linjen i 1.4 (`listeNote`) nævner ordet "why". I koden hedder svarene stadig `why`, `whyMarkering` osv.

## Hvem er du, Modul 5-7: kritik, afprøvning og brandguiden

- **5.2 → 5.3a-e**: ét valg, én boble (`5.3-<valgets id>` i datafilen). For nystartede flytter `resolveContent()` "Jeg har ikke fået ret meget endnu" øverst (`foersteForNystartet`).
- **Arena-notatet (5.6)** fyldes af `fyldArenaNotat()` ud fra 5.4, når hun trykker "Videre" i 5.4 - men kun hvis 5.4 er ændret siden sidst, så hendes egne rettelser i notatet ikke forsvinder. Gemmes som `svar.arenaNotat` (`{ lytterTil, ikkeStyre, spoergerMig }`). `arenaLinjer()` giver det som linjer med overskrifterne fra 5.6 (til post-it, opsamlinger og brandguiden).
- **"Vis som post-it"** (5.6, 7.3): `postIt: { knap, overskrift }` på boblen. Selve visningen er `js/components/postIt.js` (et lag over siden med "Print" og "Gem som billede"), og den kan bruges i andre rum.
- **6.3 → 6.4**: kortene laves af `afproevningsKort()` (hvorfor, hver værdi, hvert træk). Svarene huskes pr. kort-id i `husk.afproevningSvar` og gemmes med navn i `svar.afproevning`. `afproevningsUdfald()` vælger 6.4 (Heidi 2026-12-01): mindst ét "passer ikke" giver 6.4b, ellers flere "ved ikke" end "passer" 6.4c, ellers 6.4a. 6.4b får den bløde indledning, når kun ét kort ikke passede, og resten passede. Hører kortene til flere dele, vælger hun, hvilken del hun vil rette.
- **7.1, 7.2 og 7.4** bygger på `identitetsDele()`: de tre dele med status, linjer og rolige noter. "Holdt, da du prøvede det af" (7.2) står ved en del, der er et første bud, når alle delens kort fik "Passer" (`holdtIAfproevning()`).
- **7.4 gemmer i brandguiden** (`gemBrandguide()`): del 01 og - hvis hun valgte det i 7.3 - arena-tillægget. 7.5 gemmer biografiens byggesten (`biografi.hvemErDu`) samme sted; "Hvad jeg står for" foreslås af `biografiPrefill()`.
- **7.6 afslutter** (`saveAndFinish()`): rummets endelige resultat gemmes med `saveSideOutput("hvem-er-du", ...)`, hvilket giver "✓ Gennemført" på vælg rum-siden, og den gemte plads ryddes, som i Logo. Går hun ind i rummet igen, starter det forfra; resultatet og brandguiden bliver liggende. **Husk:** "kom tilbage og ret" skal senere løses via brandguiden (Brandings fælles samling), ikke ved at gå ind i rummet igen (Heidi 2026-12-01).

## Brandings brandguide (js/storage/brandingBrandguide.js)

Brandguiden er Brandings fælles samling. Siden findes ikke endnu, men rummene gemmer deres del ét sted, så siden senere kan læse det hele: én post i lageret (`branding-brandguide`) via `gemBrandguideDel(noegle, data)` og `hentBrandguide()`. Et punktum i nøglen betyder "inde i" (`"biografi.hvemErDu"`), og `data = null` fjerner delen. Posten er ikke et rum, så den giver ikke "✓ Gennemført".

| Nøgle | Fra | Indhold |
|---|---|---|
| `del01` | Hvem er du (7.4) | hvorfor, drivkræfter, værdier, brandpersonlighed, status, dato |
| `arenaTillaeg` | Hvem er du (7.4) | arena-notatet, kun hvis hun valgte det i 7.3 |
| `biografi.hvemErDu` | Hvem er du (7.5) | felterne og `medIBiografi` |
| `del04` | Sådan lyder din praksis (6.5) | `{ toneBrief, tjekliste, markering, dato }`. `markering` er "afklaret", når alt i tjeklisten er "brug nu", og intet er "ikke arbejdet med"; ellers "hypotese" |
| `toneBrief` | Sådan lyder din praksis (6.5) | huskeseddel, karakter, retning, sprog, sådan / ikke sådan, tekstprøve, dato |
| `biografi.stemme` | Sådan lyder din praksis (6.4) | `{ startsaetning, toLinjer, medIBiografi, dato }`, kun hvis hun har skrevet noget |
| `del03` | Hvem kan du bedst hjælpe? (6.1, opdateres i V.1) | `{ formulering, mennesker, maalgruppeOrd, saetningTilDem, markering, vendeTilbage, hoert, dato }`. `markering` ("afklaret" / "hypotese") vælger hun selv i 6.1 og V.1. Koden ændrer den aldrig |
| `biografi.maalgruppe` | Hvem kan du bedst hjælpe? (6.2) | `{ toLinjer, medIBiografi, dato }`, kun hvis hun har skrevet noget |

## Sådan lyder din praksis (Branding, BRA-TONE-001): veje og læsning fra andre rum

Teksterne står i `js/data/saadanLyder.js`, logikken i `js/engine/saadanLyderEngine.js` og skærmene i `js/engine/saadanLyderUi.js`. Manuskriptet er `docs/duf-manuskript-saadan-lyder.md`. Rummet er bygget som en kopi af Hvem er du's motor (bobler keyet på id, `customNext()`, kø, `svar`/`husk`, gemning efter hver boble, hop med retur), så læs afsnittet om Hvem er du ovenfor for de fælles greb.

Hele rummet (Modul 1-6) er bygget 2026-12-02 i tre faser.

- **Skærmene deles med Hvem er du**: de fælles typer (`text`, `choice`, `multiChoice`, `eftersyn`, `skriv`) og hjælperne (`escapeHtml`, kort, chips, eksempel-fold-ud, "færre end anbefalet") importeres fra `js/engine/hvemErDuUi.js`. Rummets navn i rammen sættes med `setRumNavn()`. Retter du i en af de delte funktioner, så tjek begge rum. Nye typer i dette rum: `sigDet` (1.6), `retning` (2.1), `traekOversigt` (2.2), `oversaet` (2.3), `tekstproever` (2.4), `treOrd` (2.5), `haengerSammen` (2.7), `ordLister` (3.1, 3.6), `ordValg` (3.2, kun når målgruppens ord findes), `fagsprog` (3.3), `invitation` (3.4), `situationer` (4.2) og `kunneDuHoere` (4.4).
- **Eftersyn eller hele vejen**: `harStemme` (1.4). "beskrevet" og "ufaerdig" giver eftersynet (1E.1-1E.2). Tre ja → højtlæsning (5.1); et nej → "arbejd med det" (2.1, med hendes beskrivelse øverst i hele Modul 2, `svar.fraEftersyn`) eller "godt nok for nu" (5.1). "Ufærdig idé" + tre ja giver indledningen "Den er mere færdig, end du troede." (`eftersynRespons()`).
- **Nystartede**: `erfaring` fra `js/storage/brandingUdgangspunkt.js`. 1.5 vises kun, hvis svaret ikke er kendt, når hun starter rummet (`svar.erfaringKendtVedStart`). Nystartet-teksterne står i feltet `nystartet` på boblen (fx egne situationer og refleksion i 1.6) og lægges oven på i `resolveContent()`.
- **1.6, fold-ud på samme skærm**: refleksionen ligger skjult under feltet og vises af knappen "Det er sådan, jeg lyder", som så skifter til "Hvad skal klienten høre?". Det er stadig én boble i historikken. Se `showSigDetBoble()`.
- **To veje i Modul 2**: har hun træk med navn fra Hvem er du (`svar.personlighedFraHvemErDu`, læst ved start), går hun 2.2 → én 2.3 pr. træk. Ellers 2.4 → 2.5 → én 2.6 pr. nyt ord. Efter det sidste træk tjekker `efterKoe("efter-2.3")`: to eller flere ord tilbage → 2.7; ellers → tekstprøverne (2.4) med en lille forklaring øverst, og ordene derfra lægges til. Begge veje mødes i 2.7.
- **Tekstprøverne og ordlisten**: `TEKSTPROEVER` (med tre forslagsord pr. prøve) og `ORDLISTE` øverst i datafilen. Forslagene i 2.5 kommer fra de prøver, hun svarede "Det lyder som mig" til (eller "Lidt", hvis ingen), og fra Billeders ord (`forslagTilOrd()`). Højst tre ord i alt, inkl. et ord fra 2.3.
- **"Justér et ord" i 2.7** er et hop med retur til ordets 2.3 eller 2.6 og tilbage til 2.7 (`ordMedBoble()`, `hopMedRetur()`).
- **`toneOrd[]`** (`[{ ord, kilde, saadan, ikkeSaadan }]`) bygges igen efter hver boble af `opdaterToneOrd()`: træk fra 2.3 (kilde `personlighed`) + ord fra 2.5 (kilde `ordliste` eller `eget`) med deres "sådan / ikke sådan" fra 2.6.
- **Ordene i Modul 3**: `ordPasser[]` og `ordUndgaa[]` samles af `opdaterOrd()` efter hver boble: hendes egne ord fra 3.1 (`ordPasserEgne`, `ordUndgaaEgne`), klienternes ord fra 3.2 (`klientOrd[]`, med kilde `hoert` eller `foreloebigt` for nystartede), de afkrydsede sælger-udtryk fra 3.4 og løfte-ordene fra 3.5 (`LOEFTE_ORD`). Det, hun sletter og tilføjer i 3.6, gemmes som `ordRettelser` i forhold til kilderne, så en senere ændring i fx 3.4 slår igennem, uden at hendes rettelser forsvinder. Ord sammenlignes uden forskel på store og små bogstaver.
- **Lister, der kan redigeres** i datafilen: `INVITATIONER` og `SAELGER_UDTRYK` (3.4), `LOEFTE_ORD` (3.5), `SITUATIONER` (4.2-4.3, med `nystartet`/`ikkeNystartet`, så nystartede får to andre situationer i stedet for sms og aflysning). Eksemplerne på ladede ord og fold-ud-teksten (3.1) står ved boblen.
- **Spring over** (3.2 klienternes ord, 3.3 fagsprog, 3.4 invitationen) gemmer ingenting i svaret, men husker det, hun nåede at skrive. Det bruges i 6.3 til "Det har du ikke arbejdet med endnu".
- **Højtlæsning (Modul 5)**: `teksterTilHoejtlaesning()` vælger og sorterer teksterne i 5.2 (kun dem, der findes): forslaget (situationen fra 4.4 eller teksten fra eftersynet) → tekster fra rummet → "En tekst fra min hjemmeside eller et opslag" → "Jeg skriver en lille prøvetekst". På eftersynet uden nogen tekst står prøveteksten øverst. 5.3 har "Justér teksten" som `<details>` (fold-ud), der kun vises ved et "Ikke helt". En justeret tekst gemmes kun, hvis den er anderledes end den oprindelige (`justeretTekst`).
- **Tone-briefen (6.2)**: `briefUdkast()` samler udkastet af hendes svar (foreløbige klientord på deres egen linje; uden ord bruges beskrivelsen fra eftersynet). Det, hun retter, huskes, så længe udkastet ikke har ændret sig (`briefTilSkaerm()`, samme greb som arena-notatet i Hvem er du). `tekstproeveValg()` giver de tekster, hun kan vælge som tekstprøve: en tekst, hun ikke kunne stå inde for i 5.3, er ikke med, men den justerede udgave er (og er forvalgt). Huskesedlens faste linje er `HUSK_LINJE` i datafilen. "Kopiér" bruger browserens udklipsholder; tomme dele står som "Kan skrives ind senere".
- **Tjeklisten (6.3)**: delene og reglerne står i `TJEKLISTE_DELE` i datafilen, og `tjeklisteTilstand()` i motoren afgør de tre tilstande: "ikke arbejdet med" (står under tjeklisten), "vende tilbage til" (forvalgt uden kryds: nej i eftersynet, "Ikke rigtig" i 5.4, "Ikke helt" til at stå inde for teksten) og "brug nu" (forvalgt med kryds). Tjeklistens `gemNoegle` indeholder delene og forvalget, så et gammelt kryds i browseren ikke overtrumfer nye svar. Mailen siger "Sendt fra DUF, Branding."
- **Afslutning (6.5-6.6)**: "Gem i min brandguide" gemmer `del04` og `toneBrief` (`gemBrandguide()`); 6.4 har allerede gemt `biografi.stemme`. "Tilbage til Branding" (`saveAndFinish()`) gemmer rummets endelige resultat (giver "✓ Gennemført"), rydder den gemte plads og sender til `BRANDING_HUB`.
- **Modul 4**: 4.2 kræver to valg, eller ét efter "Jeg vil hellere nøjes med én" (`nojesMedEn`). Én 4.3 pr. valgt situation (`gentages: "situation"`, teksten gemmes pr. situations-id i `situationTekster`). "Skriv den om" i 4.4 er et hop med retur til situationens 4.3; "Jeg tager den med" gemmer `situationTilHoejtlaesning`, som bliver forslaget øverst i 5.2.

**Læser fra andre rum (kun som forslag, rummet virker uden):**
- Brandpersonligheden fra Hvem er du: det endelige resultat (`getSideOutput("hvem-er-du")`), ellers den gemte plads (hun kan have holdt pause efter Modul 4). Se `hentPersonlighed()`.
- Billeders ord og stil (`getSideOutput("billeder")?.data.answers`, `modul5_ord` og `modul6_stil`) som en lille linje i 2.3 og som forslag i 2.5. Se `hentBilleder()`.
- Se også-skiltet om Hvem er du i 2.4 vises kun, hvis hun ikke har været der (`harVaeretIHvemErDu()`).
- Arena-notatet fra Hvem er du (resultatet, ellers den gemte plads) står i en lille boks øverst i 4.3 ved "kritisk kommentar", hvis det findes. Se `hentArenaNotat()`.
- Målgruppens egne ord fra "Hvem kan du bedst hjælpe?" (3.2, fra 2026-12-06): `hentMaalgruppeOrd()` læser `maalgruppeOrd` (`[{ ord, kilde }]`) fra det rums resultat. Findes der ord, skifter 3.2 til udgaven `medMaalgruppe`: hun vælger blandt ordene, delt i "Mine klienters ord" (hørt) og "Foreløbige bud på mine kommende klienters ord", og Se også-skiltet forsvinder. Et valgt ord beholder sin kilde i `klientOrd[]`. Uden ord viser 3.2 felterne som før.

**Hvad andre rum kan læse herfra** (når rummet er gennemført): `(await getSideOutput("saadan-lyder-din-praksis"))?.data`, med `toneOrd` (`[{ ord, kilde, saadan, ikkeSaadan }]`) øverst, fordi Hvem er du læser det (se nedenfor). Desuden bl.a. `retning`, `ordPasser`, `ordUndgaa`, `klientOrd`, `fagsprog`, `invitation`, `situationTekster`, `toneBrief`, `stemmeTjekliste` og `biografi`. Se kommentaren ved `saveAndFinish()` i `js/engine/saadanLyderEngine.js`.

## Hvem kan du bedst hjælpe? (Branding, BRA-MAALGRUPPE-001): veje og data

Teksterne står i `js/data/maalgruppe.js`, logikken i `js/engine/maalgruppeEngine.js` og skærmene i `js/engine/maalgruppeUi.js`. Manuskriptet er `docs/duf-manuskript-maalgruppe.md`. Rummet er en kopi af Sådan lyder din praksis' motor (bobler keyet på id, `customNext()`, kø, `svar`/`husk`, gemning efter hver boble, hop med retur), så læs afsnittet ovenfor for de fælles greb.

**Bygges i tre faser** på branchen `bra-maalgruppe-001-hvem-kan-du-hjaelpe` (fra `branding-setup`). Fase 1 (2026-12-04): siden, kortet på vælg rum-siden og Modul 1-2. Fase 2 (2026-12-06): Modul 3-4. Fase 3 (2026-12-06): Modul 5-6, "Det har jeg hørt" (V.1) og ændringen i Sådan lyder 3.2. Den midlertidige skærm fra fase 1-2 er fjernet.

- **Skærmene deles med Hvem er du**: de fælles typer (`text`, `choice`, `eftersyn`, `skriv`) importeres fra `js/engine/hvemErDuUi.js`. To små indpakninger i `maalgruppeUi.js` lægger målskiven over teksten (1.5) og værdi-boksen ind (2.3). Nye typer: `bange` (1.7), `kortFelter` (2.2 og 3.3, senere V.1), `overlap` (2.4), `tjek` (4.2: to spørgsmål med "Ja" / "Ikke helt", motoren giver svaret og knapperne i `tjekRespons()`), `skrivTilDem` (4.4: "Sådan vil jeg sige det" folder svaret ud på samme skærm), `lytteNotat` (5.2), `afstemning` (5.3), `spoergeskema` (5.4), `del03` (6.1), `biografiMaal` (6.2), `videre` (6.3) og `vendTilbage` (V.1). 5.1 bruger den fælles `multiChoice`.
- **Eftersyn eller hele vejen**: `harMaalgruppe` (1.2). "lyttet" og "bud" giver eftersynet (1E.1-1E.2); "flereBud", "alle" og "spildAfTid" giver hele vejen (1.4-1.7 og Modul 2-6). "spildAfTid" (kan ikke se pointen) får 1.2a først og en lille linje øverst i 1.4.
- **Eftersynets fire udfald** følger manuskriptets tabel. Se `eftersynRespons()` (svaret) og `efterEftersyn()` (det, der gemmes):
  - fem gange ja → 4.4, `formulering` = beskrivelsen ("Dit bud er mere færdigt, end du troede.", når hun valgte "bud")
  - kun det sidste nej (hørt) → prototype-svaret → 4.4, `formulering` = beskrivelsen
  - et af de første fire nej + "Ja, lad os arbejde med den" → 2.1 → 2.4 → Modul 3 (med "Dit bud" øverst i Modul 2-3, `svar.fraEftersyn`); `formulering` skrives i 4.1
  - et af de første fire nej + "Den er god nok for nu" → 4.4, `formulering` = beskrivelsen og ét punkt i `vendeTilbage[]` pr. nej. Teksterne står i `VENDE_TILBAGE_TEKSTER` i datafilen.
- **Nystartede**: `erfaring` fra `js/storage/brandingUdgangspunkt.js`. 1.3 vises kun, hvis svaret ikke er kendt, når hun starter rummet (som i Sådan lyder). Nystartet-tekster står i feltet `nystartet` på boblen, på et spørgsmål, et valg, et felt eller et punkt i en liste, og lægges oven på i `resolveContent()`.
- **Hop med retur**: "Ja, jeg vil skrive det om" i 3.2 sender til felterne i 3.1 (med en linje øverst og knappen "Nu er det en situation") og tilbage til 3.2; "Justér" i 4.2 sender til 4.1 og tilbage til 4.2. Se `hopMedRetur()` og `aktivRetur()`. Har hun skrevet om, gemmes `situationFremforDiagnose` som "omskrevet".
- **Formuleringen (4.1)**: `formulering`. Ændrer hun den, lægges den tidligere i `formuleringHistorik[]` (som aldrig tømmes). På eftersynet, der arbejder videre, er feltet udfyldt med beskrivelsen, og beskrivelsen tæller som den tidligere. Boksen øverst viser overlappet, de fire svar fra 3.1 og deres ord; tomme dele vises ikke.
- **Deres egne ord (3.3)**: `maalgruppeOrd[]` (`{ ord, kilde, dato }`), kilde "hoert" for dem med klienter og "foreloebigt" for nystartede. Ingen dubletter (store og små bogstaver tæller ens). "Spring over" gemmer ingen ord, men husker dem.
- **`vendeTilbage[]`**: punkter fra 1E.2 (se ovenfor) og "Jeg noterer det" i 4.2 (kilde "4.2-fagligt", teksten `vendeTilbageTekst` ved 4.2 i datafilen).
- **Målskiven i 4.3**: hendes bud i midten og dem, hun var bange for at lukke ude (1.7), som mærkater. Feltet i 1.7 er fri tekst, så `bangeEtiketter()` deler det ved komma, semikolon, linjeskift og " og " – men et stykke, der begynder med fx "der" eller "som", bliver hængende ved det foregående ("dem, der bare vil slappe af" er én mærkat).
- **Modul 5**: 5.1 viser kun de valgte af 5.2-5.4 (en kø, `LYTTE_BOBLER` i motoren) og går så til 5.5. Lytte-notatet (5.2) gemmer kun SPØRGSMÅLENE (højst tre, "Mit eget" tæller med), aldrig svar fra samtaler; "Print som post-it" bruger `js/components/postIt.js`. Spørgeskemaet (5.4) bruger tjeklisten uden mail-knap.
- **Del 03 (6.1)**: forhåndsvisningen bygges af `del03Visning()`, tomme dele står som "Kan skrives ind senere". **Markeringen vælger hun selv**: intet er valgt på forhånd; kom hun ind ad eftersynet og svarede ja til, at buddet bygger på noget, hun har hørt, har "Det er den målgruppe, jeg bruger nu" et lille mærke "Forslag", men er ikke valgt. "Gem i min brandguide" (`gemBrandguide()`) er grå, til hun har valgt. Ved en tom del står linket "Skriv det ind nu": menneskerne → 3.1, deres egne ord → 3.3 (kun når der hverken er hørte eller foreløbige ord), sætningen → 4.4. Det er et hop med retur til 6.1 (som "Justér" i 4.2); boblens sidste knap hedder så "Tilbage til din brandguide", og boblerne virker også på eftersynsvejen, hvor hun ikke har været der. Har hun allerede gemt del 03, gemmes den igen med det nye indhold, når hun kommer tilbage (markeringen er uændret). Se `skrivInd` i `del03Visning()`.
- **Går hun ind i rummet igen** efter at være blevet færdig, starter det med tomme felter, som alle rum (Heidi 2026-12-06: ændres på tværs af rummene senere, ikke her). Svarene ligger i resultatet, og V.1 og brandguiden viser dem. `saveAndFinish()` lægger kun historikken sammen (se ovenfor); andre felter overskrives af den nye gennemgang.
- **Afslutning (6.3)**: `saveAndFinish()` gemmer resultatet (giver "✓ Gennemført"), rydder den gemte plads og sender til `BRANDING_HUB`. Har hun været igennem rummet før, lægges det nye sammen med det gamle (`fletMedTidligere()`): `hoert[]` og `formuleringHistorik[]` bevares (en ændret formulering lægges oveni), `maalgruppeOrd[]` lægges sammen (`fletOrd()`, et hørt ord forbliver hørt), og gamle punkter i `vendeTilbage[]` bevares. Markeringen er den, hun vælger i 6.1.
- **"Det har jeg hørt" (V.1)**: kortet på vælg rum-siden får linket "Opdatér med det, jeg har hørt" (`ekstraLink` i `js/data/vaelgRumBranding.js`, kun når rummet er gennemført). Det åbner `hvem-kan-du-hjaelpe.html?vend=tilbage` (konstanten `VEND_TILBAGE_HREF` i `js/engine/brandingExit.js`, så brandguide-siden senere kan linke til samme adresse). `start()` åbner så `visVendTilbage()`; uden et gennemført rum starter rummet som normalt. V.1 er ikke en del af ruten (ingen navigationslinjer, ingen "Tilbage"). "Gem" (`gemVendTilbage()`) opdaterer resultatet og del 03: én ny post i `hoert[]` (kun hvis hun skrev noget; hun kan slette tidligere poster, ikke rette dem), ordene som hørte i `maalgruppeOrd[]`, en ny formulering ved "Jeg vil justere mit bud" (den gamle i `formuleringHistorik[]`), de punkter i `vendeTilbage[]`, hun selv har fjernet, og markeringen kun, hvis hun selv har valgt en anden. Teksterne står i `VEND_TILBAGE` nederst i datafilen.
- **Ingen oplysninger om enkeltpersoner** (DUF's juridiske retningslinjer, afsnit 4): der er ingen felter pr. klient eller person. 2.1 har ingen felter; 2.2 gemmer kun det, der går igen (`moenstre[]`). Kort-felterne har `maxlength` = `KORT_MAKS` (80) i datafilen, og hjælpelinjerne ved felterne siger det samme til hende.
- **Grafik (pladsholdere, indtil Marcus' tegninger er klar)**: målskiven er `js/components/maalskive.js` og de tre cirkler `js/components/treCirkler.js`, med klasserne `.maalskive-*` og `.tre-cirkler-*` i `css/_components.scss`. Skift kun dem, når den rigtige grafik kommer. Teksterne står som rigtig tekst oven på tegningen, og cirklerne har titler ("Lyst", "Forstår", "Styrker"), så budskabet ikke kun bæres af farver. På smalle skærme står cirklerne under hinanden med midten som en fjerde boks.
- **CSS**: rummets egne klasser hedder `maal-*` og står nederst i `css/_rum.scss`.

**Læser fra andre rum (kun som forslag, rummet virker uden):**
- Værdierne fra Hvem er du (`vaerdier[].navn`) i en lille boks i 2.3, kun når de findes: det endelige resultat, ellers den gemte plads. Se `hentVaerdier()`.
- Se også-skiltet om Hvem er du i 2.3 vises kun, hvis hun ikke har været der (`harVaeretIHvemErDu()`). Det samme gælder Hvem er du i listen i 6.3.

**Hvad andre rum kan læse herfra** (når rummet er gennemført): `(await getSideOutput("hvem-kan-du-hjaelpe"))?.data`, med `maalgruppeOrd` (`[{ ord, kilde: "hoert" | "foreloebigt", dato }]`) og `formulering` øverst, fordi Sådan lyder din praksis læser ordene i 3.2, og formuleringen senere skal læses af Brandings fælles samling og Det gode indhold. Desuden bl.a. `mennesker`, `markering`, `hoert[]`, `formuleringHistorik[]`, `vendeTilbage[]`, `saetningTilDem` og `lytteNotat`. Se kommentaren ved `saveAndFinish()` i `js/engine/maalgruppeEngine.js`. Andre rum læser kun - de kopierer ikke målgruppen ind i deres egne data, så de altid ser den nyeste version.

## Hvad andre rum kan læse fra Hvem er du

- **Det endelige resultat** (når rummet er gennemført): `(await getSideOutput("hvem-er-du"))?.data` med bl.a. `personlighed` (`[{ traek, saadan, ikkeSaadan }]`), `arenaNotat`, `why`, `vaerdier`, `markeringer` og `ikkeForbindes`. Se kommentaren ved `saveAndFinish()` i `js/engine/hvemErDuEngine.js`.
- **Reserve**, hvis hun har holdt pause efter Modul 4 og ikke er færdig: `(await getSidePosition("hvem-er-du"))?.svar.personlighed` og `?.svar.arenaNotat`. Det læses i det andet rum, ikke i Hvem er du.
- **`erfaring`** ligger fælles i `js/storage/brandingUdgangspunkt.js`, og brandguidens dele i `js/storage/brandingBrandguide.js`.

## Hvad Hvem er du læser fra "Sådan lyder din praksis"

Har hun været i "Sådan lyder din praksis" først, viser Hvem er du hendes ord som forslag (aldrig som krav). `hentToneOrd()` i `js/engine/hvemErDuEngine.js` læser `toneOrd` (`[{ ord, saadan, ikkeSaadan }]`) fra det rums endelige resultat: `(await getSideOutput("saadan-lyder-din-praksis"))?.data.toneOrd`. Det gør "Sådan lyder din praksis" i `saveAndFinish()` (6.6), under side-id'et `saadan-lyder-din-praksis` (= filnavnet uden `.html`).

- **4.2:** over de fem kort står en linje om, at hun allerede har fundet ud af, hvordan praksissen lyder, plus hendes ord ("Sådan lyder din praksis: rolig · varm"). Træk med samme ord får en stiplet kant (`.ord-chip--forslag`) og "(forslag)" til skærmlæsere. De er ikke valgt på forhånd.
- **4.4:** er trækket det samme som et af hendes ord, står ordets "sådan / ikke sådan" om sprog i grå skrift under felterne.
- Ord sammenlignes uden forskel på store og små bogstaver. Mangler data, eller ligner noget ikke et ord, ser 4.2 og 4.4 ud som før. Teksterne står som `fraStemme` på 4.2 og 4.4 i `js/data/hvemErDu.js`.
- Kortet på vælg rum-siden og Se også-målet hedder `saadan-lyder-din-praksis` (før 2026-12-01: `tone-of-voice`), så "✓ Gennemført" virker af sig selv, når rummet gemmer sit resultat.

## Testtilstand: manuskriptets boblenummer (?test=1)

Boblelinjen ("Boble 6 af 8") tæller de skærme, brugeren faktisk ser, og passer derfor ikke med manuskriptets numre: hver værdi i 3.4 er sin egen skærm, så 3.5 kan stå som "Boble 6". Når I tester, kan I se manuskriptets nummer sådan:

- Åbn rummet med `?test=1` i adressen, fx `hvem-er-du.html?test=1`. Så står fx "Manuskript: 3.5" eller "Manuskript: 3.4b" i et lille mærke i kortets øverste højre hjørne. Uden `?test=1` vises intet, så brugerne ser aldrig numrene.
- Kortet har altid nummeret som `data-boble="3.5"` (kan ses med browserens udviklerværktøj, F12), også uden `?test=1`.
- **Hvor det ligger**: `js/components/testTilstand.js` (`erTestTilstand()`, `manuskriptAttributter()`, `testMaerkeHtml()`). Rammen tager det valgfri `manuskriptId` i `rumRammeHtml()` (`js/components/rumRamme.js`). Udseendet står under "Testtilstand" i `css/_rum.scss`.
- **Hvor nummeret kommer fra (Hvem er du)**: `manuskriptIdFor()` i `js/engine/hvemErDuEngine.js`. Som regel er boble-id'et det samme som manuskriptets. Myterne og spørgsmålene har deres bogstav i feltet `manuskriptId` i datafilen ("1.3-etRigtigt" er "1.3b"), og gentagne bobler får et bogstav pr. nummer ("3.4-0" er "3.4a").
- **Sådan får et andet rum testtilstanden**: send `manuskriptId` med til `rumRammeHtml()`. Rum, der ikke gør det (i dag alle Visuelt udtryks rum), ser ud præcis som før.

## Idé-banken (fælles for alle rum)

En lille idé-bank, hvor brugeren kan lægge ord og tanker, hun vil huske. Den hører ikke til ét rum. Første brug: Hvem er du som behandler?

- **Lageret**: `js/storage/ideBank.js` (`hentIdeer()`, `tilfoejIde(tekst, kilde)`, `sletIde(id)`). Alle idéer ligger i én post i lageret, `ide-bank`, som `{ id, tekst, kilde, dato }`. `kilde` er side-id + boble (fx "hvem-er-du 2.4").
- **Det, brugeren ser**: `js/components/ideBank.js`.
  - `ideBankLinkHtml()`: linket "Din idé-bank (2)". Det står i rummets ramme, fordi rummet sender det med som `ekstra` til `rumRammeHtml()` (`js/components/rumRamme.js`). Rum, der ikke sender `ekstra`, ser ud som før.
  - `ideBankHintHtml(tekst)`: hint-linjen med et felt og knappen "Læg i idé-banken". Bekræftelsen er "Lagt i din idé-bank."
  - `bindIdeBank({ kilde })`: kaldes, når skærmen er tegnet. Binder linket og et evt. hint og henter det rigtige antal.
  - `aabnIdeBankPanel()`: panelet, hvor hun kan se og slette sine idéer. Kan også åbnes fra en knap andre steder (fx "Se din idé-bank" i 7.5).
- **Sådan får et andet rum idé-banken**: send `ekstra: ideBankLinkHtml()` med til `rumRammeHtml()`, sæt `ideBankHintHtml(...)` ind, hvor hintet skal stå, og kald `bindIdeBank({ kilde: "<side-id> <boble>" })` efter `app.innerHTML`. Se `renderScreen()` og `footerHtml()` i `js/engine/hvemErDuUi.js`.
- **Panelets tekster** (overskrift, "Slet", "Luk", teksten når den er tom) står i `TEKSTER` øverst i `js/components/ideBank.js`. Udseendet står under "Idé-bankens panel" i `css/_rum.scss`.

## Praktikplanen (plan/)

En intern side til teamet under praktikken (4. januar – 28. marts 2027): en ugeplan og en to-do-liste. Den hører ikke til læringshuset og bruger ikke `js/app.js` eller `css/style.css`. Den ligger på `din-uf.dk/plan/`, er ikke linket fra sitet og har `noindex`, så Google ikke viser den.

- **`plan/opgaver.js`**: den eneste fil, der skal rettes, når planen ændres. Her står personerne med deres farver og alle opgaverne (`titel`, `ejere`, `dato`, `tid`, `status`, `note`, `links`). Felterne er forklaret øverst i filen. `dato: null` sender en opgave til to-do-listen.
- **`plan/plan.js`**: tegner siden ud fra `opgaver.js` og ændrer aldrig selve opgaverne. Ugevisningen er `tegnUge()`, to-do-listen er `tegnListe()`, en opgave er `opgaveKnap()`, popup'en er `aabnDetaljer()` og personfiltret er `tegnPersoner()`.
- **`plan/plan.css`**: almindelig CSS (ikke SCSS), så siden ikke skal bygges. Farver og skrifttyper er kopieret fra `css/_colors.scss`.
- **Ugen i adressen**: `#uge-3` åbner uge 3, så man kan sende et link til en bestemt uge.
- **Hvorfor .js og ikke .json**: så siden også virker, når `plan/index.html` åbnes direkte fra computeren uden en server.
- **Status vises for alle**: "færdig" sættes i `opgaver.js`, ikke ved at klikke på siden. Siden har ingen server, der kan gemme et flueben, så alle kan se det.

## Live

Push til `main` går direkte live hos Simply (`.github/workflows/deploy.yml`). Arbejd altid på en branch (`kort-<nr>-<navn>`).
