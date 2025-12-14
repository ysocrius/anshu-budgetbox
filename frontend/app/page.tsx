/**
 * Login Page Component
 * Hardcoded authentication for demo purposes
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const DEMO_EMAIL = 'hire-me@anshumat.org';
const DEMO_PASSWORD = 'HireMe@2025!';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Hardcoded authentication
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      // Store auth in localStorage
      localStorage.setItem('budgetbox_auth', 'true');
      localStorage.setItem('budgetbox_user', email);

      // Redirect to dashboard
      router.push('/dashboard');
    } else {
      setError('Invalid credentials. Use demo credentials: hire-me@anshumat.org / HireMe@2025!');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            💰 BudgetBox
          </h1>
          <p className="text-sm text-gray-600">
            Anshumat Foundation | Educate. Employ. Empower.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Offline-First Personal Budgeting App
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="hire-me@anshumat.org"
              required
              aria-label="Email address"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter password"
              required
              aria-label="Password"
            />
          </div>

          {error && (
            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded" role="alert">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Login"
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Demo Credentials Hint */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-800 font-medium mb-2">Demo Credentials:</p>
          <p className="text-xs text-blue-700">
            <strong>Email:</strong> hire-me@anshumat.org<br />
            <strong>Password:</strong> HireMe@2025!
          </p>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            Built for <strong>Anshumat Foundation</strong><br />
            #DigitalForAll Initiative
          </p>
        </div>
      </div>
    </div>
  );
}
