import React from 'react';

export default function LeadsList() {
  const leads = [
    { id: 1, init: 'EC', name: 'Elena Carter', email: 'elena@novatech.io', company: 'NovaTech Solutions', source: 'Inbound Demo', score: 94, status: 'Qualified', owner: 'Sarah J.' },
    { id: 2, init: 'MR', name: 'Marcus Reed', email: 'm.reed@apexcorp.com', company: 'Apex Financial', source: 'Webinar - Q3', score: 72, status: 'Contacted', owner: 'David W.' },
    { id: 3, init: 'CZ', name: 'Chloe Zhang', email: 'chloe@lumisense.ai', company: 'LumiSense AI', source: 'Referral', score: 45, status: 'New', owner: 'Sarah J.', isNew: true },
    { id: 4, init: 'JD', name: 'James Duncan', email: 'jduncan@logix.net', company: 'Logix Networks', source: 'Cold Outreach', score: 88, status: 'Qualified', owner: 'Alex L.' },
  ];

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-stack-lg">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight mb-2">Leads Pipeline</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xl">Manage and qualify incoming opportunities. Prioritize leads with high engagement scores to optimize conversion rates.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface text-on-surface border border-outline-variant hover:border-outline hover:bg-surface-variant transition-all font-body-sm text-body-sm font-medium shadow-sm">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>filter_list</span>
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface text-on-surface border border-outline-variant hover:border-outline hover:bg-surface-variant transition-all font-body-sm text-body-sm font-medium shadow-sm">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>download</span>
            Export
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-primary to-primary-container text-on-primary hover:shadow-[0_8px_20px_rgba(83,0,183,0.3)] transition-all duration-300 transform hover:-translate-y-0.5 font-body-sm text-body-sm font-semibold border border-primary-fixed/20 shadow-md">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span>
            New Lead
          </button>
        </div>
      </div>

      <div className="glass-panel rounded-xl shadow-[0_12px_40px_-12px_rgba(109,40,217,0.1)] overflow-hidden flex flex-col relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-80"></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-surface-variant/60 bg-surface-container-lowest/50">
                <th className="py-4 px-6 font-body-sm text-body-sm font-medium text-on-surface-variant whitespace-nowrap">
                  <div className="flex items-center gap-2 cursor-pointer hover:text-on-surface transition-colors">
                    Name <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_drop_down</span>
                  </div>
                </th>
                <th className="py-4 px-6 font-body-sm text-body-sm font-medium text-on-surface-variant whitespace-nowrap">Company</th>
                <th className="py-4 px-6 font-body-sm text-body-sm font-medium text-on-surface-variant whitespace-nowrap">Source</th>
                <th className="py-4 px-6 font-body-sm text-body-sm font-medium text-on-surface-variant whitespace-nowrap">
                  <div className="flex items-center gap-2 cursor-pointer hover:text-on-surface transition-colors">
                    Score <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_drop_down</span>
                  </div>
                </th>
                <th className="py-4 px-6 font-body-sm text-body-sm font-medium text-on-surface-variant whitespace-nowrap">Status</th>
                <th className="py-4 px-6 font-body-sm text-body-sm font-medium text-on-surface-variant whitespace-nowrap">Owner</th>
                <th className="py-4 px-6 font-body-sm text-body-sm font-medium text-on-surface-variant whitespace-nowrap text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-variant/40">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-primary-fixed/30 transition-colors group cursor-pointer">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full ${lead.isNew ? 'bg-inverse-surface text-inverse-on-surface' : 'bg-secondary-container text-on-secondary-container'} flex items-center justify-center font-label-caps text-label-caps`}>
                        {lead.init}
                      </div>
                      <div>
                        <div className="font-body-base text-body-base font-medium text-on-surface group-hover:text-primary transition-colors">{lead.name}</div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">{lead.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-body-sm text-body-sm text-on-surface">{lead.company}</td>
                  <td className="py-4 px-6 font-body-sm text-body-sm text-on-surface-variant">{lead.source}</td>
                  <td className="py-4 px-6">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-container border border-surface-variant font-body-sm text-body-sm font-medium text-on-surface">
                      <span className="material-symbols-outlined text-primary" style={{ fontSize: '14px', fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                      {lead.score}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full ${lead.status === 'New' ? 'bg-inverse-on-surface text-primary border-primary-fixed/40' : 'bg-primary-fixed text-on-primary-fixed border-primary-fixed-dim/50'} font-label-caps text-label-caps tracking-wide border`}>
                      {lead.isNew && <span className="w-1.5 h-1.5 rounded-full bg-primary mr-1.5 animate-pulse"></span>}
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-surface-dim text-on-surface-variant flex items-center justify-center font-label-caps text-[10px] border border-white shadow-sm">
                        {lead.owner.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">{lead.owner}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="p-1.5 rounded-md text-on-surface-variant hover:text-primary hover:bg-primary-fixed transition-colors opacity-0 group-hover:opacity-100">
                      <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>more_horiz</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-surface-variant/60 bg-surface/50 px-6 py-4 flex items-center justify-between">
          <span className="font-body-sm text-body-sm text-on-surface-variant">Showing 1 to 4 of 42 entries</span>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded border border-outline-variant text-outline hover:bg-surface-variant transition-colors disabled:opacity-50" disabled>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>chevron_left</span>
            </button>
            <button className="w-8 h-8 rounded bg-primary text-on-primary font-body-sm text-body-sm font-medium flex items-center justify-center">1</button>
            <button className="w-8 h-8 rounded text-on-surface-variant hover:bg-surface-variant transition-colors font-body-sm text-body-sm font-medium flex items-center justify-center">2</button>
            <button className="w-8 h-8 rounded text-on-surface-variant hover:bg-surface-variant transition-colors font-body-sm text-body-sm font-medium flex items-center justify-center">3</button>
            <span className="px-1 text-outline">...</span>
            <button className="p-1.5 rounded border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
