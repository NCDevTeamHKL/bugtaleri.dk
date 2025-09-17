# Teknisk Specifikation: Bugtaleri.dk (Prototype v0.1)

Dette dokument fungerer som den tekniske blueprint for den nuværende prototype af Bugtaleri.dk. Det beskriver den nuværende teknologistak, datamodel, komponentstruktur og filorganisering.

---

## 1. Teknologistak (Nuværende Prototype)

Denne prototype er bygget med en **"no-build"** tilgang, hvilket betyder, at den kan køres direkte i en browser uden behov for en bundler som Webpack eller Vite. Al funktionalitet er implementeret på klient-siden.

- **Framework:** **React 19** (indlæst via CDN).
- **Sprog:** **TypeScript**.
- **Styling:** **Tailwind CSS** (via JIT CDN).
- **Routing:** **React Router** (indlæst via CDN, bruger `HashRouter` for serverløs kompatibilitet).
- **State Management:** **React Context API** (`AuthContext` for brugergodkendelse, `CartContext` for indkøbskurv).
- **API Lag:** Backend-funktionalitet er **simuleret** med asynkrone funktioner, der efterligner API-kald med en forsinkelse (`setTimeout`). Der er ingen reel backend-server.
- **Datapersistens:** Browserens **`localStorage`** bruges til at simulere en database for indkøbskurv, brugerkonti og cookie-samtykke.

---

## 2. Datamodel

Datastrukturerne er defineret i `types.ts`.

#### **Produkt (Product)**
- `id` (string)
- `name` (string)
- `description` (string)
- `price` (number)
- `imageUrl` (string)
- `category` (string)
- `stock` (number)
- `type` ('physical')

#### **Online Kursus (Course)**
- `id` (string)
- `name` (string)
- `description` (string)
- `longDescription` (string)
- `price` (number)
- `imageUrl` (string)
- `videoCount` (number)
- `durationHours` (number)
- `type` ('digital')

#### **Workshop**
- `id` (string)
- `name` (string)
- `description` (string)
- `longDescription` (string)
- `price` (number)
- `imageUrl` (string)
- `date` (string, ISO 8601)
- `location` (string)
- `spotsAvailable` (number)
- `type` ('workshop')

#### **Bruger (User)**
- `id` (string)
- `name` (string)
- `email` (string)
- `courseProgress` (Array af `{ courseId: string; progress: number }`)

#### **Udtalelse (Testimonial)**
- `quote` (string)
- `author` (string)
- `relation` (string)
- `sourceUrl` (string, valgfri)

#### **Portfolio Element (PortfolioItem)**
- `id` (string)
- `type` ('image' | 'video')
- `title` (string)
- `description` (string)
- `imageUrl` (string)
- `videoUrl` (string, valgfri)
- `year` (number)

#### **Booking-data (Ikke-typebestemt)**
Disse data indsamles via formularer, men har ikke en dedikeret type i `types.ts`.

- **Show Booking (fra `ContactModal.tsx`):**
  - `name` (string)
  - `email` (string)
  - `message` (string)
  - `showTitle` (string, fra kontekst)

- **Workshop Forespørgsel (fra `BookWorkshopPage.tsx`):**
  - `institutionName` (string)
  - `contactName` (string)
  - `email` (string)
  - `date` (string)
  - `location` (string)
  - `description` (string)

---

## 3. Komponent-liste

En oversigt over genanvendelige React-komponenter.

- **Layout (`components/layout/`):**
  - `Header.tsx`: Navigation, logo, sociale ikoner, bruger/kurv-ikoner.
  - `Footer.tsx`: Sidens bund med links og information.
  - `Layout.tsx`: Wrapper-komponent, der inkluderer Header og Footer.
- **Common / Fælles (`components/common/`):**
  - `Button.tsx`: Genanvendelig knap med flere varianter.
  - `Spinner.tsx`: Indlæsningsindikator.
  - `CookieBanner.tsx`: Banner til cookie-samtykke.
  - `ContactModal.tsx`: Modal til booking af shows.
  - `PortfolioModal.tsx`: Fuldskærms-modal til visning af portfolio-elementer.
  - `Gallery.tsx`: Gitter-visning af billeder med lightbox-funktionalitet.
  - `Testimonials.tsx`: Automatisk scrollende sektion for udtalelser.
  - `ErrorBoundary.tsx`: Fanger og håndterer JavaScript-fejl i applikationen.
- **Shop (`components/shop/`):**
  - `ProductCard.tsx`: Viser et enkelt produkt i en liste.
  - `ProductList.tsx`: Gitter til at vise flere `ProductCard`.
- **Kurser & Workshops (`components/courses/`):**
  - `CourseCard.tsx`: Viser et enkelt kursus i en liste.
  - `CourseList.tsx`: Gitter til at vise `CourseCard`.
  - `WorkshopCard.tsx`: Viser en enkelt workshop i en liste.
  - `WorkshopList.tsx`: Gitter til at vise `WorkshopCard`.
- **Godkendelse (`components/auth/`):**
  - `ProtectedRoute.tsx`: Komponent der beskytter ruter og kræver login.

---

## 4. Fil-struktur

Projektet er organiseret i en logisk mappestruktur for at sikre skalerbarhed og vedligeholdelse.

```
/
├── api/                # Simulerede API-kald
│   ├── authApi.ts
│   ├── courseApi.ts
│   └── productApi.ts
├── components/         # Genanvendelige React-komponenter
│   ├── auth/
│   ├── common/
│   ├── courses/
│   ├── layout/
│   └── shop/
├── context/            # Global state management (React Context)
│   ├── AuthContext.tsx
│   └── CartContext.tsx
├── hooks/              # Brugerdefinerede React hooks
│   ├── useAuth.tsx
│   └── useCart.tsx
├── pages/              # Side-specifikke komponenter (svarer til ruter)
│   ├── ...
├── App.tsx             # Rodkomponent med routing-opsætning
├── constants.ts        # Mock-data og konstanter
├── design.ts           # Detaljeret designsystem-dokument
├── index.html          # HTML-indgangspunkt for applikationen
├── index.tsx           # React app's mount-punkt
├── types.ts            # Globale TypeScript-typer og interfaces
├── metadata.json
├── README.md
├── ROADMAP.md
└── ... (andre dokumentationsfiler)
```

---

## 5. Miljøvariabler

Den nuværende prototype-version **kræver ingen miljøvariabler** (`.env`-fil) for at køre. Al konfiguration og data er hardkodet i `constants.ts` eller håndteres lokalt i browseren.

Fremtidige versioner, der integrerer med en reel backend (som Strapi) og betalingsgateway (som Stripe), vil kræve miljøvariabler som `STRAPI_API_URL` og `STRIPE_PUBLIC_KEY`.
