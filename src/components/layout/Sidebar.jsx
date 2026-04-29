import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
    { name: 'Leads', path: '/leads', icon: 'person_search' },
    { name: 'Accounts', path: '/accounts', icon: 'business_center' },
    { name: 'Contacts', path: '/contacts', icon: 'contacts' },
    { name: 'Tasks', path: '/tasks', icon: 'assignment' },
    { name: 'Analytics', path: '/analytics', icon: 'insights' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full md:w-52 lg:w-56 border-r border-outline-variant shadow-2xl shadow-primary-container/5 bg-surface text-on-surface flex flex-col py-4 px-3 gap-2 z-50 hidden md:flex">
      <div className="flex items-center gap-3 px-2 mb-6">
        <div className="w-8 h-8 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-lg shadow-lg shadow-primary-container/30">
          N
        </div>
        <div>
          <h1 className="text-base font-bold text-primary font-display-lg">Nexus CRM</h1>
          <p className="font-body-sm text-body-sm text-secondary">Enterprise Suite</p>
        </div>
      </div>
      
      <button className="w-full bg-gradient-to-r from-primary-container to-primary hover:to-primary-fixed text-on-primary-container rounded-xl py-2 px-3 flex items-center justify-center gap-2 font-label-caps text-label-caps transition-all duration-300 shadow-lg shadow-primary-container/20 hover:shadow-primary-container/40 mb-6">
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
        New Record
      </button>

      <nav className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 font-['Inter'] text-sm font-semibold tracking-wide rounded-xl transition-all duration-200 ` +
              (isActive
                ? 'bg-primary-container/10 text-primary-container border-r-4 border-primary-container'
                : 'text-secondary hover:bg-surface-container hover:text-primary-container hover:translate-x-1')
            }
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-1 pt-6 border-t border-outline-variant">
        <a className="flex items-center gap-3 text-secondary px-3 py-2 hover:bg-surface-container hover:text-primary-container transition-all hover:translate-x-1 duration-200 font-['Inter'] text-sm font-semibold tracking-wide rounded-xl" href="#">
          <span className="material-symbols-outlined">settings</span>
          Settings
        </a>
        <a className="flex items-center gap-3 text-secondary px-3 py-2 hover:bg-surface-container hover:text-primary-container transition-all hover:translate-x-1 duration-200 font-['Inter'] text-sm font-semibold tracking-wide rounded-xl" href="#">
          <span className="material-symbols-outlined">help</span>
          Help Center
        </a>
      </div>
    </aside>
  );
}
