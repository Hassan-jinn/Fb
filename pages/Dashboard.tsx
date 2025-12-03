import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Server, Users, Zap, AlertCircle } from 'lucide-react';
import { ServerStats } from '../types';

interface DashboardProps {
  stats: ServerStats;
}

const data = [
  { name: '00:00', sent: 400, failed: 24 },
  { name: '04:00', sent: 300, failed: 13 },
  { name: '08:00', sent: 200, failed: 58 },
  { name: '12:00', sent: 278, failed: 39 },
  { name: '16:00', sent: 189, failed: 48 },
  { name: '20:00', sent: 239, failed: 38 },
  { name: '23:59', sent: 349, failed: 43 },
];

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-white">System Overview</h2>
        <p className="text-slate-400">Real-time server metrics and campaign performance.</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl backdrop-blur-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400">Active Tokens</p>
              <h3 className="text-2xl font-bold text-white mt-2">{stats.activeTokens}</h3>
            </div>
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <Users className="text-emerald-500" size={24} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-emerald-400">
            <span className="flex items-center gap-1">● Operational</span>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl backdrop-blur-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400">CPU Usage</p>
              <h3 className="text-2xl font-bold text-white mt-2">{stats.cpu}%</h3>
            </div>
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Server className="text-blue-500" size={24} />
            </div>
          </div>
          <div className="mt-4 w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full" style={{ width: `${stats.cpu}%` }}></div>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl backdrop-blur-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400">RAM Usage</p>
              <h3 className="text-2xl font-bold text-white mt-2">{stats.ram}GB <span className="text-sm text-slate-500">/ 24GB</span></h3>
            </div>
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Zap className="text-purple-500" size={24} />
            </div>
          </div>
          <div className="mt-4 w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div className="bg-purple-500 h-full rounded-full" style={{ width: `${(stats.ram / 24) * 100}%` }}></div>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl backdrop-blur-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400">Server Uptime</p>
              <h3 className="text-2xl font-bold text-white mt-2">{stats.uptime}</h3>
            </div>
            <div className="p-2 bg-orange-500/10 rounded-lg">
              <AlertCircle className="text-orange-500" size={24} />
            </div>
          </div>
          <div className="mt-4 text-sm text-slate-400">
             Oracle Cloud A1 Instance
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-6">Message Delivery Traffic</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
                <Area type="monotone" dataKey="sent" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSent)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl">
           <h3 className="text-lg font-semibold text-white mb-6">Success vs Failure Rate</h3>
           <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                   cursor={{fill: '#334155', opacity: 0.2}}
                   contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                />
                <Bar dataKey="sent" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="failed" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;