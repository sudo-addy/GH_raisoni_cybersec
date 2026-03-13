import { useState } from 'react';
import { PlayIcon, DocumentTextIcon, KeyIcon, GlobeAltIcon, CpuChipIcon, ShieldCheckIcon, ExclamationTriangleIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

interface ScanProps {
  darkMode: boolean;
}

export default function Scan({ darkMode }: ScanProps) {
  const [baseUrl, setBaseUrl] = useState('');
  const [openApiUrl, setOpenApiUrl] = useState('');
  const [token, setToken] = useState('');
  const [scanType, setScanType] = useState('comprehensive');
  const [includeAiAttacks, setIncludeAiAttacks] = useState(true);
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle');
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');

  const scanSteps = [
    'Discovering endpoints...',
    'Testing authentication...',
    'Checking for injections...',
    'Scanning for misconfigurations...',
    'Running AI attack simulations...',
    'Generating report...'
  ];

  const startScan = () => {
    if (!baseUrl) {
      toast.error('Please enter a valid API base URL');
      return;
    }

    try {
      new URL(baseUrl);
    } catch {
      toast.error('Please enter a valid URL');
      return;
    }

    setStatus('running');
    setProgress(0);
    let stepIndex = 0;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 2;

        // Update current step based on progress
        const stepProgress = Math.floor((newProgress / 100) * scanSteps.length);
        if (stepProgress < scanSteps.length) {
          setCurrentStep(scanSteps[stepProgress]);
        }

        if (newProgress >= 100) {
          clearInterval(interval);
          setStatus('complete');
          setCurrentStep('Scan completed successfully!');
          toast.success('Security scan completed!');
          return 100;
        }
        return newProgress;
      });
    }, 150);
  };

  const resetScan = () => {
    setStatus('idle');
    setProgress(0);
    setCurrentStep('');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Start a Security Scan
          </h2>
          <p className="mt-2 text-lg text-slate-400">Configure and launch an automated API vulnerability assessment</p>
        </div>

        {status === 'complete' && (
          <button
            onClick={resetScan}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
              darkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
            }`}
          >
            New Scan
          </button>
        )}
      </header>

      <section className={`mx-auto max-w-2xl rounded-2xl border p-8 shadow-lg transition-colors duration-300 ${
        darkMode ? 'border-slate-800 bg-slate-900/40' : 'border-gray-200 bg-white/40'
      }`}>
        <form className="space-y-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <GlobeAltIcon className="h-5 w-5" />
              API Base URL *
            </label>
            <input
              value={baseUrl}
              type="url"
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://api.example.com"
              className={`w-full rounded-lg border px-4 py-3 transition-all duration-200 ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-400 focus:border-indigo-400'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-indigo-500'
              } focus:outline-none focus:ring-2 focus:ring-indigo-500/30`}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <DocumentTextIcon className="h-5 w-5" />
              OpenAPI / Swagger URL (optional)
            </label>
            <input
              value={openApiUrl}
              type="url"
              onChange={(e) => setOpenApiUrl(e.target.value)}
              placeholder="https://api.example.com/swagger.json"
              className={`w-full rounded-lg border px-4 py-3 transition-all duration-200 ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-400 focus:border-indigo-400'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-indigo-500'
              } focus:outline-none focus:ring-2 focus:ring-indigo-500/30`}
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <KeyIcon className="h-5 w-5" />
              Bearer Token (optional)
            </label>
            <input
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              className={`w-full rounded-lg border px-4 py-3 transition-all duration-200 ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-400 focus:border-indigo-400'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-indigo-500'
              } focus:outline-none focus:ring-2 focus:ring-indigo-500/30`}
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <ShieldCheckIcon className="h-5 w-5" />
              Scan Type
            </label>
            <select
              value={scanType}
              onChange={(e) => setScanType(e.target.value)}
              className={`w-full rounded-lg border px-4 py-3 transition-all duration-200 ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-100 focus:border-indigo-400'
                  : 'bg-white border-gray-300 text-gray-900 focus:border-indigo-500'
              } focus:outline-none focus:ring-2 focus:ring-indigo-500/30`}
            >
              <option value="quick">Quick Scan (5-10 min)</option>
              <option value="comprehensive">Comprehensive (15-30 min)</option>
              <option value="deep">Deep Analysis (45-60 min)</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <input
              id="ai-attacks"
              type="checkbox"
              checked={includeAiAttacks}
              onChange={(e) => setIncludeAiAttacks(e.target.checked)}
              className="rounded border-slate-700 bg-slate-800 text-indigo-400 focus:ring-indigo-500"
            />
            <label htmlFor="ai-attacks" className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <CpuChipIcon className="h-4 w-4" />
              Include AI-powered attack simulations
            </label>
          </div>

          {status === 'running' && (
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-slate-400">
                <span>{currentStep}</span>
                <span>{progress}%</span>
              </div>
              <div className={`w-full rounded-full h-3 transition-colors duration-300 ${
                darkMode ? 'bg-slate-700' : 'bg-gray-200'
              }`}>
                <div
                  className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <ClockIcon className="h-4 w-4" />
                <span>Estimated time remaining: {Math.max(0, Math.ceil((100 - progress) / 2))} seconds</span>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-400">
              <p>Estimated scan time: {
                scanType === 'quick' ? '5-10 min' :
                scanType === 'comprehensive' ? '15-30 min' : '45-60 min'
              }</p>
              <p>AI-powered attack simulation {includeAiAttacks ? 'included' : 'excluded'}</p>
            </div>
            <button
              type="button"
              onClick={startScan}
              disabled={status === 'running' || !baseUrl}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:from-indigo-400 hover:to-cyan-300 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
            >
              <PlayIcon className="h-5 w-5" />
              {status === 'running' ? 'Scanning...' : 'Start Scan'}
            </button>
          </div>

          {status === 'complete' && (
            <div className={`rounded-lg border px-4 py-3 text-sm animate-pulse transition-colors duration-300 ${
              darkMode ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-200' : 'border-emerald-200 bg-emerald-50 text-emerald-700'
            }`}>
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="h-5 w-5" />
                <span>✅ Scan complete! View results on the dashboard or report page.</span>
              </div>
            </div>
          )}
        </form>
      </section>

      <section className={`mx-auto max-w-4xl rounded-2xl border p-6 shadow-lg transition-colors duration-300 ${
        darkMode ? 'border-slate-800 bg-slate-900/40' : 'border-gray-200 bg-white/40'
      }`}>
        <h3 className="text-xl font-semibold text-slate-100 mb-4">Scan Features</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className={`flex items-start gap-3 p-4 rounded-lg transition-colors duration-300 ${
            darkMode ? 'bg-slate-800/50' : 'bg-gray-50'
          }`}>
            <div className="h-10 w-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
              <GlobeAltIcon className="h-6 w-6 text-indigo-400" />
            </div>
            <div>
              <h4 className="font-medium text-slate-200">Endpoint Discovery</h4>
              <p className="text-sm text-slate-400">Automatically find all API endpoints</p>
            </div>
          </div>
          <div className={`flex items-start gap-3 p-4 rounded-lg transition-colors duration-300 ${
            darkMode ? 'bg-slate-800/50' : 'bg-gray-50'
          }`}>
            <div className="h-10 w-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
              <KeyIcon className="h-6 w-6 text-cyan-400" />
            </div>
            <div>
              <h4 className="font-medium text-slate-200">Auth Testing</h4>
              <p className="text-sm text-slate-400">Verify authentication mechanisms</p>
            </div>
          </div>
          <div className={`flex items-start gap-3 p-4 rounded-lg transition-colors duration-300 ${
            darkMode ? 'bg-slate-800/50' : 'bg-gray-50'
          }`}>
            <div className="h-10 w-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <PlayIcon className="h-6 w-6 text-emerald-400" />
            </div>
            <div>
              <h4 className="font-medium text-slate-200">Attack Simulation</h4>
              <p className="text-sm text-slate-400">AI-driven vulnerability testing</p>
            </div>
          </div>
          <div className={`flex items-start gap-3 p-4 rounded-lg transition-colors duration-300 ${
            darkMode ? 'bg-slate-800/50' : 'bg-gray-50'
          }`}>
            <div className="h-10 w-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <ExclamationTriangleIcon className="h-6 w-6 text-amber-400" />
            </div>
            <div>
              <h4 className="font-medium text-slate-200">Risk Assessment</h4>
              <p className="text-sm text-slate-400">Comprehensive risk scoring</p>
            </div>
          </div>
          <div className={`flex items-start gap-3 p-4 rounded-lg transition-colors duration-300 ${
            darkMode ? 'bg-slate-800/50' : 'bg-gray-50'
          }`}>
            <div className="h-10 w-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <CpuChipIcon className="h-6 w-6 text-purple-400" />
            </div>
            <div>
              <h4 className="font-medium text-slate-200">AI Analysis</h4>
              <p className="text-sm text-slate-400">Machine learning insights</p>
            </div>
          </div>
          <div className={`flex items-start gap-3 p-4 rounded-lg transition-colors duration-300 ${
            darkMode ? 'bg-slate-800/50' : 'bg-gray-50'
          }`}>
            <div className="h-10 w-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <DocumentTextIcon className="h-6 w-6 text-green-400" />
            </div>
            <div>
              <h4 className="font-medium text-slate-200">Auto Reports</h4>
              <p className="text-sm text-slate-400">Generated remediation guides</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
