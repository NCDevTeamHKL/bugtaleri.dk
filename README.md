# Bugtaleri.dk - Shows, Webshop & Kurser

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

En komplet og fuldt funktionel prototype af en webplatform for den fiktive bugtaler Sine. Applikationen præsenterer hendes shows, driver en webshop med merchandise og dukker, og tilbyder onlinekurser via et personligt medlemsområde.

***

## Indholdsfortegnelse

- [Om Projektet](#om-projektet)
  - [Design & UX Filosofi](#design--ux-filosofi)
- [Core Funktioner](#core-funktioner)
  - [🎨 Præsentation & Indhold](#-præsentation--indhold)
  - [🛒 E-handel](#-e-handel)
  - [👤 Bruger- & Medlemsområde](#-bruger--medlemsområde)
- [Teknisk Stack](#teknisk-stack)
- [Kom Godt I Gang](#kom-godt-i-gang)
- [Projektstruktur](#projektstruktur)
- [Fremtidsplaner](#fremtidsplaner)
- [Licens](#licens)

## Om Projektet

Bugtaleri.dk er en "full-stack" webapplikation, hvor backend-funktionaliteten er simuleret for at skabe en komplet og interaktiv brugeroplevelse. Målet var at bygge en moderne, responsiv og brugervenlig løsning til en kunstner, der ønsker at samle hele sin forretning online.

Platformen er bygget til at være **"backend-klar"**, hvilket betyder, at den nuværende simulerede API let kan udskiftes med rigtige API-endpoints, der kommunikerer med en database, uden at frontend-koden kræver store ændringer.

### Design & UX Filosofi

Designet er styret af en centraliseret designsystem-fil (`design.ts`), der fungerer som den eneste kilde til sandhed for alle visuelle beslutninger.

- **Personlighed:** Legesyg, professionel, kreativ og imødekommende.
- **Farvepalette:** En base af lys pastelgul-grøn (`#E6F5C7`) giver en venlig og organisk fornemmelse. En klar lyserød (`#FFB6C1`) bruges som handlingsfarve, mens en dyb mørkegrå (`#2D2C2F`) sikrer læsbarhed og professionalisme.
- **Typografi:** Den afrundede og venlige skrifttype **"Baloo 2"** bruges til overskrifter for at fange den legesyge ånd, mens den rene og letlæselige **"Poppins"** bruges til alt brødtekst for et professionelt udtryk.
- **Brugeroplevelse:** Fokus er på intuitive flows, klare handlingsopfordringer (call-to-actions) og en fuldt responsiv oplevelse, der fungerer fejlfrit på tværs af mobil, tablet og desktop.

## Core Funktioner

Applikationen er rig på funktioner, der dækker alle aspekter af en moderne online forretning.

### 🎨 Præsentation & Indhold

- **Forside:** En dynamisk forside, der præsenterer udvalgte produkter, kurser og det næste ledige workshop. Inkluderer også en "Om Sine"-sektion, kundeudtalelser og et billedgalleri.
- **Shows Side:** En oversigt over de forskellige shows, Sine tilbyder (børn, voksne, walk-around, jul), med en integreret kontaktmodal til bookingforespørgsler.
- **Portfolio:** Et visuelt portfolio, der er organiseret efter årstal. Hvert årstal har sin egen galleriside med en "collage"-effekt og en fuldskærms lightbox/modal til at vise billeder og videoer.
- **Galleri:** Et interaktivt billedgalleri med en fuldskærms lightbox, der understøtter navigation med tastatur og mus samt download af billeder.
- **Cookie Banner & Privatlivspolitik:** Overholder GDPR-standarder med et cookie-banner og en dedikeret side til privatlivspolitik.
- **Fejlhåndtering:** En robust "Error Boundary" fanger uventede fejl i applikationen og viser en brugervenlig fejelside i stedet for at gå ned.

### 🛒 E-handel

- **Webshop:** En komplet webshop med produktlister og detaljesider for hvert produkt. Viser lagerstatus og håndterer "udsolgt"-scenarier.
- **Kurser & Workshops:** Sektion dedikeret til salg af både digitale onlinekurser og fysiske workshops med begrænsede pladser.
- **Booking af Workshop:** En dedikeret formular, hvor institutioner og firmaer kan sende en forespørgsel om en skræddersyet workshop.
- **Indkøbskurv:** En vedvarende indkøbskurv (gemt i `localStorage`), hvor brugere kan tilføje, fjerne og opdatere antallet af varer.
- **Checkout Flow:** En simuleret checkout-proces, der intelligent håndterer forskellige varetyper:
  - **Fysiske varer:** Kræver leveringsadresse.
  - **Digitale kurser:** Genererer en simuleret adgangskode.
  - **Workshops:** Bekræfter tilmelding.

### 👤 Bruger- & Medlemsområde

- **Brugergodkendelse:** Fuld bruger-flow med registrering og login. Brugerdata og sessioner simuleres og gemmes i `localStorage`.
- **Beskyttede Ruter:** Sider som "Dashboard" er beskyttet og kræver login for adgang.
- **Personligt Dashboard:** Efter login kan brugere se en oversigt over deres købte onlinekurser, inklusive en statuslinje for deres fremskridt.
- **Automatisk Kursusadgang:** Når en bruger køber et kursus (enten via checkout eller ved at registrere sig med en "kursuskode"), tilføjes kurset automatisk til deres dashboard.

## Teknisk Stack

Projektet er bevidst bygget med en "no-build" tilgang, hvilket betyder, at det kan køres direkte i browseren uden behov for en bundler som Webpack eller Vite.

- **Framework:** **React 19** (via CDN)
- **Sprog:** **TypeScript**
- **Styling:** **Tailwind CSS** (via CDN)
- **Routing:** **React Router** (via CDN, med `HashRouter` for kompatibilitet)
- **State Management:** **React Context API** for global state (AuthContext, CartContext).
- **API Lag:** Backend er simuleret med asynkrone funktioner, der efterligner rigtige API-kald med en forsinkelse.
- **Datapersistens:** Browserens `localStorage` bruges til at simulere en database for indkøbskurv, brugerkonti og cookie-samtykke.

## Kom Godt I Gang

Da dette projekt ikke kræver et build-step, er det meget simpelt at køre lokalt.

1.  **Download filerne**
    Download alle projektets filer til en mappe på din computer.

2.  **Start en lokal webserver**
    Åbn en terminal i projektets rodmappe og start en simpel, lokal webserver. Dette er nødvendigt for, at browserens ES Moduler kan fungere korrekt.

    -   **Hvis du har Python 3:**
        ```sh
        python -m http.server
        ```

    -   **Hvis du har Node.js (og `serve` installeret):**
        ```sh
        npx serve
        ```

3.  **Åbn i browseren**
    Åbn din browser og naviger til den adresse, som terminalen viser (f.eks. `http://localhost:8000` eller `http://localhost:3000`).

## Projektstruktur

Projektet er organiseret i en logisk mappestruktur for at sikre skalerbarhed og vedligeholdelse.

```
/
├── api/                # Simulerede API-kald
├── components/         # Genanvendelige React-komponenter (knapper, kort, layout)
├── context/            # Global state management (AuthContext, CartContext)
├── hooks/              # Brugerdefinerede React hooks (useAuth, useCart)
├── pages/              # Side-specifikke komponenter, der svarer til ruter
├── App.tsx             # Rodkomponent med routing-opsætning
├── constants.ts        # Mock-data og konstanter
├── design.ts           # Detaljeret designsystem-dokument
├── index.html          # HTML-indgangspunkt
├── index.tsx           # React app's mount-punkt
└── types.ts            # Globale TypeScript-typer og interfaces
```

## Fremtidsplaner

Dette projekt er en solid prototype. De næste skridt er skitseret i `ROADMAP.md` og inkluderer integration af en rigtig backend, en betalingsgateway og opsætning af automatiserede tests.

## Licens

Dette projekt er licenseret under MIT-licensen. Se `LICENSE`-filen for flere detaljer.

---
Copyright © 2024 Henrik Koldsø Lund, NordiCore
