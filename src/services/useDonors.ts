import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { UserProfile } from '../types';

export const useDonors = () => {
  const [donors, setDonors] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, we might limit this or use geo-queries
    const q = query(
      collection(db, 'users'),
      where('isAvailable', '==', true)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const donorList = snapshot.docs.map((doc) => ({
          ...doc.data(),
        })) as UserProfile[];
        setDonors(donorList);
        setLoading(false);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'users');
      }
    );

    return () => unsubscribe();
  }, []);

  return { donors, loading };
};
