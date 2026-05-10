import React from 'react';
import { motion } from 'motion/react';
import { Bell, Droplet, UserCheck, AlertTriangle, ShieldAlert, History, ChevronRight } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { cn } from '@/src/lib/utils';

const Notifications = () => {
  const notifications = [
    {
      id: '1',
      type: 'emergency',
      title: 'CRITICAL: O+ Needed',
      message: 'Civil Hospital needs 2 units of O+ blood group immediately. Tap to accept.',
      time: '2m ago',
      isRead: false,
    },
    {
      id: '2',
      type: 'donor_accept',
      title: 'Donor Accepted',
      message: 'Vikram Singh has accepted your B- blood request for City Care Clinic.',
      time: '20m ago',
      isRead: true,
    },
    {
      id: '3',
      type: 'system',
      title: 'Monthly Goal Reached',
      message: 'Congratulations! Your community has reached the monthly donation goal.',
      time: '2h ago',
      isRead: true,
    },
    {
      id: '4',
      type: 'emergency',
      title: 'Emergency Alert: AB-',
      message: 'Metro Speciality Hospital has raised a request for AB- donors.',
      time: '5h ago',
      isRead: true,
    },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-zinc-900 tracking-tight italic">Alerts</h1>
          <p className="text-zinc-500 font-medium tracking-tight">Stay updated on emergencies & activities</p>
        </div>
        <Button variant="ghost" size="sm" className="text-red-600 font-bold">Mark all as read</Button>
      </div>

      <div className="space-y-4">
        {notifications.map((notif, i) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className={cn(
              "p-5 transition-all hover:bg-zinc-50 cursor-pointer border-zinc-100",
              !notif.isRead && "border-l-4 border-l-red-600 bg-red-50/10"
            )}>
              <div className="flex gap-4">
                <div className={cn(
                  "h-12 w-12 rounded-2xl flex items-center justify-center shrink-0",
                  notif.type === 'emergency' ? "bg-red-100 text-red-600" :
                  notif.type === 'donor_accept' ? "bg-emerald-100 text-emerald-600" :
                  "bg-blue-100 text-blue-600"
                )}>
                  {notif.type === 'emergency' ? <ShieldAlert size={24} /> :
                   notif.type === 'donor_accept' ? <UserCheck size={24} /> :
                   <Bell size={24} />}
                </div>
                
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className={cn("font-black text-zinc-900 uppercase tracking-tighter", !notif.isRead && "text-red-700")}>
                      {notif.title}
                    </h4>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">{notif.time}</span>
                  </div>
                  <p className="text-sm font-medium text-zinc-500 leading-relaxed pr-6 line-clamp-2">
                    {notif.message}
                  </p>
                </div>
                
                <div className="flex items-center">
                  <ChevronRight size={18} className="text-zinc-300" />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="pt-8 flex flex-col items-center gap-4">
        <div className="h-px w-20 bg-zinc-200" />
        <button className="flex items-center gap-2 text-xs font-black text-zinc-400 uppercase tracking-[0.2em] hover:text-zinc-900 transition-colors">
          <History size={14} /> View Notification History
        </button>
      </div>
    </div>
  );
};

export default Notifications;
