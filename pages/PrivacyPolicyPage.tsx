import React from 'react';

/**
 * A page displaying the site's privacy policy.
 */
const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-xl max-w-4xl mx-auto">
      <h1 className="text-4xl font-extrabold text-brand-dark font-sans mb-6">Privatlivspolitik</h1>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p><strong>Sidst opdateret: 15. juli 2024</strong></p>
        
        <h2 className="text-2xl font-bold pt-4 font-sans">1. Introduktion</h2>
        <p>Denne privatlivspolitik beskriver, hvordan Bugtaleri.dk ("vi", "os", "vores") indsamler, bruger og beskytter dine personlige oplysninger, når du bruger vores hjemmeside og tjenester.</p>
        
        <h2 className="text-2xl font-bold pt-4 font-sans">2. Hvilke data indsamler vi?</h2>
        <p>Vi kan indsamle følgende typer af oplysninger:</p>
        <ul className="list-disc list-inside ml-4">
          <li><strong>Personlige identifikationsoplysninger:</strong> Navn, email-adresse, leveringsadresse osv., når du foretager et køb eller opretter en konto.</li>
          <li><strong>Betalingsoplysninger:</strong> Oplysninger om dit betalingskort behandles sikkert af vores betalingsudbyder (f.eks. Stripe) og gemmes ikke på vores servere.</li>
          <li><strong>Browser- og brugsdata:</strong> Anonyme data om, hvordan du interagerer med vores hjemmeside, indsamlet via cookies.</li>
        </ul>
        
        <h2 className="text-2xl font-bold pt-4 font-sans">3. Hvordan bruger vi dine data?</h2>
        <p>Dine data bruges til at:</p>
        <ul className="list-disc list-inside ml-4">
          <li>Behandle og levere dine ordrer.</li>
          <li>Administrere din konto og give adgang til onlinekurser.</li>
          <li>Forbedre vores hjemmeside og tjenester.</li>
          <li>Overholde juridiske forpligtelser.</li>
        </ul>
        
        <h2 className="text-2xl font-bold pt-4 font-sans">4. Dine rettigheder (GDPR)</h2>
        <p>Du har ret til at anmode om adgang til, rettelse af, eller sletning af dine personlige data. Du kan også gøre indsigelse mod behandlingen af dine data. Kontakt os på kontakt@bugtaleri.dk for at udøve dine rettigheder.</p>
        
        <h2 className="text-2xl font-bold pt-4 font-sans">5. Cookies</h2>
        <p>Vi bruger cookies til at forbedre funktionaliteten på vores side. Du kan administrere dine cookie-indstillinger i din browser. Se vores cookie-samtykkebanner for mere information.</p>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;