import { useState, useMemo } from 'react';
import { ClipboardIcon, CheckIcon, CodeBracketIcon, LightBulbIcon, CogIcon, MagnifyingGlassIcon, AdjustmentsHorizontalIcon, TagIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

interface FixSuggestionsProps {
  darkMode: boolean;
}

const fixes = [
  {
    title: 'Add Authentication Enforcement',
    description: 'Ensure public endpoints require a valid JWT or API key.',
    language: 'Python',
    category: 'Authentication',
    difficulty: 'Medium',
    code: `// Python (FastAPI)
from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/token")

async def require_auth(token: str = Depends(oauth2_scheme)):
    if token != "expected-token":
        raise HTTPException(status_code=401, detail="Invalid token")`,
    copied: false,
  },
  {
    title: 'Rate Limiting Throttling',
    description: 'Protect sensitive endpoints from brute force and automated abuse.',
    language: 'Nginx',
    category: 'Rate Limiting',
    difficulty: 'Easy',
    code: `# NGINX Example
limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/m;

server {
  location /api/login {
    limit_req zone=api_limit burst=5 nodelay;
  }
}`,
    copied: false,
  },
  {
    title: 'Input Validation',
    description: 'Sanitize and validate all user inputs to prevent injection attacks.',
    language: 'JavaScript',
    category: 'Input Validation',
    difficulty: 'Easy',
    code: `// Express.js middleware
const validateInput = (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Missing credentials' });
  }

  if (username.length > 50 || password.length < 8) {
    return res.status(400).json({ error: 'Invalid input length' });
  }

  next();
};`,
    copied: false,
  },
  {
    title: 'SQL Injection Prevention',
    description: 'Use parameterized queries to prevent SQL injection attacks.',
    language: 'Python',
    category: 'Injection',
    difficulty: 'Medium',
    code: `# Python with SQLAlchemy
from sqlalchemy import text

# Safe parameterized query
def get_user(user_id):
    query = text("SELECT * FROM users WHERE id = :user_id")
    result = db.execute(query, {"user_id": user_id})
    return result.fetchone()`,
    copied: false,
  },
  {
    title: 'CORS Configuration',
    description: 'Configure Cross-Origin Resource Sharing properly.',
    language: 'JavaScript',
    category: 'Configuration',
    difficulty: 'Easy',
    code: `// Express.js CORS setup
const cors = require('cors');

app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));`,
    copied: false,
  },
  {
    title: 'Security Headers',
    description: 'Add essential security headers to HTTP responses.',
    language: 'Nginx',
    category: 'Headers',
    difficulty: 'Easy',
    code: `# NGINX Security Headers
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header Content-Security-Policy "default-src 'self'" always;`,
    copied: false,
  },
];

export default function FixSuggestions({ darkMode }: FixSuggestionsProps) {
  const [fixList, setFixList] = useState(fixes);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const copyToClipboard = async (index: number) => {
    try {
      await navigator.clipboard.writeText(fixList[index].code);
      setFixList(fixList.map((fix, i) => i === index ? { ...fix, copied: true } : fix));
      setTimeout(() => {
        setFixList(fixList.map((fix, i) => i === index ? { ...fix, copied: false } : fix));
      }, 2000);
      toast.success('Code copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast.error('Failed to copy code');
    }
  };

  const filteredFixes = useMemo(() => {
    return fixList.filter(fix => {
      const matchesSearch = fix.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           fix.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           fix.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesLanguage = selectedLanguage === 'all' || fix.language === selectedLanguage;
      const matchesCategory = selectedCategory === 'all' || fix.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === 'all' || fix.difficulty === selectedDifficulty;

      return matchesSearch && matchesLanguage && matchesCategory && matchesDifficulty;
    });
  }, [fixList, searchTerm, selectedLanguage, selectedCategory, selectedDifficulty]);

  const languages = [...new Set(fixes.map(fix => fix.language))];
  const categories = [...new Set(fixes.map(fix => fix.category))];
  const difficulties = [...new Set(fixes.map(fix => fix.difficulty))];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-emerald-500/20 text-emerald-200';
      case 'Medium': return 'bg-amber-500/20 text-amber-200';
      case 'Hard': return 'bg-red-500/20 text-red-200';
      default: return 'bg-slate-500/20 text-slate-200';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Remediation Center
          </h2>
          <p className="mt-2 text-lg text-slate-400">Auto-generated fixes and code snippets to close security gaps</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search fixes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`pl-10 pr-4 py-2 rounded-lg border transition-colors duration-200 ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-400 focus:border-indigo-400'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-indigo-500'
              } focus:outline-none focus:ring-2 focus:ring-indigo-500/30`}
            />
          </div>
        </div>
      </header>

      {/* Filters */}
      <section className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <AdjustmentsHorizontalIcon className="h-5 w-5 text-slate-400" />
          <span className="text-sm text-slate-400">Filters:</span>
        </div>

        <select
          value={selectedLanguage}
          onChange={(e) => setSelectedLanguage(e.target.value)}
          className={`rounded-lg border px-3 py-2 text-sm transition-colors duration-200 ${
            darkMode
              ? 'bg-slate-800 border-slate-700 text-slate-200'
              : 'bg-white border-gray-300 text-gray-900'
          } focus:border-indigo-400 focus:outline-none`}
        >
          <option value="all">All Languages</option>
          {languages.map(lang => (
            <option key={lang} value={lang}>{lang}</option>
          ))}
        </select>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className={`rounded-lg border px-3 py-2 text-sm transition-colors duration-200 ${
            darkMode
              ? 'bg-slate-800 border-slate-700 text-slate-200'
              : 'bg-white border-gray-300 text-gray-900'
          } focus:border-indigo-400 focus:outline-none`}
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          className={`rounded-lg border px-3 py-2 text-sm transition-colors duration-200 ${
            darkMode
              ? 'bg-slate-800 border-slate-700 text-slate-200'
              : 'bg-white border-gray-300 text-gray-900'
          } focus:border-indigo-400 focus:outline-none`}
        >
          <option value="all">All Difficulties</option>
          {difficulties.map(diff => (
            <option key={diff} value={diff}>{diff}</option>
          ))}
        </select>

        <span className="text-sm text-slate-400 ml-auto">
          Showing {filteredFixes.length} of {fixes.length} fixes
        </span>
      </section>

      <section className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {filteredFixes.map((fix, index) => (
          <article
            key={index}
            className={`group relative overflow-hidden rounded-2xl border p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl ${
              darkMode ? 'border-slate-800 bg-slate-900/40' : 'border-gray-200 bg-white/40'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <CodeBracketIcon className="h-6 w-6 text-indigo-400" />
                  <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/20 px-2 py-1 rounded-full">
                    {fix.language}
                  </span>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getDifficultyColor(fix.difficulty)}`}>
                    {fix.difficulty}
                  </span>
                </div>
                <button
                  onClick={() => copyToClipboard(index)}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    darkMode ? 'bg-slate-800/50 hover:bg-slate-800' : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                  title="Copy to clipboard"
                >
                  {fix.copied ? (
                    <CheckIcon className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <ClipboardIcon className="h-5 w-5 text-slate-400" />
                  )}
                </button>
              </div>

              <h3 className="text-xl font-semibold text-slate-100 mb-2">{fix.title}</h3>
              <p className="text-sm text-slate-400 mb-3">{fix.description}</p>

              <div className="flex items-center gap-2 mb-4">
                <TagIcon className="h-4 w-4 text-slate-400" />
                <span className="text-xs text-slate-400">{fix.category}</span>
              </div>

              <pre className={`overflow-x-auto whitespace-pre-wrap text-xs p-4 rounded-lg border transition-colors duration-300 ${
                darkMode ? 'text-slate-300 bg-slate-800/50 border-slate-700' : 'text-gray-700 bg-gray-50 border-gray-200'
              }`}>
                {fix.code}
              </pre>

              {fix.copied && (
                <div className="mt-2 text-xs text-emerald-400 animate-pulse">
                  Copied to clipboard!
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      {filteredFixes.length === 0 && (
        <div className="text-center py-12">
          <CodeBracketIcon className="h-16 w-16 text-slate-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-200 mb-2">No fixes found</h3>
          <p className="text-slate-400">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}

      <section className={`rounded-2xl border p-6 shadow-lg transition-colors duration-300 ${
        darkMode ? 'border-slate-800 bg-slate-900/40' : 'border-gray-200 bg-white/40'
      }`}>
        <h3 className="text-xl font-semibold text-slate-100 mb-4 flex items-center gap-2">
          <LightBulbIcon className="h-6 w-6 text-amber-400" />
          Implementation Guide
        </h3>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="text-lg font-semibold text-slate-200 mb-3">Quick Wins</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                Add rate limiting to authentication endpoints
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                Implement input validation middleware
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                Use parameterized queries for database access
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-slate-200 mb-3">Advanced Steps</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <CogIcon className="h-4 w-4 text-slate-400 mt-0.5" />
                Set up API gateway with authentication
              </li>
              <li className="flex items-start gap-2">
                <CogIcon className="h-4 w-4 text-slate-400 mt-0.5" />
                Implement comprehensive logging and monitoring
              </li>
              <li className="flex items-start gap-2">
                <CogIcon className="h-4 w-4 text-slate-400 mt-0.5" />
                Add security headers and CORS policies
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className={`rounded-2xl border p-6 shadow-lg transition-colors duration-300 ${
        darkMode ? 'border-slate-800 bg-slate-900/40' : 'border-gray-200 bg-white/40'
      }`}>
        <h3 className="text-xl font-semibold text-slate-100 mb-4">Next Steps</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className={`text-center p-4 rounded-lg transition-colors duration-300 ${
            darkMode ? 'bg-slate-800/50' : 'bg-gray-50'
          }`}>
            <div className="text-2xl font-bold text-indigo-400 mb-2">1</div>
            <p className="text-sm text-slate-300">Apply critical fixes first</p>
          </div>
          <div className={`text-center p-4 rounded-lg transition-colors duration-300 ${
            darkMode ? 'bg-slate-800/50' : 'bg-gray-50'
          }`}>
            <div className="text-2xl font-bold text-indigo-400 mb-2">2</div>
            <p className="text-sm text-slate-300">Test fixes in staging</p>
          </div>
          <div className={`text-center p-4 rounded-lg transition-colors duration-300 ${
            darkMode ? 'bg-slate-800/50' : 'bg-gray-50'
          }`}>
            <div className="text-2xl font-bold text-indigo-400 mb-2">3</div>
            <p className="text-sm text-slate-300">Run scan again</p>
          </div>
          <div className={`text-center p-4 rounded-lg transition-colors duration-300 ${
            darkMode ? 'bg-slate-800/50' : 'bg-gray-50'
          }`}>
            <div className="text-2xl font-bold text-indigo-400 mb-2">4</div>
            <p className="text-sm text-slate-300">Monitor continuously</p>
          </div>
        </div>
      </section>
    </div>
  );
}
