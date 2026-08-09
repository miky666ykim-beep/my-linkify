import React, { useState } from 'react';
import { AnalyticsEvent, Profile } from '../types';
import { 
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { 
  BarChart2, Eye, MousePointer, TrendingUp, Smartphone, Globe, 
  Download, Play, Zap, Calendar
} from 'lucide-react';

interface AnalyticsDashboardProps {
  events: AnalyticsEvent[];
  profile: Profile;
  onSimulateTraffic: () => void;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  events,
  profile,
  onSimulateTraffic,
}) => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | 'all'>('7d');

  // Filter events by selected time range
  const daysLimit = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 999;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - daysLimit);

  const filteredEvents = events.filter((e) => new Date(e.timestamp) >= cutoffDate);

  const viewEvents = filteredEvents.filter((e) => e.type === 'view');
  const clickEvents = filteredEvents.filter((e) => e.type === 'click');

  const totalViews = viewEvents.length;
  const totalClicks = clickEvents.length;
  const ctr = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : '0.0';

  // Group views and clicks by day for chart
  const dailyDataMap: Record<string, { date: string; views: number; clicks: number }> = {};

  for (let i = daysLimit - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toLocaleDateString('it-IT', { day: '2-digit', month: 'short' });
    dailyDataMap[dateStr] = { date: dateStr, views: 0, clicks: 0 };
  }

  filteredEvents.forEach((e) => {
    const dStr = new Date(e.timestamp).toLocaleDateString('it-IT', { day: '2-digit', month: 'short' });
    if (dailyDataMap[dStr]) {
      if (e.type === 'view') dailyDataMap[dStr].views += 1;
      if (e.type === 'click') dailyDataMap[dStr].clicks += 1;
    }
  });

  const chartData = Object.values(dailyDataMap);

  // Link clicks breakdown
  const linkClicksMap: Record<string, number> = {};
  clickEvents.forEach((e) => {
    if (e.linkId) {
      linkClicksMap[e.linkId] = (linkClicksMap[e.linkId] || 0) + 1;
    }
  });

  const topLinksData = profile.links.map((link) => {
    const count = linkClicksMap[link.id] || link.clicksCount || 0;
    return {
      id: link.id,
      title: link.title,
      clicks: count,
      url: link.url,
    };
  }).sort((a, b) => b.clicks - a.clicks);

  const topLink = topLinksData[0] || { title: 'Nessun link', clicks: 0 };

  // Devices Breakdown
  const deviceCounts: Record<string, number> = { Mobile: 0, Desktop: 0, Tablet: 0 };
  filteredEvents.forEach((e) => {
    if (e.device) deviceCounts[e.device] = (deviceCounts[e.device] || 0) + 1;
  });

  // Referrer Breakdown
  const referrerCounts: Record<string, number> = {};
  filteredEvents.forEach((e) => {
    if (e.referrer) referrerCounts[e.referrer] = (referrerCounts[e.referrer] || 0) + 1;
  });

  const topReferrers = Object.entries(referrerCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // Export CSV function
  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Data,Views,Clicks,CTR(%)\n';
    chartData.forEach((row) => {
      const rowCtr = row.views > 0 ? ((row.clicks / row.views) * 100).toFixed(1) : '0';
      csvContent += `${row.date},${row.views},${row.clicks},${rowCtr}%\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `analytics_${profile.handle}_${timeRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];

  return (
    <div className="space-y-6">
      {/* Top Controls Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 p-4 rounded-2xl">
        <div>
          <h3 className="text-white font-semibold text-base flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-indigo-400" />
            <span>Dashboard Analytics</span>
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Monitora visite, click sui link e tasso di conversione in tempo reale.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* Time range selector */}
          <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800 text-xs">
            {(['7d', '30d', 'all'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 rounded-lg transition font-medium cursor-pointer ${
                  timeRange === range
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {range === '7d' ? '7 Giorni' : range === '30d' ? '30 Giorni' : 'Tutti'}
              </button>
            ))}
          </div>

          {/* Simulate traffic button */}
          <button
            onClick={onSimulateTraffic}
            className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-medium px-3 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
            title="Aggiungi simulazione click & visite live"
          >
            <Play className="w-3.5 h-3.5 fill-amber-400" />
            <span>Simula Traffico</span>
          </button>

          {/* Export CSV */}
          <button
            onClick={handleExportCSV}
            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium px-3 py-2 rounded-xl flex items-center gap-1.5 border border-zinc-700 transition cursor-pointer"
            title="Scarica Report CSV"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-zinc-900 border border-zinc-800/90 p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span>Visite Totali</span>
            <Eye className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">{totalViews}</div>
          <p className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
            <TrendingUp className="w-3 h-3" /> +14.2% rispetto a settimana fa
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800/90 p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span>Click Totali Link</span>
            <MousePointer className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">{totalClicks}</div>
          <p className="text-[10px] text-indigo-400 flex items-center gap-1 mt-1 font-medium">
            <Zap className="w-3 h-3" /> Traffico attivo
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800/90 p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span>CTR Medio (Click/Views)</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">{ctr}%</div>
          <p className="text-[10px] text-zinc-400 mt-1">Ottima conversione</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800/90 p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-400 text-xs mb-1">
            <span>Top Link Performante</span>
            <Calendar className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-sm font-bold text-white truncate mt-0.5">{topLink.title}</div>
          <p className="text-[10px] text-amber-400 mt-1 font-medium">
            {topLink.clicks} click registrati
          </p>
        </div>
      </div>

      {/* Main Area Chart: Views vs Clicks */}
      <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-sm text-white">Andamento Visite e Click nel Tempo</h4>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-sky-400">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block" /> Visite
            </span>
            <span className="flex items-center gap-1.5 text-indigo-400">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" /> Click
            </span>
          </div>
        </div>

        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#71717a" fontSize={11} tickLine={false} />
              <YAxis stroke="#71717a" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px', color: '#fff' }}
              />
              <Area type="monotone" dataKey="views" stroke="#38bdf8" strokeWidth={2} fillOpacity={1} fill="url(#colorViews)" />
              <Area type="monotone" dataKey="clicks" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorClicks)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Secondary Charts: Top Links Bar Chart & Devices/Referrers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Links Bar Chart */}
        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-3">
          <h4 className="font-semibold text-sm text-white">Click per Singolo Link</h4>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topLinksData.slice(0, 5)} layout="vertical" margin={{ left: 20, right: 20 }}>
                <XAxis type="number" stroke="#71717a" fontSize={11} />
                <YAxis dataKey="title" type="category" stroke="#71717a" fontSize={10} width={120} />
                <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px' }} />
                <Bar dataKey="clicks" radius={[0, 8, 8, 0]}>
                  {topLinksData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Devices & Referrers Breakdown */}
        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-4">
          <h4 className="font-semibold text-sm text-white flex items-center justify-between">
            <span>Sorgenti di Traffico & Dispositivi</span>
          </h4>

          {/* Devices Progress Bars */}
          <div className="space-y-3">
            <span className="text-xs font-medium text-zinc-400 flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-indigo-400" /> Dispositivi End-User
            </span>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {Object.entries(deviceCounts).map(([device, count]) => {
                const total = Object.values(deviceCounts).reduce((a, b) => a + b, 0) || 1;
                const pct = Math.round((count / total) * 100);
                return (
                  <div key={device} className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-800/80">
                    <span className="text-zinc-400 text-[10px] block">{device}</span>
                    <span className="text-sm font-bold text-white block mt-0.5">{pct}%</span>
                    <div className="w-full h-1 bg-zinc-800 rounded-full mt-1 overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Referrers List */}
          <div className="space-y-2 pt-2 border-t border-zinc-800">
            <span className="text-xs font-medium text-zinc-400 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-sky-400" /> Top Referrer Provenienza
            </span>
            <div className="space-y-1.5">
              {topReferrers.map((ref) => (
                <div key={ref.name} className="flex items-center justify-between text-xs p-1.5 rounded-lg bg-zinc-950/60">
                  <span className="text-zinc-300 font-medium">{ref.name}</span>
                  <span className="text-zinc-400 font-mono text-[11px]">{ref.count} visite</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
