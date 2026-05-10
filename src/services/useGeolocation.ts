import { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export const useGeolocation = () => {
  const { profile, updateProfile } = useAuth();
  const [coords, setCoords] = useState<{ lat: number, lng: number } | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const newCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setCoords(newCoords);

        // Update profile silently if it's been more than 5 minutes or changed significantly
        if (profile && (!profile.location || Math.abs(profile.location.lat - newCoords.lat) > 0.001)) {
           updateProfile({
             location: {
               ...newCoords,
               timestamp: Date.now()
             }
           });
        }
      },
      (err) => console.error("Geolocation error:", err),
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [profile]);

  return coords;
};
