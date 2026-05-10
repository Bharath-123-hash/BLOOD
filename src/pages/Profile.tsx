import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings, 
  Droplets, 
  Calendar, 
  MapPin, 
  Bell, 
  Shield, 
  LogOut, 
  Trash2, 
  CheckCircle2, 
  AlertCircle,
  Moon,
  Sun,
  ChevronRight,
  User,
  Phone
} from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { Avatar } from '@/src/components/ui/Avatar';
import { differenceInDays, parseISO, format } from 'date-fns';
import { COOLDOWN_DAYS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

const Profile = () => {
  const [isAvailable, setIsAvailable] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Mock user data
  const user = {
    name: 'Bharath Visaka',
    phoneNumber: '+91 98765 43210',
    bloodGroup: 'B+',
    area: 'Indiranagar, Bangalore',
    lastDonationDate: '2026-02-15',
    email: 'bharathvisaka149@gmail.com'
  };

  const daysSinceLastDonation = differenceInDays(new Date(), parseISO(user.lastDonationDate));
  const isCooledDown = daysSinceLastDonation >= COOLDOWN_DAYS;
  const remainingDays = COOLDOWN_DAYS - daysSinceLastDonation;

  return (
    <div className="space-y-8 pb-12">
      {/* Profile Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-zinc-900 tracking-tight italic">Profile</h1>
        <Button variant="ghost" size="icon" className="rounded-full bg-zinc-100">
          <Settings size={20} className="text-zinc-600" />
        </Button>
      </div>

      {/* User Card */}
      <Card className="relative overflow-hidden bg-zinc-900 text-white p-6 md:p-8">
        <div className="absolute top-0 right-0 h-40 w-40 bg-red-600/20 blur-[80px]" />
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
          <Avatar name={user.name} size="lg" className="h-24 w-24 border-4 border-white/10" />
          <div className="flex-1 text-center md:text-left space-y-2">
            <div className="flex flex-col md:flex-row md:items-center gap-2">
              <h2 className="text-2xl font-black tracking-tight">{user.name}</h2>
              <Badge variant="success" className="bg-emerald-500 text-white border-none w-fit mx-auto md:mx-0">Verified Donor</Badge>
            </div>
            <div className="flex flex-col gap-1 text-zinc-400 font-medium">
              <span className="flex items-center justify-center md:justify-start gap-2"><Phone size={14} /> {user.phoneNumber}</span>
              <span className="flex items-center justify-center md:justify-start gap-2"><MapPin size={14} /> {user.area}</span>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex flex-col items-center justify-center min-w-[100px] border border-white/5">
             <span className="text-3xl font-black text-red-500 tracking-tighter">{user.bloodGroup}</span>
             <span className="text-[10px] uppercase font-black text-white/60 tracking-widest leading-none">Group</span>
          </div>
        </div>
      </Card>

      {/* Availability Toggle */}
      <Card className="flex items-center justify-between p-6 border-zinc-100 shadow-xl shadow-zinc-100/50">
        <div className="flex items-center gap-4">
          <div className={cn(
            "p-3 rounded-2xl transition-colors",
            isAvailable ? "bg-emerald-50 text-emerald-600" : "bg-zinc-100 text-zinc-400"
          )}>
            <Droplets size={24} fill={isAvailable ? "currentColor" : "none"} />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-zinc-900">Current Availability</h3>
            <p className="text-xs font-medium text-zinc-500">Enable to receive emergency alerts</p>
          </div>
        </div>
        <button
          onClick={() => setIsAvailable(!isAvailable)}
          className={cn(
            "relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
            isAvailable ? "bg-emerald-500" : "bg-zinc-200"
          )}
        >
          <span
            className={cn(
              "pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
              isAvailable ? "translate-x-6" : "translate-x-0"
            )}
          />
        </button>
      </Card>

      {/* Donation Status */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-6 space-y-4 border-zinc-100">
          <div className="flex items-center gap-2 text-red-600">
            <Calendar size={20} />
            <h4 className="text-xs font-black uppercase tracking-widest">Last Donation</h4>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-black text-zinc-900">{format(parseISO(user.lastDonationDate), 'MMMM dd, yyyy')}</div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase">{daysSinceLastDonation} days ago</p>
          </div>
        </Card>

        <Card className={cn(
          "p-6 space-y-4 border-2 transition-all",
          isCooledDown ? "border-emerald-100 bg-emerald-50/30" : "border-red-100 bg-red-50/30"
        )}>
          <div className="flex items-center gap-2 text-zinc-900">
            {isCooledDown ? <CheckCircle2 className="text-emerald-600" size={20} /> : <AlertCircle className="text-red-600" size={20} />}
            <h4 className="text-xs font-black uppercase tracking-widest">Status</h4>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-black text-zinc-900">
              {isCooledDown ? 'Ready to Donate' : `${remainingDays} Days Waiting`}
            </div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase">
              {isCooledDown ? 'You are eligible to donate again' : 'Recovering from last donation'}
            </p>
          </div>
        </Card>
      </div>

      {/* Settings List */}
      <div className="space-y-3">
         <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] ml-2">Preferences</h4>
         {[
           { icon: Bell, label: 'Push Notifications', value: 'Enabled', variant: 'success' },
           { icon: Shield, label: 'Privacy & Security', value: 'Strict', variant: 'info' },
           { icon: Moon, label: 'Dark Mode', value: darkMode ? 'On' : 'Off', variant: 'neutral', action: () => setDarkMode(!darkMode) },
         ].map((item, i) => (
           <Card key={i} className="flex items-center justify-between p-4 border-zinc-100 hover:bg-zinc-50 transition-colors cursor-pointer group" onClick={item.action}>
             <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-600 group-hover:bg-white transition-colors">
                  <item.icon size={20} />
                </div>
                <span className="font-bold text-zinc-700">{item.label}</span>
             </div>
             <div className="flex items-center gap-3">
               <Badge variant={item.variant as any}>{item.value}</Badge>
               <ChevronRight size={16} className="text-zinc-300" />
             </div>
           </Card>
         ))}
      </div>

      {/* Danger Zone */}
      <div className="pt-8 space-y-4">
        <Button variant="ghost" className="w-full justify-start text-zinc-500 font-bold hover:text-red-600 hover:bg-red-50 rounded-2xl h-14">
          <LogOut size={20} className="mr-3" /> Sign Out
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start text-rose-400 font-bold hover:text-white hover:bg-rose-500 rounded-2xl h-14"
          onClick={() => setShowDeleteConfirm(true)}
        >
          <Trash2 size={20} className="mr-3" /> Delete Account
        </Button>
      </div>

      {/* Modals simulation would go here */}
    </div>
  );
};

export default Profile;
