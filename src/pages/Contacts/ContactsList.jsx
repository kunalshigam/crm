import React from 'react';

export default function ContactsList() {
  return (
    <div className="animate-fade-in grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Column: Profile */}
      <div className="col-span-12 lg:col-span-3 space-y-6">
        {/* Profile Card */}
        <div className="glass-panel rounded-xl p-6 flex flex-col items-center text-center">
          <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-surface-container-lowest shadow-md mb-4 relative">
            <img alt="Elena Rodriguez" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjrqMRllwsp0RfGz-VSLk6hXqRLm-Vhf_uvahFpQA_YkD1zvPcRzFSm4l1sWiFW45HD4K45YDBolhWkZSorTZHsOY7xxgaq8nT7-XQAgPSpSIEDb6x16hlC6eSkSiO3Fsl88bIuitx3FMe1Axm9Ap50IJxD0P8OBUI__JjDqTr4bg9kTa8ZSB2xB2ZTcVArc1VmqlIPDWK7aP6ZO3LUl4K4fnDvTHAWByZVLc5nsE9yJlvVMou4GyNEouCuFD0jQurS_Iny7705LCe"/>
            <div className="absolute bottom-1 right-1 h-3 w-3 bg-emerald-500 rounded-full border-2 border-surface-container-lowest"></div>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface mb-1">Elena Rodriguez</h2>
          <p className="font-body-sm text-body-sm text-secondary mb-4">VP of Operations @ TechFlow Inc.</p>
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            <span className="px-3 py-1 bg-primary-container/10 text-primary-container font-label-caps text-label-caps rounded-full">Key Decision Maker</span>
            <span className="px-3 py-1 bg-surface-variant text-on-surface-variant font-label-caps text-label-caps rounded-full">Enterprise</span>
          </div>
          <div className="flex gap-3 w-full">
            <button className="flex-1 py-2 bg-gradient-to-r from-primary-container to-primary text-white rounded-lg shadow-md hover:shadow-lg transition-shadow font-body-sm text-body-sm flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-sm">mail</span> Email
            </button>
            <button className="flex-1 py-2 bg-primary-container/10 text-primary-container rounded-lg hover:bg-primary-container/20 transition-colors font-body-sm text-body-sm flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-sm">call</span> Call
            </button>
          </div>
        </div>

        {/* Contact Details */}
        <div className="glass-panel rounded-xl p-6">
          <h3 className="font-headline-md text-lg font-semibold mb-4 text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-sm">contact_page</span> Details
          </h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-outline mt-0.5">mail</span>
              <div>
                <p className="font-body-sm text-body-sm text-secondary">Email</p>
                <a className="font-body-sm text-body-sm text-primary-container hover:underline" href="#">elena.r@techflow.io</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-outline mt-0.5">phone</span>
              <div>
                <p className="font-body-sm text-body-sm text-secondary">Phone</p>
                <p className="font-body-sm text-body-sm text-on-surface">+1 (555) 019-2834</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-outline mt-0.5">location_on</span>
              <div>
                <p className="font-body-sm text-body-sm text-secondary">Location</p>
                <p className="font-body-sm text-body-sm text-on-surface">San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Active Deals */}
        <div className="glass-panel rounded-xl p-6">
          <h3 className="font-headline-md text-lg font-semibold mb-4 text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-sm">monetization_on</span> Active Deals
          </h3>
          <div className="p-3 bg-surface-container-lowest rounded-lg border border-surface-variant cursor-pointer hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-2">
              <p className="font-body-sm text-body-sm font-semibold text-on-surface">Q3 Expansion License</p>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">80%</span>
            </div>
            <p className="font-headline-md text-lg text-primary-container mb-1">$45,000</p>
            <p className="font-body-sm text-label-caps text-secondary">Closing: Sep 15, 2026</p>
          </div>
        </div>
      </div>

      {/* Center Column: Timeline */}
      <div className="col-span-12 lg:col-span-6">
        <div className="glass-panel rounded-xl p-8 h-full">
          <div className="flex justify-between items-center mb-6 border-b border-surface-variant pb-4">
            <h2 className="font-headline-md text-headline-md text-on-surface">Activity History</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-sm bg-primary-container/10 text-primary-container rounded-md font-medium hover:bg-primary-container/20 transition-colors">All</button>
              <button className="px-3 py-1.5 text-sm text-secondary hover:bg-surface-variant rounded-md transition-colors">Emails</button>
              <button className="px-3 py-1.5 text-sm text-secondary hover:bg-surface-variant rounded-md transition-colors">Calls</button>
            </div>
          </div>
          
          <div className="relative pl-4">
            {/* Timeline Item 1 */}
            <div className="relative pl-8 mb-8 z-10 border-l-2 border-outline-variant pb-8">
              <div className="absolute left-[-17px] top-1 h-8 w-8 rounded-full bg-surface-container-lowest border-2 border-primary-container flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-primary-container text-sm">videocam</span>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-lg border border-surface-variant shadow-sm transition-transform hover:-translate-y-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-body-sm text-body-sm font-semibold text-on-surface">Discovery Call Completed</p>
                    <p className="font-body-sm text-label-caps text-secondary">with Sarah Jenkins (AE)</p>
                  </div>
                  <span className="font-body-sm text-label-caps text-secondary">Today, 10:30 AM</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">Discussed Q3 expansion needs. Elena is very interested in the new analytics module. Agreed to send proposal by EOD.</p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative pl-8 mb-8 z-10 border-l-2 border-outline-variant pb-8">
              <div className="absolute left-[-17px] top-1 h-8 w-8 rounded-full bg-surface-container-lowest border-2 border-outline-variant flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-secondary text-sm">mail</span>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-lg border border-surface-variant shadow-sm opacity-80">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-body-sm text-body-sm font-semibold text-on-surface">Email Sent: Follow up on pricing</p>
                    <p className="font-body-sm text-label-caps text-secondary">by Automated Sequence</p>
                  </div>
                  <span className="font-body-sm text-label-caps text-secondary">Yesterday, 2:15 PM</span>
                </div>
                <div className="mt-2 p-3 bg-surface rounded text-sm text-secondary border-l-2 border-primary-container">
                  "Hi Elena, following up on our last conversation regarding the enterprise tier pricing..."
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Actions & Notes */}
      <div className="col-span-12 lg:col-span-3 space-y-6">
        {/* Quick Actions */}
        <div className="glass-panel rounded-xl p-6">
          <h3 className="font-headline-md text-lg font-semibold mb-4 text-on-surface">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex flex-col items-center justify-center p-3 rounded-lg bg-surface-container hover:bg-primary-container/10 hover:text-primary-container transition-colors text-secondary group">
              <span className="material-symbols-outlined mb-1 group-hover:scale-110 transition-transform">event</span>
              <span className="font-label-caps text-label-caps">Meeting</span>
            </button>
            <button className="flex flex-col items-center justify-center p-3 rounded-lg bg-surface-container hover:bg-primary-container/10 hover:text-primary-container transition-colors text-secondary group">
              <span className="material-symbols-outlined mb-1 group-hover:scale-110 transition-transform">task</span>
              <span className="font-label-caps text-label-caps">Task</span>
            </button>
            <button className="flex flex-col items-center justify-center p-3 rounded-lg bg-surface-container hover:bg-primary-container/10 hover:text-primary-container transition-colors text-secondary group">
              <span className="material-symbols-outlined mb-1 group-hover:scale-110 transition-transform">edit_note</span>
              <span className="font-label-caps text-label-caps">Note</span>
            </button>
            <button className="flex flex-col items-center justify-center p-3 rounded-lg bg-surface-container hover:bg-primary-container/10 hover:text-primary-container transition-colors text-secondary group">
              <span className="material-symbols-outlined mb-1 group-hover:scale-110 transition-transform">attach_file</span>
              <span className="font-label-caps text-label-caps">File</span>
            </button>
          </div>
        </div>

        {/* Pinned Note */}
        <div className="glass-panel rounded-xl p-6 bg-gradient-to-br from-surface-container-lowest to-surface-container-low">
          <h3 className="font-headline-md text-lg font-semibold mb-4 text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-sm">push_pin</span> Pinned Note
          </h3>
          <div className="p-4 bg-amber-50/50 dark:bg-amber-900/10 border border-amber-200/50 dark:border-amber-700/30 rounded-lg text-sm text-on-surface-variant relative">
            <span className="material-symbols-outlined absolute top-2 right-2 text-amber-600/50 text-sm transform rotate-45">push_pin</span>
            "Prefers communication via email. Do not call before 10 AM PST. Highly focused on ROI metrics for Q3."
          </div>
        </div>
      </div>
    </div>
  );
}
