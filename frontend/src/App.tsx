import { Link, Route, Routes } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { MoonIcon, SunIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import Dashboard from './pages/Dashboard';
import Scan from './pages/Scan';
import Report from './pages/Report';
import FixSuggestions from './pages/FixSuggestions';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-gray-50 text-gray-900'}`}>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: darkMode ? '#1e293b' : '#ffffff',
            color: darkMode ? '#f1f5f9' : '#1e293b',
            border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          },
        }}
      />

      <header className={`border-b transition-colors duration-300 ${darkMode ? 'border-slate-800 bg-slate-900/70 backdrop-blur' : 'border-gray-200 bg-white/70 backdrop-blur'}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className={`h-10 w-10 rounded-xl bg-gradient-to-br shadow-md transition-all duration-300 ${darkMode ? 'from-indigo-500 to-cyan-400' : 'from-indigo-600 to-cyan-500'}`} />
            <div>
              <h1 className="text-lg font-semibold">API Security Scanner</h1>
              <p className="text-xs text-slate-400">AI-Powered • Real-Time • Enterprise</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-3 text-sm">
            <Link className={`rounded-md px-3 py-2 transition-colors duration-200 ${darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-gray-700 hover:bg-gray-100'}`} to="/">
              Dashboard
            </Link>
            <Link className={`rounded-md px-3 py-2 transition-colors duration-200 ${darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-gray-700 hover:bg-gray-100'}`} to="/scan">
              Scan
            </Link>
            <Link className={`rounded-md px-3 py-2 transition-colors duration-200 ${darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-gray-700 hover:bg-gray-100'}`} to="/report">
              Report
            </Link>
            <Link className={`rounded-md px-3 py-2 transition-colors duration-200 ${darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-gray-700 hover:bg-gray-100'}`} to="/fix">
              Fixes
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors duration-200 ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg md:hidden transition-colors duration-200 ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}
            >
              {mobileMenuOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-t transition-colors duration-300 ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-gray-200 bg-white'}`}>
            <nav className="flex flex-col px-4 py-2 space-y-1">
              <Link
                className={`rounded-md px-3 py-2 text-sm transition-colors duration-200 ${darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-gray-700 hover:bg-gray-100'}`}
                to="/"
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                className={`rounded-md px-3 py-2 text-sm transition-colors duration-200 ${darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-gray-700 hover:bg-gray-100'}`}
                to="/scan"
                onClick={() => setMobileMenuOpen(false)}
              >
                Scan
              </Link>
              <Link
                className={`rounded-md px-3 py-2 text-sm transition-colors duration-200 ${darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-gray-700 hover:bg-gray-100'}`}
                to="/report"
                onClick={() => setMobileMenuOpen(false)}
              >
                Report
              </Link>
              <Link
                className={`rounded-md px-3 py-2 text-sm transition-colors duration-200 ${darkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-gray-700 hover:bg-gray-100'}`}
                to="/fix"
                onClick={() => setMobileMenuOpen(false)}
              >
                Fixes
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Dashboard darkMode={darkMode} />} />
          <Route path="/scan" element={<Scan darkMode={darkMode} />} />
          <Route path="/report" element={<Report darkMode={darkMode} />} />
          <Route path="/fix" element={<FixSuggestions darkMode={darkMode} />} />
        </Routes>
      </main>

      <footer className={`border-t transition-colors duration-300 ${darkMode ? 'border-slate-800 bg-slate-900/70' : 'border-gray-200 bg-white/70'} py-4`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 text-xs text-slate-500">
          <span>Built for API Security Scanning · Powered by AI Attack Simulation</span>
          <span>© {new Date().getFullYear()} Enterprise Security Suite</span>
        </div>
      </footer>
    </div>
  );
}
