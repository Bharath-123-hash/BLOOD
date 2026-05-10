import React, { useState, useEffect } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';
import { Droplet, MapPin, Search, Navigation, Compass } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Badge } from '@/src/components/ui/Badge';
import { useDonors } from '@/src/services/useDonors';
import { useEmergencyRequests } from '@/src/services/useEmergencyRequests';
import { BloodGroup } from '@/src/types';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

const DonorMarker = ({ donor }: { donor: any; key?: any }) => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [open, setOpen] = useState(false);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={donor.location}
        onClick={() => setOpen(true)}
      >
        <div className="relative group">
           <div className="absolute -inset-2 bg-red-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
           <div className="relative h-10 w-10 bg-white rounded-2xl flex items-center justify-center border-2 border-red-600 shadow-lg text-red-600 font-black text-xs">
             {donor.bloodGroup}
           </div>
        </div>
      </AdvancedMarker>
      {open && (
        <InfoWindow anchor={marker} onCloseClick={() => setOpen(false)}>
          <div className="p-2 space-y-2 max-w-[200px]">
             <h4 className="font-bold text-zinc-900">{donor.displayName || 'Active Donor'}</h4>
             <p className="text-xs text-zinc-500">{donor.area}</p>
             <Badge variant="success">Available</Badge>
             <Button size="sm" className="w-full text-[10px] h-8">Contact</Button>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const RequestMarker = ({ request, onAccept }: { request: any; onAccept: (id: string) => void; key?: any }) => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [open, setOpen] = useState(false);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={request.location}
        onClick={() => setOpen(true)}
      >
        <div className="relative animate-bounce">
           <div className="absolute -inset-4 bg-red-600/30 rounded-full blur-xl" />
           <div className="relative h-12 w-12 bg-red-600 rounded-full flex items-center justify-center border-4 border-white shadow-xl">
             <Droplet color="white" fill="white" size={24} />
           </div>
        </div>
      </AdvancedMarker>
      {open && (
        <InfoWindow anchor={marker} onCloseClick={() => setOpen(false)}>
          <div className="p-3 space-y-3 max-w-[240px]">
             <div className="flex items-center justify-between">
                <Badge variant="urgent">SOS {request.bloodGroup}</Badge>
                <span className="text-[10px] font-bold text-zinc-400">HIGH URGENCY</span>
             </div>
             <h4 className="font-black text-zinc-900 uppercase italic leading-tight">{request.hospitalName}</h4>
             <p className="text-xs text-zinc-500 font-medium">Require {request.units} units immediately for critical operation.</p>
             <Button 
               size="sm" 
               className="w-full shadow-red-200"
               onClick={() => onAccept(request.id)}
             >
               Accept SOS
             </Button>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const BloodMap = () => {
  const { donors } = useDonors();
  const { requests, acceptRequest } = useEmergencyRequests();
  const [center, setCenter] = useState({ lat: 12.9716, lng: 77.5946 }); // Default Bangalore
  const [zoom, setZoom] = useState(13);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setCenter({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      });
    }
  }, []);

  if (!hasValidKey) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] p-8 text-center space-y-6">
        <div className="h-24 w-24 bg-zinc-100 rounded-3xl flex items-center justify-center text-zinc-400">
           <Compass size={48} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-zinc-900 uppercase italic">Maps Integration Required</h2>
          <p className="text-sm text-zinc-500 max-w-sm font-medium leading-relaxed">
            To view live donor proximity, please add your Google Maps API key to the <span className="text-zinc-900 font-bold decoration-red-600 underline decoration-2">Secrets</span> panel as <code>GOOGLE_MAPS_PLATFORM_KEY</code>.
          </p>
        </div>
        <Button variant="outline" className="border-red-600 text-red-600">How to Setup?</Button>
      </div>
    );
  }

  return (
    <div className="relative h-[calc(100vh-140px)] w-full rounded-3xl overflow-hidden border border-zinc-200 shadow-xl shadow-zinc-200/20">
      <div className="absolute top-4 left-4 right-4 z-10 flex gap-2">
        <Card className="flex-1 px-4 py-3 flex items-center gap-3 backdrop-blur-md bg-white/90 shadow-2xl">
          <Search size={18} className="text-zinc-400" />
          <input 
            placeholder="Explore hospitals or areas..." 
            className="flex-1 bg-transparent border-none focus:outline-none text-sm font-bold placeholder:font-medium"
          />
        </Card>
        <Button size="icon" className="h-12 w-12 rounded-2xl shrink-0 backdrop-blur-md">
           <Navigation size={20} />
        </Button>
      </div>

      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          defaultCenter={center}
          defaultZoom={zoom}
          mapId="976e5d8df6d0d268" // Generic ID
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
          disableDefaultUI={true}
        >
          {donors.map((donor, idx) => donor.location && (
            <DonorMarker key={idx} donor={donor} />
          ))}

          {requests.map((request) => (
            <RequestMarker key={request.id} request={request} onAccept={acceptRequest} />
          ))}
        </Map>
      </APIProvider>

      {/* Floating Legend */}
      <div className="absolute bottom-6 left-6 space-y-2">
         <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-zinc-100 shadow-lg">
            <span className="h-3 w-3 rounded-full bg-red-600 animate-pulse" /> Emergency SOS
         </div>
         <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-zinc-100 shadow-lg">
            <span className="h-3 w-3 rounded-md bg-white border-2 border-red-600" /> Active Donor
         </div>
      </div>
    </div>
  );
};

export default BloodMap;
