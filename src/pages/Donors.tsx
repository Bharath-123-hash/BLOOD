import React, { useState } from 'react';
import { Search, Filter, Phone, CheckCircle2, ChevronRight, UserCheck, ShieldCheck, MapPin } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { Avatar } from '@/src/components/ui/Avatar';
import { BLOOD_GROUPS, COMPATIBILITY_MAP } from '@/src/constants';
import { cn } from '@/src/lib/utils';

const Donors = () => {
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [compatibilityMode, setCompatibilityMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { donors: realDonors, loading } = useDonors();

  const filteredDonors = realDonors.filter(donor => {
    if (selectedGroup) {
      if (compatibilityMode) {
        return COMPATIBILITY_MAP[donor.bloodGroup]?.includes(selectedGroup);
      }
      return donor.bloodGroup === selectedGroup;
    }
    return true;
  }).filter(donor => (donor.displayName || donor.phoneNumber).toLowerCase().includes(searchQuery.toLowerCase()));

  if (loading) {
    return <div className="flex items-center justify-center h-[60vh]">Loading donors...</div>;
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-zinc-900 tracking-tight">Donor Directory</h1>
        <p className="text-zinc-500 font-medium tracking-tight">Verified voluntary blood donors in your city</p>
      </div>

      {/* Search and Compatibility Toggle */}
      <div className="space-y-4 sticky top-16 md:top-20 z-30 bg-zinc-50/80 backdrop-blur-md py-2">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <input
            type="text"
            placeholder="Search donors by name or area..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-zinc-200 bg-white shadow-sm focus:ring-4 focus:ring-red-500/10 focus:border-red-500 focus:outline-none transition-all font-medium"
          />
        </div>

        <div className="flex items-center justify-between px-1">
          <button 
            onClick={() => setCompatibilityMode(!compatibilityMode)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold transition-all",
              compatibilityMode 
                ? "bg-red-50 border-red-200 text-red-600" 
                : "bg-white border-zinc-200 text-zinc-500"
            )}
          >
            <ShieldCheck size={16} />
            Show Compatible Only
          </button>
          <div className="text-[10px] uppercase font-black text-zinc-400 tracking-widest">
            {filteredDonors.length} RESULTS
          </div>
        </div>

        {/* Blood Group Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedGroup(null)}
            className={cn(
              "shrink-0 px-5 py-2 rounded-xl text-sm font-bold transition-all",
              selectedGroup === null 
                ? "bg-zinc-900 text-white shadow-lg" 
                : "bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300"
            )}
          >
            All
          </button>
          {BLOOD_GROUPS.map(group => (
            <button
              key={group}
              onClick={() => setSelectedGroup(group)}
              className={cn(
                "shrink-0 px-5 py-2 rounded-xl text-sm font-bold transition-all",
                selectedGroup === group 
                  ? "bg-red-600 text-white shadow-lg shadow-red-100" 
                  : "bg-white border border-zinc-200 text-zinc-600 hover:border-red-200"
              )}
            >
              {group}
            </button>
          ))}
        </div>
      </div>

      {/* Donor List */}
      <div className="grid gap-4">
        {filteredDonors.length > 0 ? (
          filteredDonors.map((donor, idx) => (
            <Card 
              key={idx} 
              className={cn(
                "group relative overflow-hidden transition-all duration-300 hover:scale-[1.02] border-zinc-100",
                !donor.isAvailable && "opacity-75 grayscale"
              )}
            >
              <div className="flex items-start gap-4">
                <div className="relative">
                  <Avatar name={donor.displayName || 'Donor'} size="lg" className="border-red-50" />
                  <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                    <CheckCircle2 className="text-emerald-500 fill-white" size={18} />
                  </div>
                </div>
                
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-zinc-900 group-hover:text-red-600 transition-colors uppercase tracking-tight">
                      {donor.displayName || donor.phoneNumber}
                    </h3>
                    <div className="flex flex-col items-end">
                      <span className="text-xl font-black text-red-600 tracking-tighter leading-none">{donor.bloodGroup}</span>
                      <span className="text-[10px] font-bold text-zinc-400 uppercase">Group</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-bold text-zinc-500 uppercase tracking-tighter">
                    <span className="flex items-center gap-1"><MapPin size={12} className="text-red-400" /> {donor.area || 'Unknown Location'}</span>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-2">
                    <Badge variant={donor.isAvailable ? 'success' : 'neutral'}>
                      {donor.isAvailable ? 'Available Now' : 'Busy'}
                    </Badge>
                  </div>
                </div>
              </div>

              {donor.isAvailable && (
                <div className="mt-5 pt-4 border-t border-zinc-50 flex gap-3">
                  <Button className="flex-1 rounded-xl shadow-none font-bold" size="sm">
                    Connect
                  </Button>
                  <Button variant="outline" className="flex-1 rounded-xl shadow-none font-bold border-zinc-200 text-zinc-600" size="sm">
                    View Profile
                  </Button>
                </div>
              )}
            </Card>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="h-20 w-20 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-400">
              <Search size={40} />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-zinc-900 italic underline decoration-red-600 decoration-4">Zero Donors Found</h3>
              <p className="text-zinc-500 text-sm max-w-[240px] font-medium">Try adjusting your filters or expanding your search radius.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Donors;
