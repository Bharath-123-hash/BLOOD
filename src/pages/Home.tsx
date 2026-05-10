import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Shield, MapPin, Zap, ChevronRight, Activity, Users, Flame } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-red-600 px-6 py-12 text-white shadow-2xl shadow-red-200">
        <div className="absolute top-0 right-0 h-64 w-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-red-500/20 blur-3xl" />
        <div className="relative z-10 max-w-2xl space-y-6">
          <Badge variant="neutral" className="bg-white/20 text-white border-none backdrop-blur-md">
            Emergency Support Live
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tighter">
            Every Drop <span className="text-red-200 underline decoration-wavy decoration-red-300">Saves</span> a Life.
          </h1>
          <p className="text-red-50 text-lg md:text-xl font-medium opacity-90">
            Join the elite network of voluntary lifesavers. Connect instantly with emergency needs at your taluka level.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              size="lg" 
              className="bg-white text-red-600 hover:bg-red-50"
              onClick={() => navigate('/request')}
            >
              Raise SOS Alert
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10"
              onClick={() => navigate('/donors')}
            >
              Find Donors
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Droplets, label: 'Units Donated', value: '1,240+', color: 'text-red-500' },
          { icon: Users, label: 'Active Donors', value: '450+', color: 'text-blue-500' },
          { icon: Activity, label: 'Successful SOS', value: '98%', color: 'text-emerald-500' },
          { icon: MapPin, label: 'Active Talukas', value: '12+', color: 'text-amber-500' },
        ].map((stat, i) => (
          <Card key={i} className="flex flex-col items-center justify-center py-6 text-center space-y-2 border-zinc-100 hover:border-red-100 transition-colors">
            <stat.icon className={cn(stat.color, "opacity-20")} size={32} />
            <div className="text-2xl font-black text-zinc-900">{stat.value}</div>
            <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider">{stat.label}</div>
          </Card>
        ))}
      </section>

      {/* Emergency Radar (Placeholder for Map) */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
              <Zap className="text-red-600 fill-red-600" size={24} />
              Emergency Radar
            </h2>
            <p className="text-sm text-zinc-500 font-medium tracking-tight">Real-time alerts within 10km of your location</p>
          </div>
          <Button variant="ghost" className="text-red-600" onClick={() => navigate('/map')}>
            View Map <ChevronRight size={16} />
          </Button>
        </div>

        <div className="space-y-4">
          {[
            { hospital: 'Civil Hospital', group: 'O+', units: 2, urgency: 'High', time: '2m ago' },
            { hospital: 'City Care Clinic', group: 'B-', units: 1, urgency: 'Normal', time: '15m ago' },
          ].map((item, i) => (
            <Card key={i} className="flex items-center justify-between p-5 border-l-4 border-l-red-600 hover:bg-zinc-50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-5">
                <div className="h-14 w-14 rounded-2xl bg-red-50 flex flex-col items-center justify-center border border-red-100 group-hover:bg-red-600 transition-colors">
                  <span className="text-lg font-black text-red-600 group-hover:text-white leading-none">{item.group}</span>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-zinc-900">{item.hospital}</h3>
                  <div className="flex items-center gap-2">
                    <Badge variant={item.urgency === 'High' ? 'urgent' : 'warning'}>{item.urgency}</Badge>
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-tighter">{item.units} Units required</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-zinc-700">{item.time}</div>
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Active</div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Rakta-Seva */}
      <section className="bg-zinc-900 rounded-3xl p-8 text-white space-y-8 overflow-hidden relative">
        <div className="absolute bottom-0 right-0 h-48 w-48 bg-red-600/20 blur-[100px]" />
        <div className="max-w-xl">
          <h2 className="text-3xl font-black leading-tight italic">Beyond just an app, a duty to humanity.</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { icon: Shield, title: 'Identity Integrity', desc: 'Secure verification and privacy-first donor profiles.' },
            { icon: Zap, title: 'Golden Hour Response', desc: 'Optimized for speed to reach donors in under 5 minutes.' },
          ].map((feature, i) => (
            <div key={i} className="flex gap-4">
              <div className="mt-1 h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <feature.icon className="text-red-500" size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-white">{feature.title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
