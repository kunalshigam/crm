import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function MainLayout() {
  return (
    <div className="bg-background text-on-background font-body-base antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen flex">
      <Sidebar />
      <Topbar />
      <main className="flex-1 md:ml-52 lg:ml-56 pt-20 md:pt-8 px-4 md:px-gutter pb-margin-page max-w-container-max mx-auto w-full">
        <Outlet />
      </main>
    </div>
  );
}
