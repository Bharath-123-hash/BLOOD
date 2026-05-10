import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  PlusSquare, 
  CheckCircle2, 
  AlertCircle, 
  BarChart3, 
  Search, 
  MoreVertical,
  Activity,
  History,
  ShieldCheck,
  TrendingUp,
  MapPin
} from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { Avatar } from '@/src/components/ui/Avatar';
import { cn } from '@/src/lib/utils';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Donors', value: '458', icon: Users, color: 'text-blue-600', trend: '+12%' },
    { label: 'Active SOS', value: '14', icon: PlusSquare, color: 'text-red-600', trend: '-2%' },
    { label: 'Donations', value: '89', icon: CheckCircle2, color: 'text-emerald-600', trend: '+18%' },
    { label: 'Incidents', value: '3', icon: ShieldCheck, color: 'text-amber-600', trend: '0%' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-zinc-900 tracking-tight flex items-center gap-3 italic">
            <BarChart3 className="text-red-600" /> Control Panel
          </h1>
          <p className="text-zinc-500 font-medium tracking-tight">System administration & ecosystem metrics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="font-bold border-zinc-200">Export CSV</Button>
          <Button size="sm" className="font-bold">System Status</Button>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="space-y-4 border-zinc-100 p-5">
            <div className="flex items-center justify-between">
              <div className={cn("p-2 rounded-xl bg-white shadow-sm border border-zinc-50", stat.color)}>
                <stat.icon size={20} />
              </div>
              <Badge variant={parseFloat(stat.trend) >= 0 ? 'success' : 'error'} className="text-[10px]">
                {stat.trend}
              </Badge>
            </div>
            <div className="space-y-0.5">
              <div className="text-3xl font-black text-zinc-900 tracking-tighter">{stat.value}</div>
              <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest leading-none">{stat.label}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 space-y-6 p-6 border-zinc-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-zinc-900 uppercase tracking-tight flex items-center gap-2 italic">
              <Activity className="text-emerald-600" size={20} /> Live Activity
            </h3>
            <Button variant="ghost" size="sm" className="text-zinc-400">View All</Button>
          </div>
          
          <div className="space-y-0">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="flex items-center gap-4 py-4 border-b border-zinc-50 last:border-0 hover:bg-zinc-50/50 px-2 rounded-xl transition-colors group cursor-pointer">
                <Avatar name="User" size="sm" className="group-hover:scale-110 transition-transform" />
                <div className="flex-1 space-y-0.5">
                  <div className="text-sm font-bold text-zinc-900 leading-none">
                    <span className="text-red-600">Vikram S.</span> accepted SOS from <span className="text-zinc-500 italic">Civil Hospital</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">
                    <MapPin size={10} /> Indiranagar • 2m ago
                  </div>
                </div>
                <Badge variant="success">Completed</Badge>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-300 hover:text-zinc-900"><MoreVertical size={16} /></Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Lists / Sidebar */}
        <div className="space-y-8">
          <Card className="p-6 space-y-6 border-zinc-100">
            <h3 className="text-lg font-black text-zinc-900 uppercase tracking-tight flex items-center gap-2 italic">
              <TrendingUp className="text-blue-600" size={20} /> Blood Stock
            </h3>
            <div className="space-y-4">
              {['O+', 'B+', 'A-', 'AB+'].map((group) => (
                <div key={group} className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    <span>Group {group}</span>
                    <span>Ready</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.random() * 100}%` }}
                      className="h-full bg-red-600"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 bg-zinc-900 text-white space-y-4 text-center">
            <div className="h-16 w-16 bg-red-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-red-500/20">
               <History size={32} />
            </div>
            <div className="space-y-1">
              <h4 className="font-black italic">Weekly Summary</h4>
              <p className="text-xs text-zinc-400 font-medium">Your system saved <span className="text-red-500">42 lives</span> this week across 3 talukas.</p>
            </div>
            <Button size="sm" className="w-full bg-white text-zinc-900 hover:bg-zinc-200">View Report</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
