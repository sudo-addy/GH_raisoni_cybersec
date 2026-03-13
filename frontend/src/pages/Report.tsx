import { useState, useMemo } from 'react';
import { FunnelIcon, ChevronDownIcon, ChevronUpIcon, ExclamationTriangleIcon, ShieldCheckIcon, MagnifyingGlassIcon, DocumentArrowDownIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

interface ReportProps {
  darkMode: boolean;
}

const EXAMPLE_EVIDENCE = `GET /api/admin/users 200
{
  "users": [
    {"id": 1, "email": "admin@example.com"}
  ]
}`;

const vulnerabilities = [
  {
    id: 1,
    endpoint: '/api/admin/users',
    type: 'Missing Authentication',
    severity: 'Critical',
    description: 'Returns sensitive information without requiring authentication.',
    evidence: EXAMPLE_EVIDENCE,
    recommendation: 'Require authentication and enforce role-based access control for admin endpoints.',
    expanded: false,
    tags: ['authentication', 'authorization', 'admin'],
    cwe: 'CWE-306',
    owasp: 'A01:2021-Broken Access Control',
  },
  {
    id: 2,
    endpoint: '/api/login',
    type: 'Missing Rate Limiting',
    severity: 'High',
    description: 'Allows unlimited requests and can be abused for brute-force attacks.',
    evidence: 'Completed 250 requests in 30 seconds without a 429 response.',
    recommendation: 'Implement rate limiting (e.g., 10 requests/minute) and adaptive throttling for login endpoints.',
    expanded: false,
    tags: ['rate-limiting', 'dos', 'brute-force'],
    cwe: 'CWE-307',
    owasp: 'A03:2021-Injection',
  },
  {
    id: 3,
    endpoint: '/api/user/profile',
    type: 'Sensitive Data Exposure',
    severity: 'Medium',
    description: 'Exposes internal server details in error responses.',
    evidence: 'Error response includes stack trace with internal paths.',
    recommendation: 'Configure error handling to return generic messages and avoid exposing sensitive information.',
    expanded: false,
    tags: ['information-disclosure', 'error-handling'],
    cwe: 'CWE-209',
    owasp: 'A04:2021-Insecure Design',
  },
  {
    id: 4,
    endpoint: '/api/search',
    type: 'SQL Injection',
    severity: 'Critical',
    description: 'User input is not properly sanitized, allowing SQL injection attacks.',
    evidence: 'Payload: \' OR \'1\'=\'1 successfully bypassed authentication.',
    recommendation: 'Use parameterized queries and input validation. Implement prepared statements.',
    expanded: false,
    tags: ['injection', 'sql', 'sanitization'],
    cwe: 'CWE-89',
    owasp: 'A03:2021-Injection',
  },
  {
    id: 5,
    endpoint: '/api/upload',
    type: 'File Upload Vulnerability',
    severity: 'High',
    description: 'Allows unrestricted file uploads without proper validation.',
    evidence: 'Successfully uploaded .php file to /uploads/ directory.',
    recommendation: 'Implement file type validation, size limits, and store uploads outside web root.',
    expanded: false,
    tags: ['file-upload', 'validation', 'rce'],
    cwe: 'CWE-434',
    owasp: 'A01:2021-Broken Access Control',
  },
];

export default function Report({ darkMode }: ReportProps) {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('severity');
  const [vulns, setVulns] = useState(vulnerabilities);

  const toggleExpanded = (id: number) => {
    setVulns(vulns.map(v => v.id === id ? { ...v, expanded: !v.expanded } : v));
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(filteredVulns, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `security-report-${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();

    toast.success('Report exported successfully!');
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-500/20 text-red-200 border-red-500/30';
      case 'High': return 'bg-amber-500/20 text-amber-200 border-amber-500/30';
      case 'Medium': return 'bg-yellow-500/20 text-yellow-200 border-yellow-500/30';
      default: return 'bg-slate-500/20 text-slate-200 border-slate-500/30';
    }
  };

  const getSeverityWeight = (severity: string) => {
    switch (severity) {
      case 'Critical': return 4;
      case 'High': return 3;
      case 'Medium': return 2;
      default: return 1;
    }
  };

  const filteredVulns = useMemo(() => {
    let filtered = vulns;

    // Filter by severity
    if (filter !== 'all') {
      filtered = filtered.filter(v => v.severity.toLowerCase() === filter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(v =>
        v.endpoint.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'severity') {
        return getSeverityWeight(b.severity) - getSeverityWeight(a.severity);
      } else if (sortBy === 'endpoint') {
        return a.endpoint.localeCompare(b.endpoint);
      } else if (sortBy === 'type') {
        return a.type.localeCompare(b.type);
      }
      return 0;
    });

    return filtered;
  }, [vulns, filter, searchTerm, sortBy]);

  const severityCounts = useMemo(() => {
    return {
      critical: vulns.filter(v => v.severity === 'Critical').length,
      high: vulns.filter(v => v.severity === 'High').length,
      medium: vulns.filter(v => v.severity === 'Medium').length,
      total: vulns.length,
    };
  }, [vulns]);

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Security Report
          </h2>
          <p className="mt-2 text-lg text-slate-400">Detailed analysis of discovered vulnerabilities</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search vulnerabilities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`pl-10 pr-4 py-2 rounded-lg border transition-colors duration-200 ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-400 focus:border-indigo-400'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-indigo-500'
              } focus:outline-none focus:ring-2 focus:ring-indigo-500/30`}
            />
          </div>

          <button
            onClick={handleExport}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
              darkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
            }`}
          >
            <DocumentArrowDownIcon className="h-4 w-4" />
            Export
          </button>
        </div>
      </header>

      {/* Summary Stats */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className={`rounded-lg border p-4 transition-colors duration-300 ${
          darkMode ? 'border-slate-800 bg-slate-900/40' : 'border-gray-200 bg-white/40'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Total Findings</p>
              <p className="text-2xl font-bold text-slate-100">{severityCounts.total}</p>
            </div>
            <ExclamationTriangleIcon className="h-8 w-8 text-slate-400" />
          </div>
        </div>
        <div className={`rounded-lg border p-4 transition-colors duration-300 ${
          darkMode ? 'border-red-500/30 bg-red-500/10' : 'border-red-200 bg-red-50'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-400">Critical</p>
              <p className="text-2xl font-bold text-red-200">{severityCounts.critical}</p>
            </div>
            <div className="w-3 h-3 rounded-full bg-red-500" />
          </div>
        </div>
        <div className={`rounded-lg border p-4 transition-colors duration-300 ${
          darkMode ? 'border-amber-500/30 bg-amber-500/10' : 'border-amber-200 bg-amber-50'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-amber-400">High</p>
              <p className="text-2xl font-bold text-amber-200">{severityCounts.high}</p>
            </div>
            <div className="w-3 h-3 rounded-full bg-amber-500" />
          </div>
        </div>
        <div className={`rounded-lg border p-4 transition-colors duration-300 ${
          darkMode ? 'border-yellow-500/30 bg-yellow-500/10' : 'border-yellow-200 bg-yellow-50'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-400">Medium</p>
              <p className="text-2xl font-bold text-yellow-200">{severityCounts.medium}</p>
            </div>
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <FunnelIcon className="h-5 w-5 text-slate-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className={`rounded-lg border px-3 py-2 text-sm transition-colors duration-200 ${
              darkMode
                ? 'bg-slate-800 border-slate-700 text-slate-200'
                : 'bg-white border-gray-300 text-gray-900'
            } focus:border-indigo-400 focus:outline-none`}
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={`rounded-lg border px-3 py-2 text-sm transition-colors duration-200 ${
              darkMode
                ? 'bg-slate-800 border-slate-700 text-slate-200'
                : 'bg-white border-gray-300 text-gray-900'
            } focus:border-indigo-400 focus:outline-none`}
          >
            <option value="severity">Sort by Severity</option>
            <option value="endpoint">Sort by Endpoint</option>
            <option value="type">Sort by Type</option>
          </select>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-400">
          <AdjustmentsHorizontalIcon className="h-4 w-4" />
          <span>Showing {filteredVulns.length} of {vulns.length} vulnerabilities</span>
        </div>
      </section>

      {/* Vulnerabilities List */}
      <section className="space-y-4">
        {filteredVulns.map((vuln) => (
          <article
            key={vuln.id}
            className={`rounded-2xl border p-6 shadow-lg transition-all duration-300 hover:shadow-xl ${
              darkMode ? 'bg-slate-900/40' : 'bg-white/40'
            } ${getSeverityColor(vuln.severity)}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-semibold text-slate-100">{vuln.type}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(vuln.severity)}`}>
                    {vuln.severity}
                  </span>
                  <span className="px-2 py-1 rounded text-xs bg-slate-700 text-slate-300">
                    {vuln.cwe}
                  </span>
                </div>
                <p className="text-slate-300 mb-2 font-mono text-sm">{vuln.endpoint}</p>
                <p className="text-sm text-slate-400 mb-3">{vuln.description}</p>
                <div className="flex flex-wrap gap-2">
                  {vuln.tags.map((tag, index) => (
                    <span
                      key={index}
                      className={`px-2 py-1 rounded text-xs ${
                        darkMode ? 'bg-slate-700 text-slate-300' : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => toggleExpanded(vuln.id)}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  darkMode ? 'bg-slate-800/50 hover:bg-slate-800' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {vuln.expanded ? <ChevronUpIcon className="h-5 w-5" /> : <ChevronDownIcon className="h-5 w-5" />}
              </button>
            </div>

            {vuln.expanded && (
              <div className="mt-6 space-y-4 animate-slide-down">
                <div className={`rounded-lg border p-4 transition-colors duration-300 ${
                  darkMode ? 'border-slate-700 bg-slate-800/50' : 'border-gray-200 bg-gray-50'
                }`}>
                  <h4 className="text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
                    <ExclamationTriangleIcon className="h-4 w-4" />
                    Evidence
                  </h4>
                  <pre className={`overflow-x-auto whitespace-pre-wrap text-xs p-3 rounded transition-colors duration-300 ${
                    darkMode ? 'text-slate-300 bg-slate-900/50' : 'text-gray-700 bg-white'
                  }`}>
                    {vuln.evidence}
                  </pre>
                </div>
                <div className={`rounded-lg border p-4 transition-colors duration-300 ${
                  darkMode ? 'border-slate-700 bg-slate-800/50' : 'border-gray-200 bg-gray-50'
                }`}>
                  <h4 className="text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
                    <ShieldCheckIcon className="h-4 w-4" />
                    Recommendation
                  </h4>
                  <p className="text-sm text-slate-300">{vuln.recommendation}</p>
                </div>
                <div className={`rounded-lg border p-4 transition-colors duration-300 ${
                  darkMode ? 'border-slate-700 bg-slate-800/50' : 'border-gray-200 bg-gray-50'
                }`}>
                  <h4 className="text-sm font-semibold text-slate-200 mb-2">OWASP Reference</h4>
                  <p className="text-sm text-slate-300">{vuln.owasp}</p>
                </div>
              </div>
            )}
          </article>
        ))}
      </section>

      {filteredVulns.length === 0 && (
        <div className="text-center py-12">
          <ShieldCheckIcon className="h-16 w-16 text-emerald-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-200 mb-2">No vulnerabilities found</h3>
          <p className="text-slate-400">
            {searchTerm || filter !== 'all'
              ? 'Try adjusting your search or filter criteria.'
              : 'Great job! Your API appears to be secure.'
            }
          </p>
        </div>
      )}
    </div>
  );
}

