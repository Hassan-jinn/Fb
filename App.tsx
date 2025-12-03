import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import FileStorage from './pages/FileStorage';
import { Campaign, ServerStats, StoredFile } from './types';
import { Send, Plus, Pause, Play, Trash2, FileText } from 'lucide-react';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('dashboard');
  
  // Simulated Server State
  const [stats, setStats] = useState<ServerStats>({
    cpu: 12,
    ram: 4.2,
    uptime: '14d 2h 12m',
    activeTokens: 42
  });

  // Simulated Persistent File State (The user's request)
  const [storedFile, setStoredFile] = useState<StoredFile | null>(null);

  // Simulated Campaigns
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    { id: 1, name: 'Promo Blast A', threadId: 't_1002394', status: 'running', interval: 60, lastRun: '2 mins ago' },
    { id: 2, name: 'Follow-up Sequence', threadId: 't_9928374', status: 'stopped', interval: 120, lastRun: '1 hour ago' },
  ]);

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        cpu: Math.floor(Math.random() * (40 - 10) + 10),
        ram: Number((Math.random() * (6 - 4) + 4).toFixed(1))
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleCampaign = (id: number) => {
    setCampaigns(campaigns.map(c => {
      if (c.id === id) {
        return { ...c, status: c.status === 'running' ? 'stopped' : 'running' };
      }
      return c;
    }));
  };

  const deleteCampaign = (id: number) => {
    setCampaigns(campaigns.filter(c => c.id !== id));
  };

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard stats={stats} />;
      case 'files':
        return <FileStorage storedFile={storedFile} setStoredFile={setStoredFile} />;
      case 'campaigns':
        return (
          <div className="space-y-6">
            <header className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-white">Active Campaigns</h2>
                <p className="text-slate-400">Manage your message automation threads.</p>
              </div>
              <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors font-medium">
                <Plus size={18} />
                New Campaign
              </button>
            </header>
            
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden backdrop-blur-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-700 bg-slate-900/50">
                    <th className="p-4 text-slate-400 font-medium text-sm">Status</th>
                    <th className="p-4 text-slate-400 font-medium text-sm">Campaign Name</th>
                    <th className="p-4 text-slate-400 font-medium text-sm">Target (Thread ID)</th>
                    <th className="p-4 text-slate-400 font-medium text-sm">Interval</th>
                    <th className="p-4 text-slate-400 font-medium text-sm">Last Run</th>
                    <th className="p-4 text-slate-400 font-medium text-sm text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map(campaign => (
                    <tr key={campaign.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          campaign.status === 'running' 
                            ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                            : 'bg-slate-500/10 text-slate-500 border border-slate-500/20'
                        }`}>
                          {campaign.status === 'running' ? 'Active' : 'Stopped'}
                        </span>
                      </td>
                      <td className="p-4 font-medium text-white">{campaign.name}</td>
                      <td className="p-4 text-slate-300 font-mono text-xs">{campaign.threadId}</td>
                      <td className="p-4 text-slate-300">{campaign.interval}s</td>
                      <td className="p-4 text-slate-400 text-sm">{campaign.lastRun}</td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => toggleCampaign(campaign.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              campaign.status === 'running' 
                                ? 'bg-amber-500/10 text-amber-500 hover:bg-amber-500/20' 
                                : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
                            }`}
                          >
                            {campaign.status === 'running' ? <Pause size={16} /> : <Play size={16} />}
                          </button>
                          <button 
                            onClick={() => deleteCampaign(campaign.id)}
                            className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {campaigns.length === 0 && (
                <div className="p-12 text-center text-slate-500">
                  No active campaigns. Start one now!
                </div>
              )}
            </div>

            {/* Integration Notice for User */}
            {storedFile && (
               <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-lg flex items-center gap-3">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <FileText className="text-blue-400" size={20} />
                  </div>
                  <div>
                    <h4 className="text-blue-200 font-medium">Using Persistent File</h4>
                    <p className="text-sm text-blue-300/60">
                       Active campaigns will utilize <span className="font-mono text-white bg-blue-900/50 px-1 rounded">{storedFile.name}</span> for message generation.
                    </p>
                  </div>
               </div>
            )}
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center h-[50vh] text-slate-500">
            Section under construction
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-blue-500/30">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="pl-64">
        <div className="max-w-7xl mx-auto p-8">
           {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;