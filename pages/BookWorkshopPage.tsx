import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

/**
 * Page for institutions to book a private, custom workshop.
 */
const BookWorkshopPage: React.FC = () => {
  const [institutionName, setInstitutionName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    
    // Simulate API call to a booking endpoint
    setTimeout(() => {
        const emailBody = `
            Ny workshop-forespørgsel:
            --------------------------------
            Institution: ${institutionName}
            Kontaktperson: ${contactName}
            Email: ${email}
            Ønsket Dato: ${date}
            Lokation: ${location}
            Beskrivelse:
            ${description}
            --------------------------------
        `;
        alert(`--- SIMULERING: E-mail sendt til sine@bugtaleri.dk ---\n${emailBody}`);

        setIsSending(false);
        setIsSent(true);
    }, 1500);
  };

  if (isSent) {
    return (
        <div className="max-w-2xl mx-auto text-center bg-white p-12 rounded-lg shadow-xl">
            <svg className="w-16 h-16 mx-auto text-brand-green mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h1 className="text-3xl font-bold font-sans text-brand-dark mb-4">Tak for din forespørgsel!</h1>
            <p className="text-gray-600 mb-8">
                Din anmodning om en workshop er modtaget. Sine ser på detaljerne og vender tilbage til dig på <span className="font-semibold">{email}</span> hurtigst muligt for at drøfte mulighederne.
            </p>
            <div className="flex justify-center space-x-4">
                <Link to="/courses">
                    <Button variant="secondary">Tilbage til Kurser</Button>
                </Link>
                <Link to="/">
                    <Button>Gå til Forsiden</Button>
                </Link>
            </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-xl">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-brand-dark font-sans mb-4">Book en Workshop</h1>
            <p className="text-lg text-gray-700">
                Udfyld formularen nedenfor med jeres ønsker, så sammensætter vi den perfekte workshop til jer.
            </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label htmlFor="institutionName" className="block text-sm font-medium text-gray-700">Navn på institution/firma</label>
                <input type="text" id="institutionName" value={institutionName} onChange={e => setInstitutionName(e.target.value)} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="contactName" className="block text-sm font-medium text-gray-700">Kontaktperson</label>
                    <input type="text" id="contactName" value={contactName} onChange={e => setContactName(e.target.value)} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                    <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue" />
                </div>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700">Ønsket dato</label>
                    <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue" />
                </div>
                 <div>
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700">Adresse for workshop</label>
                    <input type="text" id="location" value={location} onChange={e => setLocation(e.target.value)} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue" placeholder="Fx. 'Vores skole' eller vejnavn" />
                </div>
            </div>
            <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Beskrivelse af ønsker</label>
                <textarea id="description" rows={5} value={description} onChange={e => setDescription(e.target.value)} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue" placeholder="Fortæl os om jeres arrangement, antal deltagere, aldersgruppe og eventuelle specifikke ønsker..."></textarea>
            </div>
            <div className="text-center pt-4">
                <Button type="submit" disabled={isSending} className="w-full md:w-auto">
                {isSending ? 'Sender forespørgsel...' : 'Send Forespørgsel'}
                </Button>
            </div>
        </form>
    </div>
  );
};

export default BookWorkshopPage;