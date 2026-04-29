import React from 'react';

export default function Analytics() {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center h-full min-h-[60vh] text-center">
      <div className="w-24 h-24 bg-surface-container rounded-full flex items-center justify-center mb-6 shadow-sm">
        <span className="material-symbols-outlined text-primary-container" style={{ fontSize: '48px' }}>insights</span>
      </div>
      <h2 className="font-headline-md text-3xl text-on-surface mb-2">Advanced Analytics</h2>
      <p className="font-body-sm text-body-base text-secondary max-w-md">
        Deep dive into pipeline velocity, conversion metrics, and revenue forecasting powered by AI.
      </p>
      <div className="mt-8 flex gap-4">
        <button className="px-6 py-3 rounded-xl bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors shadow-sm font-semibold">
          View Dashboards
        </button>
        <button className="px-6 py-3 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary transition-colors shadow-md font-semibold">
          Create Custom Report
        </button>
      </div>
    </div>
  );
}
