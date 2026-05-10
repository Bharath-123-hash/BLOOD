import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Droplet, Phone, Building2, UserCircle, Send, CheckCircle2 } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Badge } from '@/src/components/ui/Badge';
import { BLOOD_GROUPS } from '@/src/constants';
import { cn } from '@/src/lib/utils';
import { useEmergencyRequests } from '@/src/services/useEmergencyRequests';
import { useAuth } from '@/src/services/AuthContext';
import { useToasts } from '@/src/services/ToastContext';
import { BloodGroup } from '@/src/types';

const RequestSOS = () => {
  const [step, setStep] = useState(1);
  const { user } = useAuth();
  const { createRequest } = useEmergencyRequests();
  const { showToast } = useToasts();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    hospitalName: '',
    bloodGroup: '' as BloodGroup,
    units: 1,
    contactNumber: '',
    urgency: 'Normal' as 'Normal' | 'High',
    patientName: '',
    location: { lat: 12.9716, lng: 77.5946, address: 'Bangalore General Hospital' }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast({ title: 'Authentication Required', message: 'Please sign in to request blood.', type: 'error' });
      return;
    }
    
    setLoading(true);
    try {
      await createRequest(formData);
      setStep(3); // Success step
      showToast({ title: 'Alert Broadcasted', message: 'Nearby donors have been notified.', type: 'emergency' });
    } catch (error) {
       console.error(error);
       showToast({ title: 'Request Failed', message: 'Something went wrong. Please try again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (step === 3) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-6 px-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="h-24 w-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600"
        >
          <CheckCircle2 size={56} strokeWidth={3} />
        </motion.div>
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-zinc-900 tracking-tight uppercase italic">Alert Broadcasted!</h1>
          <p className="text-zinc-500 font-medium max-w-xs mx-auto">
            Your emergency request has been sent to all compatible donors within 10km. Help is on the way.
          </p>
        </div>
        <div className="pt-4 flex flex-col gap-3 w-full max-w-sm">
          <Button size="lg" className="w-full">Track Volunteers</Button>
          <Button variant="ghost" className="w-full text-zinc-500 font-bold" onClick={() => setStep(1)}>New Request</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-12">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest animate-pulse">
          <AlertCircle size={14} /> Critical Request
        </div>
        <h1 className="text-4xl font-black text-zinc-900 tracking-tight">Raise SOS Alert</h1>
        <p className="text-zinc-500 font-medium text-lg leading-tight tracking-tight">
          Broadcast an emergency need to nearby donors instantly. Every second counts.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-6">
          {/* Blood Group Selection */}
          <div className="space-y-4">
            <label className="text-sm font-black text-zinc-900 uppercase tracking-widest flex items-center gap-2">
              <Droplet className="text-red-600" size={18} /> Required Blood Group
            </label>
            <div className="grid grid-cols-4 gap-2">
              {BLOOD_GROUPS.map(group => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setFormData({ ...formData, bloodGroup: group })}
                  className={cn(
                    "h-14 rounded-2xl font-black text-lg transition-all border-2",
                    formData.bloodGroup === group 
                      ? "bg-red-600 border-red-600 text-white shadow-lg shadow-red-200" 
                      : "bg-white border-zinc-100 text-zinc-400 hover:border-red-100 hover:text-red-600"
                  )}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Input 
              label="HOSPITAL NAME" 
              placeholder="e.g. Civil Hospital"
              icon={<Building2 size={18} />}
              required
              value={formData.hospitalName}
              onChange={(e) => setFormData({ ...formData, hospitalName: e.target.value })}
            />
            <Input 
              label="UNITS REQUIRED" 
              type="number" 
              min="1"
              max="10"
              icon={<UserCircle size={18} />}
              required
              value={formData.units}
              onChange={(e) => setFormData({ ...formData, units: parseInt(e.target.value) })}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
             <Input 
              label="CONTACT NUMBER" 
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              icon={<Phone size={18} />}
              required
              value={formData.contactNumber}
              onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
            />
             <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 ml-1 uppercase">Urgency Level</label>
              <div className="flex gap-2">
                {['Normal', 'High'].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setFormData({ ...formData, urgency: level as 'Normal' | 'High' })}
                    className={cn(
                      "flex-1 py-3 rounded-xl font-bold transition-all border-2",
                      formData.urgency === level 
                        ? (level === 'High' ? "bg-red-600 border-red-600 text-white" : "bg-zinc-900 border-zinc-900 text-white")
                        : "bg-white border-zinc-100 text-zinc-400"
                    )}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Input 
            label="PATIENT NAME (OPTIONAL)" 
            placeholder="For donor verification"
            icon={<UserCircle size={18} />}
            value={formData.patientName}
             onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
          />
        </div>

        <div className="pt-6 border-t border-zinc-100">
          <Button 
            disabled={!formData.bloodGroup || !formData.hospitalName || loading} 
            size="lg" 
            className="w-full h-16 text-xl rounded-2xl group shadow-red-200"
          >
            {loading ? 'Processing...' : 'Broadcast SOS Now'}
            <Send className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
          </Button>
          <p className="text-center text-xs font-bold text-zinc-400 mt-4 uppercase tracking-widest leading-relaxed">
            By clicking above, you confirm this is a genuine medical emergency.<br/>False alerts may lead to temporary account suspension.
          </p>
        </div>
      </form>
    </div>
  );
};

export default RequestSOS;
