import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/common/Button';
import type { Product, Course, Workshop } from '../types';

// Simuleret postnummer-til-by opslagstabel for de største byer.
const POSTNUMMER_BY_MAP: { [key: string]: string } = {
  '1000': 'København K', '1050': 'København K', '1051': 'København K', '1052': 'København K',
  '1053': 'København K', '1054': 'København K', '1055': 'København K', '1056': 'København K',
  '1057': 'København K', '1058': 'København K', '1059': 'København K', '1060': 'København K',
  '1061': 'København K', '1062': 'København K', '1063': 'København K', '1064': 'København K',
  '1065': 'København K', '1066': 'København K', '1067': 'København K', '1068': 'København K',
  '1069': 'København K', '1070': 'København K', '1071': 'København K', '1072': 'København K',
  '1073': 'København K', '1074': 'København K', '1500': 'København V', '1600': 'København V',
  '1700': 'København V', '1800': 'Frederiksberg C', '2000': 'Frederiksberg', '2100': 'København Ø',
  '2200': 'København N', '2300': 'København S', '2400': 'København NV', '2450': 'København SV',
  '2500': 'Valby', '2600': 'Glostrup', '2610': 'Rødovre', '2630': 'Taastrup', '2650': 'Hvidovre',
  '2700': 'Brønshøj', '2720': 'Vanløse', '2800': 'Kongens Lyngby', '2900': 'Hellerup',
  '3000': 'Helsingør', '3400': 'Hillerød', '4000': 'Roskilde', '4100': 'Ringsted', '4200': 'Slagelse',
  '4300': 'Holbæk', '4400': 'Kalundborg', '4600': 'Køge', '4700': 'Næstved', '4800': 'Nykøbing F',
  '5000': 'Odense C', '5200': 'Odense V', '5210': 'Odense NV', '5220': 'Odense SØ',
  '5230': 'Odense M', '5240': 'Odense NØ', '5250': 'Odense SV', '5260': 'Odense S',
  '5270': 'Odense N', '5700': 'Svendborg', '6000': 'Kolding', '6100': 'Haderslev',
  '6200': 'Aabenraa', '6400': 'Sønderborg', '6700': 'Esbjerg', '7000': 'Fredericia',
  '7100': 'Vejle', '7400': 'Herning', '7500': 'Holstebro', '7600': 'Struer', '7700': 'Thisted',
  '7800': 'Skive', '8000': 'Aarhus C', '8200': 'Aarhus N', '8210': 'Aarhus V', '8220': 'Brabrand',
  '8230': 'Åbyhøj', '8240': 'Risskov', '8250': 'Egå', '8260': 'Viby J', '8270': 'Højbjerg',
  '8600': 'Silkeborg', '8700': 'Horsens', '8800': 'Viborg', '8900': 'Randers C',
  '9000': 'Aalborg', '9200': 'Aalborg SV', '9210': 'Aalborg SØ', '9220': 'Aalborg Øst',
  '9400': 'Nørresundby', '9900': 'Frederikshavn',
};

/**
 * The checkout page, simulating the final step of a purchase.
 */
const CheckoutPage: React.FC = () => {
  const { cartItems, cartTotal, clearCart, updateQuantity, removeFromCart } = useCart();
  const { isAuthenticated, addPurchasedCourses } = useAuth();
  const navigate = useNavigate();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postnummer, setPostnummer] = useState('');
  const [by, setBy] = useState('');

  const hasPhysicalProducts = cartItems.some(item => item.type === 'physical');

  if (cartItems.length === 0 && !isProcessing) {
     navigate('/shop');
     return null;
  }
  
  const handlePostnummerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPostnummer = e.target.value.replace(/[^0-9]/g, ''); // Kun tillad tal
    if (newPostnummer.length <= 4) {
      setPostnummer(newPostnummer);
      if (newPostnummer.length === 4 && POSTNUMMER_BY_MAP[newPostnummer]) {
        setBy(POSTNUMMER_BY_MAP[newPostnummer]);
      } else {
        setBy('');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsProcessing(true);
    
    const fullAddress = `${address}\n${postnummer} ${by}`;

    const physicalItems = cartItems.filter(item => item.type === 'physical') as (Product & {quantity: number})[];
    const courses = cartItems.filter(item => item.type === 'digital') as (Course & {quantity: number})[];
    const workshops = cartItems.filter(item => item.type === 'workshop') as (Workshop & {quantity: number})[];


    // Simulate payment processing
    setTimeout(() => {
      let confirmationMessages = 'Tak for din bestilling!\n\nDin ordre er bekræftet.\n';
      
      if (physicalItems.length > 0) {
          let sineEmailBody = `Ny ordre på fysiske varer:\n\nLeveringsadresse:\n${name}\n${fullAddress}\n\nKunde email: ${email}\n\nVarer:\n`;
          physicalItems.forEach(item => {
              sineEmailBody += `- ${item.name} (x${item.quantity})\n`;
          });
          alert(`--- SIMULERING: E-mail sendt til sine@bugtaleri.dk ---\n\n${sineEmailBody}`);
      }

      if (workshops.length > 0) {
        let workshopConfirmation = '\n--- Din Workshop Tilmelding ---\n';
        workshops.forEach(item => {
            const workshopDate = new Date(item.date).toLocaleDateString('da-DK', { dateStyle: 'full' });
            workshopConfirmation += `Du er nu tilmeldt workshoppen "${item.name}" den ${workshopDate} i ${item.location}.\nEn email med praktisk information er sendt til ${email}.\n`;
        });
        confirmationMessages += workshopConfirmation;
      }
      
      if (courses.length > 0) {
          let customerCodeMessage = '\n--- Adgang til Online Kurser ---\nHer er dine adgangskoder:\n';
          const courseIds: string[] = [];
          courses.forEach(item => {
              const code = `BUG-${Date.now().toString().slice(-4)}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
              customerCodeMessage += `- ${item.name}: ${code}\n`;
              courseIds.push(item.id);
          });
          
          confirmationMessages += customerCodeMessage;
          
          if (isAuthenticated) {
              addPurchasedCourses(courseIds);
          } else {
              confirmationMessages += '\nLog ind på din konto for at se dine nye kurser.\n';
          }
      }
      
      alert(confirmationMessages);
      clearCart();
      navigate('/');
    }, 2000);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-xl max-w-4xl mx-auto">
      <h1 className="text-4xl font-extrabold text-brand-dark font-sans mb-8 text-center">Checkout</h1>
      <div className="grid md:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div>
          <h2 className="text-2xl font-bold mb-4 font-sans">Ordreoversigt</h2>
          <div className="space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center flex-grow min-w-0">
                  <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md mr-4 hidden sm:block" />
                  <div className="flex-grow min-w-0">
                    <h3 className="font-bold truncate" title={item.name}>{item.name}</h3>
                    <p className="text-sm text-gray-600">{(item.price).toLocaleString('da-DK', { style: 'currency', currency: 'DKK' })}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-2">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                    className="w-14 text-center border rounded-md p-1 bg-white text-brand-dark focus:ring-brand-primary focus:border-brand-primary"
                    aria-label={`Antal for ${item.name}`}
                  />
                  <button onClick={() => removeFromCart(item.id)} className="text-brand-red hover:opacity-75 p-1" aria-label={`Fjern ${item.name}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
           <div className="flex justify-between font-bold text-lg font-sans mt-4 pt-4 border-t">
            <span>Total</span>
            <span>{cartTotal.toLocaleString('da-DK', { style: 'currency', currency: 'DKK' })}</span>
          </div>
        </div>

        {/* Checkout Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Fulde Navn</label>
              <input type="text" id="name" name="name" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-primary focus:border-brand-primary" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" id="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-primary focus:border-brand-primary" />
            </div>
            {hasPhysicalProducts && (
              <>
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">Vejnavn og nummer</label>
                  <input type="text" id="address" name="address" required={hasPhysicalProducts} value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-primary focus:border-brand-primary" />
                </div>
                <div className="flex flex-col sm:flex-row sm:space-x-4">
                    <div className="flex-1">
                        <label htmlFor="postnummer" className="block text-sm font-medium text-gray-700">Postnummer</label>
                        <input type="text" id="postnummer" name="postnummer" required={hasPhysicalProducts} value={postnummer} onChange={handlePostnummerChange} pattern="[0-9]{4}" title="Indtast 4-cifret postnummer" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-primary focus:border-brand-primary" />
                    </div>
                    <div className="flex-1 mt-4 sm:mt-0">
                        <label htmlFor="by" className="block text-sm font-medium text-gray-700">By</label>
                        <input type="text" id="by" name="by" required={hasPhysicalProducts} value={by} onChange={(e) => setBy(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-primary focus:border-brand-primary" />
                    </div>
                </div>
              </>
            )}
            <div>
              <label htmlFor="card" className="block text-sm font-medium text-gray-700">Kortoplysninger (simuleret)</label>
              <div className="mt-1 p-3 w-full border border-gray-300 rounded-md shadow-sm bg-gray-50">
                4242 4242 4242 4242 - 12/25 - 123
              </div>
            </div>
          </div>
          <Button type="submit" className="w-full mt-8" disabled={isProcessing}>
            {isProcessing ? 'Behandler...' : 'Bekræft og Betal'}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;