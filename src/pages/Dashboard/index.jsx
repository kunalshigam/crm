import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export default function Dashboard() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-stack-lg gap-4">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface">Dashboard Overview</h2>
          <p className="font-body-sm text-body-sm text-secondary mt-1">Welcome back. Here's what's happening with your pipeline today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input className="bg-surface-container-low border border-outline-variant rounded-xl pl-10 pr-4 py-2 font-body-sm text-body-sm focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all outline-none w-full md:w-64 placeholder:text-outline" placeholder="Search leads, accounts..." type="text" />
          </div>
          <button 
            onClick={toggleTheme}
            className="p-2 text-on-surface-variant hover:bg-surface-container rounded-xl transition-colors flex items-center justify-center" 
            id="theme-toggle"
          >
            <span className="material-symbols-outlined">{isDarkMode ? 'dark_mode' : 'light_mode'}</span>
          </button>
          <button className="relative p-2 text-on-surface-variant hover:bg-surface-container rounded-xl transition-colors">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full border border-surface-container-lowest"></span>
          </button>
          <button className="w-10 h-10 rounded-full bg-surface-variant overflow-hidden border-2 border-surface-container-lowest shadow-sm hover:ring-2 hover:ring-primary-container/30 transition-all">
            <img alt="User Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_lpqmFSS-Wfas2zJgNztBuXSW9Q9Y8rnlzLCEnQNTydQgsJwX5A6e4shrT0cjGBBm0yLwY4w9CF71YajKkUWf-IFP89P9y1ralqvFDU_KrgItFDu4UqXNb8RnnfxdgpbiuxUEYv7NXNHrS_901y0z_ARVfrk1ig5ksK4LgQXGXfU_hbfFCjUQdwXWUbDMJJEnAAg6nJ6pTbcT4Ci_t9PqZkkF_OUZ05p10hTcLtoHEX3BUGm2UQS9GuWrSozltFyPcC-w8Q2kiADW" />
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-stack-lg">
        {/* Total Leads */}
        <div className="glass-panel rounded-xl p-4 md:p-5 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary-container/5 rounded-full blur-xl group-hover:bg-primary-container/10 transition-colors"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="font-label-caps text-label-caps text-secondary uppercase tracking-wider mb-1">Total Leads</p>
              <h3 className="font-display-lg text-2xl font-bold text-on-surface leading-tight">2,845</h3>
            </div>
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary-container">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <span className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              <span className="material-symbols-outlined text-[14px] mr-1">arrow_upward</span>
              12.5%
            </span>
            <span className="font-body-sm text-[13px] text-outline">vs last month</span>
          </div>
        </div>

        {/* Pipeline Value */}
        <div className="glass-panel rounded-xl p-4 md:p-5 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary-container/5 rounded-full blur-xl group-hover:bg-primary-container/10 transition-colors"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="font-label-caps text-label-caps text-secondary uppercase tracking-wider mb-1">Pipeline Value</p>
              <h3 className="font-display-lg text-2xl font-bold text-on-surface leading-tight">$845k</h3>
            </div>
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary-container">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <span className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              <span className="material-symbols-outlined text-[14px] mr-1">arrow_upward</span>
              8.2%
            </span>
            <span className="font-body-sm text-[13px] text-outline">vs last month</span>
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="glass-panel rounded-xl p-4 md:p-5 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary-container/5 rounded-full blur-xl group-hover:bg-primary-container/10 transition-colors"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="font-label-caps text-label-caps text-secondary uppercase tracking-wider mb-1">Conversion Rate</p>
              <h3 className="font-display-lg text-2xl font-bold text-on-surface leading-tight">24.8%</h3>
            </div>
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary-container">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <span className="flex items-center text-xs font-semibold text-error bg-error-container/30 px-2 py-1 rounded-md">
              <span className="material-symbols-outlined text-[14px] mr-1">arrow_downward</span>
              2.1%
            </span>
            <span className="font-body-sm text-[13px] text-outline">vs last month</span>
          </div>
        </div>

        {/* Open Tasks */}
        <div className="glass-panel rounded-xl p-4 md:p-5 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary-container/5 rounded-full blur-xl group-hover:bg-primary-container/10 transition-colors"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="font-label-caps text-label-caps text-secondary uppercase tracking-wider mb-1">Open Tasks</p>
              <h3 className="font-display-lg text-2xl font-bold text-on-surface leading-tight">42</h3>
            </div>
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary-container">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>task_alt</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-surface-container-high rounded-full h-1.5 mb-2">
              <div className="bg-primary-container h-1.5 rounded-full" style={{ width: "65%" }}></div>
            </div>
            <span className="font-body-sm text-[13px] text-outline">28 completed today</span>
          </div>
        </div>
      </div>

      {/* Main Dashboard Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Center Column */}
        <div className="lg:col-span-2 space-y-stack-lg">
          {/* Pipeline Chart */}
          <section className="glass-panel rounded-xl p-4 md:p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline-md text-lg text-on-surface">Pipeline Value</h3>
              <button className="text-primary-container font-label-caps text-label-caps flex items-center hover:bg-surface-container-low px-3 py-1.5 rounded-lg transition-colors">
                View Report <span className="material-symbols-outlined text-sm ml-1">chevron_right</span>
              </button>
            </div>
            <div className="relative h-64 w-full flex items-end gap-2 md:gap-4 pb-6 border-b border-surface-container-high">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May'].map((month, idx) => {
                const heights = ['40%', '65%', '50%', '80%', '95%'];
                const values = ['$120k', '$195k', '$150k', '$240k', '$285k'];
                const isHighlighted = idx === 2;
                return (
                  <div key={month} className="flex-1 flex flex-col justify-end items-center group">
                    <div 
                      className={`w-full rounded-t-lg transition-colors relative ${isHighlighted ? 'bg-primary-container/70 group-hover:bg-primary-container/80 next-gen-shadow' : 'bg-primary-fixed-dim/40 group-hover:bg-primary-fixed-dim/60'}`}
                      style={{ height: heights[idx] }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-inverse-surface text-inverse-on-surface text-xs py-1 px-2 rounded-md whitespace-nowrap">{values[idx]}</div>
                    </div>
                    <span className={`text-xs mt-3 ${month === 'May' ? 'text-primary-container font-semibold' : 'text-secondary font-medium'}`}>{month}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Recent Leads */}
          <section className="glass-panel rounded-xl overflow-hidden">
            <div className="flex justify-between items-center p-4 md:p-5 border-b border-surface-container-highest">
              <h3 className="font-headline-md text-lg text-on-surface">Recent Leads</h3>
              <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors">
                <span className="material-symbols-outlined">filter_list</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low/50">
                    <th className="py-3 px-4 font-label-caps text-label-caps text-secondary font-medium">Lead Name</th>
                    <th className="py-3 px-4 font-label-caps text-label-caps text-secondary font-medium">Status</th>
                    <th className="py-3 px-4 font-label-caps text-label-caps text-secondary font-medium">Value</th>
                    <th className="py-3 px-4 font-label-caps text-label-caps text-secondary font-medium">Score</th>
                    <th className="py-3 px-4 font-label-caps text-label-caps text-secondary font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="font-body-sm text-body-sm">
                  {[
                    { init: 'AC', name: 'Acme Corp', contact: 'Sarah Jenkins', status: 'New', color: 'blue', value: '$45,000', score: 92, scoreColor: 'emerald' },
                    { init: 'GT', name: 'Global Tech', contact: 'Marcus Wong', status: 'Contacted', color: 'amber', value: '$120,000', score: 68, scoreColor: 'amber' },
                    { init: 'NI', name: 'Nexus Industries', contact: 'Elena Rostova', status: 'Qualified', color: 'emerald', value: '$85,500', score: 85, scoreColor: 'emerald' }
                  ].map((lead, i) => (
                    <tr key={i} className="ghost-divider hover:bg-surface-container-lowest/80 transition-colors group cursor-pointer">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary-container/10 text-primary-container flex items-center justify-center font-bold text-xs">{lead.init}</div>
                          <div>
                            <p className="font-medium text-on-surface group-hover:text-primary-container transition-colors">{lead.name}</p>
                            <p className="text-xs text-outline">{lead.contact}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider bg-${lead.color}-50 text-${lead.color}-700 border border-${lead.color}-100`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-on-surface font-medium">{lead.value}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span className={`text-${lead.scoreColor}-600 font-semibold`}>{lead.score}</span>
                          <div className="w-16 h-1 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                            <div className={`bg-${lead.scoreColor}-500 h-full`} style={{ width: `${lead.score}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button className="text-outline hover:text-primary-container transition-colors p-1">
                          <span className="material-symbols-outlined text-xl">more_vert</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-surface-container-highest flex justify-center bg-surface-container-lowest/50">
              <button className="text-sm font-medium text-primary-container hover:text-on-primary-fixed-variant transition-colors">View All Leads</button>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-stack-lg">
          {/* Lead Sources */}
          <section className="glass-panel rounded-xl p-4 md:p-5">
            <h3 className="font-headline-md text-lg text-on-surface mb-6">Lead Sources</h3>
            <div className="relative w-48 h-48 mx-auto mb-6">
              <div className="w-full h-full rounded-full" style={{ background: "conic-gradient(#6d28d9 0% 45%, #d3bbff 45% 75%, #eff4ff 75% 100%)" }}></div>
              <div className="absolute inset-4 bg-surface-container-lowest rounded-full flex flex-col items-center justify-center shadow-inner">
                <span className="font-display-lg text-2xl text-on-surface">45%</span>
                <span className="font-label-caps text-[10px] text-secondary">Organic</span>
              </div>
            </div>
            <div className="space-y-3 font-body-sm text-sm">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-primary-container"></span>
                  <span className="text-on-surface-variant">Organic Search</span>
                </div>
                <span className="font-medium text-on-surface">45%</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-primary-fixed-dim"></span>
                  <span className="text-on-surface-variant">Referrals</span>
                </div>
                <span className="font-medium text-on-surface">30%</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-surface-container-highest border border-outline-variant"></span>
                  <span className="text-on-surface-variant">Direct</span>
                </div>
                <span className="font-medium text-on-surface">25%</span>
              </div>
            </div>
          </section>

          {/* Daily Tasks */}
          <section className="glass-panel rounded-xl p-4 md:p-5">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline-md text-lg text-on-surface">Daily Tasks</h3>
              <button className="w-8 h-8 rounded-full bg-primary-container/10 text-primary-container flex items-center justify-center hover:bg-primary-container/20 transition-colors">
                <span className="material-symbols-outlined text-sm">add</span>
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex gap-3 group cursor-pointer">
                <div className="mt-0.5">
                  <div className="w-5 h-5 rounded border border-outline-variant group-hover:border-primary-container flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-[14px] text-transparent group-hover:text-primary-container/50">check</span>
                  </div>
                </div>
                <div>
                  <p className="font-body-sm text-sm font-medium text-on-surface group-hover:text-primary-container transition-colors">Call Sarah from Acme Corp</p>
                  <p className="text-xs text-error mt-1 flex items-center gap-1"><span className="material-symbols-outlined text-[12px]">schedule</span> Overdue (10:00 AM)</p>
                </div>
              </div>
              <div className="flex gap-3 group cursor-pointer">
                <div className="mt-0.5">
                  <div className="w-5 h-5 rounded border border-outline-variant group-hover:border-primary-container flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-[14px] text-transparent group-hover:text-primary-container/50">check</span>
                  </div>
                </div>
                <div>
                  <p className="font-body-sm text-sm font-medium text-on-surface group-hover:text-primary-container transition-colors">Send proposal to Global Tech</p>
                  <p className="text-xs text-secondary mt-1 flex items-center gap-1"><span className="material-symbols-outlined text-[12px]">schedule</span> Today, 2:30 PM</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
