import { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  orderBy, 
  addDoc, 
  serverTimestamp, 
  updateDoc, 
  doc, 
  arrayUnion 
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { EmergencyRequest } from '../types';
import { useAuth } from './AuthContext';

export const useEmergencyRequests = () => {
  const [requests, setRequests] = useState<EmergencyRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const q = query(
      collection(db, 'requests'),
      where('status', '==', 'active'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const newRequests = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as EmergencyRequest[];
        setRequests(newRequests);
        setLoading(false);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'requests');
      }
    );

    return () => unsubscribe();
  }, []);

  const createRequest = async (data: Omit<EmergencyRequest, 'id' | 'requesterId' | 'status' | 'createdAt' | 'acceptedBy'>) => {
    if (!user) return;
    try {
      const docRef = await addDoc(collection(db, 'requests'), {
        ...data,
        requesterId: user.uid,
        status: 'active',
        createdAt: serverTimestamp(),
        acceptedBy: [],
      });
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'requests');
    }
  };

  const acceptRequest = async (requestId: string) => {
    if (!user) return;
    try {
      const requestRef = doc(db, 'requests', requestId);
      await updateDoc(requestRef, {
        acceptedBy: arrayUnion(user.uid),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `requests/${requestId}`);
    }
  };

  const completeRequest = async (requestId: string) => {
     try {
      const requestRef = doc(db, 'requests', requestId);
      await updateDoc(requestRef, {
        status: 'completed',
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `requests/${requestId}`);
    }
  };

  return { requests, loading, createRequest, acceptRequest, completeRequest };
};
