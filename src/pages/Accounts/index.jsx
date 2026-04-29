import React from 'react';

export default function Accounts() {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center h-full min-h-[60vh] text-center">
      <div className="w-24 h-24 bg-surface-container rounded-full flex items-center justify-center mb-6 shadow-sm">
        <span className="material-symbols-outlined text-primary-container" style={{ fontSize: '48px' }}>business</span>
      </div>
      <h2 className="font-headline-md text-3xl text-on-surface mb-2">Accounts Management</h2>
      <p className="font-body-sm text-body-base text-secondary max-w-md">
        Track company profiles, organizational hierarchies, and account-level metrics in the upcoming enterprise release.
      </p>
      <button className="mt-8 px-6 py-3 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary transition-colors shadow-md font-semibold">
        Import Accounts
      </button>
    </div>
  );
}
