# Roadmap

Dette dokument skitserer de fremtidige planer og mål for Bugtaleri.dk-projektet, startende fra den nuværende prototype-status.

---

## [0.1.0] - Nuværende: Fuldt Funktionel Prototype

Denne version repræsenterer den færdige, interaktive prototype. Al funktionalitet er implementeret på klient-siden med en simuleret backend.

*   **Status:** Fuldført ✅
*   **Teknologistak:**
    *   Frontend: React 19 (via CDN), TypeScript
    *   Styling: Tailwind CSS (via JIT CDN)
    *   Routing: React Router (`HashRouter`)
    *   Backend: Simuleret API-lag med `localStorage` for persistens.
*   **Hovedfunktioner:**
    *   Komplet E-handel flow (Webshop, Kurv, Checkout).
    *   Simuleret bruger-login og dashboard med kursusadgang.
    *   Dynamiske indholdssider (Shows, Portfolio, Kurser).
    *   Booking-formularer og kontakt-modals.

---

## [0.2.0] - Næste Skridt: Migration til Next.js & Backend Fundament

Målet for denne version er at migrere prototypen til en robust, "production-ready" teknologistak og etablere et reelt backend-fundament med et headless CMS.

*   **[ ] Migration til Next.js:**
    *   [ ] Oprette et nyt Next.js 14 projekt (App Router) med TypeScript og Tailwind CSS.
    *   [ ] Overføre alle eksisterende React-komponenter, sider, hooks og contexts fra prototypen til den nye Next.js-struktur.
    *   [ ] Erstatte `HashRouter` med Next.js's indbyggede fil-baserede routing.
    *   [ ] Verificere at al eksisterende funktionalitet fra prototypen virker i det nye setup.

*   **[ ] Opsætning af Strapi (Headless CMS):**
    *   [ ] Installere og konfigurere et nyt Strapi-projekt.
    *   [ ] Oprette 'Collection Types' (f.eks. Produkt, Kursus, Workshop) i Strapi i henhold til datamodellen i `TECHNICAL_SPECIFICATION.md`.
    *   [ ] Indsætte test-data for alt indhold via Strapi Admin UI.
    *   [ ] Konfigurere roller og offentlige tilladelser for API-adgang (read-only for start).

*   **[ ] Første Integration:**
    *   [ ] Opbygge en API-service i Next.js til at fetche data fra Strapi.
    *   [ ] Erstatte de simulerede API-kald (f.eks. `getProducts`, `getCourses`) med reelle API-kald til Strapi.
    *   [ ] Sider som Webshop, Kursusoversigt og Portfolio skal nu hente og vise data direkte fra Strapi.

---

## [1.0.0] - Fremtidige Planer: Fuld Integration & Lancering

*   **[ ] Fuld Backend Integration:**
    *   [ ] Implementere Strapi for alt dynamisk indhold, inklusive testimonials og galleribilleder.
    *   [ ] Opsætte en produktionsklar database (f.eks. PostgreSQL) til Strapi.

*   **[ ] Brugergodkendelse & Sikkerhed:**
    *   [ ] Integrere Strapi's indbyggede bruger-system (eller NextAuth.js) for registrering og login.
    *   [ ] Håndtere JWTs for at beskytte API-endpoints og frontend-ruter (f.eks. `/dashboard`).
    *   [ ] Opdatere dashboardet til at vise bruger-specifikke data fra Strapi (f.eks. købte kurser baseret på relationer i databasen).

*   **[ ] Betalingsgateway Integration:**
    *   [ ] Integrere Stripe for at håndtere reelle betalinger via Next.js API-ruter.
    *   [ ] Oprette webhooks til at håndtere succesfulde betalinger og automatisk opdatere brugerrettigheder i Strapi.

*   **[ ] Test og Kvalitetssikring:**
    *   [ ] Skrive enhedstests (Jest/Vitest) for kritiske komponenter og funktioner.
    *   [ ] Opsætte end-to-end tests (Cypress/Playwright) for bruger-flows som checkout og registrering.

*   **[ ] Deployment og CI/CD:**
    *   [ ] Opsætte en CI/CD-pipeline (f.eks. via Vercel og GitHub Actions).
    *   [ ] Udrulle frontend (Next.js) til Vercel.
    *   [ ] Udrulle backend (Strapi) til en passende platform (f.eks. DigitalOcean, Heroku, eller Strapi Cloud).

---

## Bemærkning om Dokumentation

Ved hver opdatering af roadmap'et skal følgende filer gennemgås for at sikre, at projektets dokumentation forbliver konsistent:

*   `README.md`
*   `TECHNICAL_SPECIFICATION.md`
*   `CHANGELOG.md`