import React from 'react';
import { Navbar } from './Navbar';
import PageTransition from './PageTransition';

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pt-0 md:pt-16 pb-24 md:pb-0">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6">
        <PageTransition />
      </main>
    </div>
  );
};
