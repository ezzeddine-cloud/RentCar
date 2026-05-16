import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';

export interface UserProfile {
  uid: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  updatedAt: number;
}

const USERS_COLLECTION = 'users';

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  try {
    const docRef = doc(db, USERS_COLLECTION, uid);
    // Use getDoc with a preference for server but fallback to cache
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as UserProfile;
    }
    return null;
  } catch (error: any) {
    console.error("Error fetching user profile:", error);
    // If it's a "client is offline" error, it's already handled by persistent cache if data exists
    return null;
  }
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>) => {
  try {
    const docRef = doc(db, USERS_COLLECTION, uid);
    // Use setDoc with merge: true - this creates if missing OR updates if exists
    // This is more resilient as it doesn't require a preceding 'get'
    return await setDoc(docRef, { 
      ...data, 
      uid, 
      updatedAt: Date.now() 
    }, { merge: true });
  } catch (error) {
    console.error("Error updating profile in Firestore:", error);
    throw error;
  }
};


