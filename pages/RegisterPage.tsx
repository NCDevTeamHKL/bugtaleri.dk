import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/common/Button';
import Spinner from '../components/common/Spinner';

/**
 * The registration page for new users.
 */
const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Adgangskoderne er ikke ens.');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      await register(name, email, password, courseCode);
      navigate('/dashboard', { replace: true });
    } catch (err: any) {
      setError(err.message || 'Der opstod en fejl under registreringen. Prøv igen.');
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-xl mt-10">
      <h1 className="text-4xl font-extrabold text-brand-dark font-sans mb-6 text-center">Opret Bruger</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Fulde Navn</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue"
            placeholder="Dit Navn"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue"
            placeholder="din@email.dk"
          />
        </div>
        <div>
          <label htmlFor="password"className="block text-sm font-medium text-gray-700">Adgangskode</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue"
            placeholder="Mindst 6 tegn"
          />
        </div>
        <div>
          <label htmlFor="confirmPassword"className="block text-sm font-medium text-gray-700">Bekræft Adgangskode</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue"
            placeholder="Gentag adgangskode"
          />
        </div>
         <div>
          <label htmlFor="courseCode" className="block text-sm font-medium text-gray-700">
            Kursuskode <span className="text-gray-500">(Valgfri)</span>
          </label>
          <input
            id="courseCode"
            type="text"
            value={courseCode}
            onChange={(e) => setCourseCode(e.target.value)}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm bg-white text-brand-dark focus:ring-brand-blue focus:border-brand-blue"
            placeholder="Indtast hvis du har modtaget en kode"
            aria-describedby="courseCode-description"
          />
           <p className="mt-1 text-xs text-gray-500" id="courseCode-description">
            Modtaget på email efter køb (f.eks. BUG-XXXX-YYYY).
          </p>
        </div>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        
        <div className="pt-2">
          <Button type="submit" className="w-full" disabled={isLoading} variant="secondary">
            {isLoading ? <Spinner /> : 'Opret Bruger'}
          </Button>
        </div>
      </form>
      <div className="text-center mt-8 pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-600 mb-3">Har du allerede en konto?</p>
        <Link
          to="/login"
          className="inline-block px-6 py-2 border border-brand-blue text-brand-blue font-semibold rounded-full hover:bg-brand-blue hover:text-white transition-colors duration-300 text-sm"
        >
          Log ind her
        </Link>
      </div>
    </div>
  );
};

export default RegisterPage;