import React, { useState, useEffect } from 'react';
import Button from './Button';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  showTitle: string;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, showTitle }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (showTitle) {
      setMessage(`Hej Sine,\n\nJeg er interesseret i at høre mere om booking af dit show: "${showTitle}".\n\nMed venlig hilsen,\n`);
    }
  }, [showTitle]);
  
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    // Simulate API call
    setTimeout(() => {
      setIsSending(false);
      alert(`Tak for din henvendelse, ${name}!\n\nSine vender tilbage til dig på ${email} snarest.\n\n--- SIMULERING ---\nBesked sendt:\nAng. show: ${showTitle}\nBesked: ${message}`);
      onClose();
      // Reset form for next time
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div 
        className="bg-white rounded-lg shadow-2xl p-8 max-w-lg w-full transform transition-all"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 id="contact-modal-title" className="text-3xl font-bold font-sans text-brand-dark">Kontakt & Booking</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-brand-dark text-3xl" aria-label="Luk">&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Navn</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Besked</label>
            <textarea
              id="message"
              rows={5}
              value={message}
              onChange={e => setMessage(e.target.value)}
              required
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue"
            />
          </div>
          <div className="text-right pt-4">
            <Button type="submit" disabled={isSending}>
              {isSending ? 'Sender...' : 'Send Besked'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactModal;