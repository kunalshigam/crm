import React from 'react';

export default function Topbar() {
  return (
    <>
      {/* TopNavBar for Mobile */}
      <header className="md:hidden fixed top-0 right-0 left-0 z-40 bg-white/70 dark:bg-slate-900/70 backdrop-blur-2xl border-b border-white/20 dark:border-slate-800/50 shadow-[0_4px_20px_-1px_rgba(109,40,217,0.05)] flex justify-between items-center w-full px-6 h-16">
        <div className="text-xl font-black tracking-tighter text-violet-700 dark:text-violet-400 font-['Inter'] text-sm font-medium">Nexus CRM</div>
        <div className="flex gap-4">
          <button className="text-slate-500 dark:text-slate-400 hover:bg-violet-50/50 dark:hover:bg-violet-900/10 transition-all duration-300 active:scale-95 transition-transform p-2 rounded-full">
            <span className="material-symbols-outlined">search</span>
          </button>
          <button className="text-slate-500 dark:text-slate-400 hover:bg-violet-50/50 dark:hover:bg-violet-900/10 transition-all duration-300 active:scale-95 transition-transform p-2 rounded-full">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>
    </>
  );
}
