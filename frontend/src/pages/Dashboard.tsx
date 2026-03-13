import { useMemo, useState, useEffect } from 'react';
import { CheckBadgeIcon, ShieldCheckIcon, SparklesIcon, ShieldExclamationIcon, ChartBarIcon, ExclamationTriangleIcon, MagnifyingGlassIcon, BellIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import toast from 'react-hot-toast';

interface DashboardProps {
  darkMode: boolean;
}

const widgets = [
  {
    title: 'Total APIs Scanned',
    value: 42,
    icon: CheckBadgeIcon,
    color: 'bg-emerald-500/20 text-emerald-200 border-emerald-500/30',
    trend: '+12%',
    change: 5,
  },
  {
    title: 'Critical Findings',
    value: 3,
    icon: ShieldExclamationIcon,
    color: 'bg-red-500/20 text-red-200 border-red-500/30',
    trend: '-2',
    change: -2,
  },
  {
    title: 'High Risk',
    value: 7,
    icon: ShieldCheckIcon,
    color: 'bg-amber-500/20 text-amber-200 border-amber-500/30',
    trend: '+1',
    change: 1,
  },
  {
    title: 'AI Attack Risk Score',
    value: 8.5,
    icon: SparklesIcon,
    color: 'bg-indigo-500/20 text-indigo-200 border-indigo-500/30',
    trend: 'Stable',
    change: 0,
  },
];

const chartData = [
  { name: 'Mon', vulnerabilities: 12, scans: 8 },
  { name: 'Tue', vulnerabilities: 19, scans: 12 },
  { name: 'Wed', vulnerabilities: 8, scans: 15 },
  { name: 'Thu', vulnerabilities: 15, scans: 10 },
  { name: 'Fri', vulnerabilities: 22, scans: 18 },
  { name: 'Sat', vulnerabilities: 6, scans: 5 },
  { name: 'Sun', vulnerabilities: 9, scans: 7 },
];

const pieData = [
  { name: 'Critical', value: 3, color: '#ef4444' },
  { name: 'High', value: 7, color: '#f59e0b' },
  { name: 'Medium', value: 12, color: '#eab308' },
  { name: 'Low', value: 20, color: '#22c55e' },
];

const recentScans = [
  { endpoint: '/api/users', status: 'Secure', time: '2 hours ago', risk: 'Low' },
  { endpoint: '/api/admin', status: 'Vulnerable', time: '4 hours ago', risk: 'Critical' },
  { endpoint: '/api/orders', status: 'Secure', time: '1 day ago', risk: 'Low' },
  { endpoint: '/api/payments', status: 'Warning', time: '2 days ago', risk: 'High' },
];

export default function Dashboard({ darkMode }: DashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [searchTerm, setSearchTerm] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const now = useMemo(() => new Date().toLocaleString(), []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLastUpdate(new Date());
    setIsRefreshing(false);
    toast.success('Dashboard data refreshed!');
  };

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time updates
      setLastUpdate(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const filteredScans = recentScans.filter(scan =>
    scan.endpoint.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scan.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Security Dashboard
          </h2>
          <p className="mt-2 text-lg text-slate-400">Real-time insights into your API security posture</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search endpoints..."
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
            onClick={handleRefresh}
            disabled={isRefreshing}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              darkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'
            } ${isRefreshing ? 'animate-spin' : ''}`}
            title="Refresh data"
          >
            <ArrowPathIcon className="h-5 w-5" />
          </button>

          <button className={`p-2 rounded-lg transition-colors duration-200 ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}>
            <BellIcon className="h-5 w-5" />
          </button>
        </div>
      </header>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {widgets.map((widget, index) => (
          <article
            key={widget.title}
            className={`group relative overflow-hidden rounded-2xl border bg-slate-900/40 p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl ${widget.color}`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-200">{widget.title}</p>
                <widget.icon className="h-8 w-8" />
              </div>
              <p className="mt-4 text-4xl font-bold">{widget.value}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-xs text-slate-400">{widget.trend}</span>
                {widget.change !== 0 && (
                  <span className={`text-xs px-1 py-0.5 rounded ${
                    widget.change > 0 ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    {widget.change > 0 ? '+' : ''}{widget.change}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className={`rounded-2xl border p-6 shadow-lg transition-colors duration-300 ${
          darkMode ? 'border-slate-800 bg-slate-900/40' : 'border-gray-200 bg-white/40'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
              <ChartBarIcon className="h-6 w-6" />
              Vulnerability Trends
            </h3>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className={`rounded-lg border px-3 py-1 text-sm transition-colors duration-200 ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-200'
                  : 'bg-white border-gray-300 text-gray-900'
              } focus:border-indigo-400 focus:outline-none`}
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
                <XAxis dataKey="name" stroke={darkMode ? '#9ca3af' : '#6b7280'} />
                <YAxis stroke={darkMode ? '#9ca3af' : '#6b7280'} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#1e293b' : '#ffffff',
                    border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="vulnerabilities"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="scans"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className={`rounded-2xl border p-6 shadow-lg transition-colors duration-300 ${
          darkMode ? 'border-slate-800 bg-slate-900/40' : 'border-gray-200 bg-white/40'
        }`}>
          <h3 className="text-xl font-semibold text-slate-100 mb-4 flex items-center gap-2">
            <ExclamationTriangleIcon className="h-6 w-6" />
            Risk Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#1e293b' : '#ffffff',
                    border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-slate-400">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className={`rounded-2xl border p-6 shadow-lg transition-colors duration-300 ${
        darkMode ? 'border-slate-800 bg-slate-900/40' : 'border-gray-200 bg-white/40'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-slate-100">Recent Activity</h3>
          <span className="text-xs text-slate-400">Last updated: {lastUpdate.toLocaleTimeString()}</span>
        </div>
        <div className="space-y-3">
          {filteredScans.map((scan, i) => (
            <div
              key={i}
              className={`flex items-center justify-between p-4 rounded-lg transition-colors duration-200 ${
                darkMode ? 'bg-slate-800/50 hover:bg-slate-800' : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full ${
                  scan.risk === 'Critical' ? 'bg-red-500' :
                  scan.risk === 'High' ? 'bg-amber-500' :
                  scan.risk === 'Medium' ? 'bg-yellow-500' : 'bg-emerald-500'
                }`} />
                <div>
                  <p className="font-medium text-slate-200">{scan.endpoint}</p>
                  <p className="text-xs text-slate-400">{scan.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  scan.status === 'Secure' ? 'bg-emerald-500/20 text-emerald-200' :
                  scan.status === 'Vulnerable' ? 'bg-red-500/20 text-red-200' :
                  'bg-amber-500/20 text-amber-200'
                }`}>
                  {scan.status}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  scan.risk === 'Critical' ? 'bg-red-500/20 text-red-200' :
                  scan.risk === 'High' ? 'bg-amber-500/20 text-amber-200' :
                  scan.risk === 'Medium' ? 'bg-yellow-500/20 text-yellow-200' :
                  'bg-emerald-500/20 text-emerald-200'
                }`}>
                  {scan.risk}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={`rounded-2xl border p-6 shadow-lg transition-colors duration-300 ${
        darkMode ? 'border-slate-800 bg-slate-900/40' : 'border-gray-200 bg-white/40'
      }`}>
        <h3 className="text-xl font-semibold text-slate-100 mb-4">Quick Actions</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <button className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-all duration-200 hover:scale-105 ${
            darkMode ? 'border-slate-700 bg-slate-800/50 hover:bg-slate-800' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
          }`}>
            <div className="h-10 w-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
              <ShieldCheckIcon className="h-6 w-6 text-indigo-400" />
            </div>
            <div>
              <p className="font-medium text-slate-200">Start New Scan</p>
              <p className="text-sm text-slate-400">Scan an API for vulnerabilities</p>
            </div>
          </button>
          <button className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-all duration-200 hover:scale-105 ${
            darkMode ? 'border-slate-700 bg-slate-800/50 hover:bg-slate-800' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
          }`}>
            <div className="h-10 w-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
              <SparklesIcon className="h-6 w-6 text-cyan-400" />
            </div>
            <div>
              <p className="font-medium text-slate-200">AI Attack Simulation</p>
              <p className="text-sm text-slate-400">Run advanced attack patterns</p>
            </div>
          </button>
          <button className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-all duration-200 hover:scale-105 ${
            darkMode ? 'border-slate-700 bg-slate-800/50 hover:bg-slate-800' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
          }`}>
            <div className="h-10 w-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <ChartBarIcon className="h-6 w-6 text-emerald-400" />
            </div>
            <div>
              <p className="font-medium text-slate-200">Generate Report</p>
              <p className="text-sm text-slate-400">Export security findings</p>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}

