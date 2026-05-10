import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Droplets, Bell, User, Map as MapIcon, PlusSquare, LayoutDashboard } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Navbar = () => {
  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/donors', icon: Droplets, label: 'Donors' },
    { to: '/map', icon: MapIcon, label: 'Map' },
    { to: '/request', icon: PlusSquare, label: 'SOS' },
    { to: '/notifications', icon: Bell, label: 'Alerts' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-white/80 backdrop-blur-xl border-t border-zinc-100 px-2 py-3 pb-8 md:pb-3 md:top-0 md:bottom-auto md:border-t-0 md:border-b md:px-8">
      <div className="hidden md:flex items-center gap-2 mr-auto font-bold text-red-600 text-xl tracking-tight">
        <Droplets className="fill-current" />
        <span>Rakta-Seva</span>
      </div>
      
      <div className="flex items-center justify-around w-full md:w-auto md:gap-8">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-1 transition-all duration-200',
                isActive ? 'text-red-600 scale-110' : 'text-zinc-400 hover:text-zinc-600'
              )
            }
          >
            <div className="relative">
              <Icon size={24} strokeWidth={2.5} />
              {label === 'Alerts' && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white ring-2 ring-white">
                  3
                </span>
              )}
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider md:hidden">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
