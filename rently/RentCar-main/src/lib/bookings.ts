import { collection, getDocs, addDoc, updateDoc, doc, query, orderBy, where } from 'firebase/firestore';
import { db } from './firebase';

export interface Booking {
  id?: string;
  userId: string;
  userEmail: string;
  vehicleId: string;
  vehicleName: string;
  vehicleImage: string;
  pickupDate: string;
  returnDate: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

const BOOKINGS_COLLECTION = 'bookings';

export const createBooking = async (booking: Omit<Booking, 'id' | 'status' | 'createdAt'>) => {
  const newBooking: Omit<Booking, 'id'> = {
    ...booking,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  return await addDoc(collection(db, BOOKINGS_COLLECTION), newBooking);
};

export const getBookings = async () => {
  const q = query(collection(db, BOOKINGS_COLLECTION), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  const bookings: Booking[] = [];
  querySnapshot.forEach((doc) => {
    bookings.push({ id: doc.id, ...doc.data() } as Booking);
  });
  return bookings;
};

export const getUserBookings = async (userId: string) => {
  const q = query(
    collection(db, BOOKINGS_COLLECTION), 
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );
  const querySnapshot = await getDocs(q);
  const bookings: Booking[] = [];
  querySnapshot.forEach((doc) => {
    bookings.push({ id: doc.id, ...doc.data() } as Booking);
  });
  return bookings;
};

export const updateBookingStatus = async (id: string, status: Booking['status']) => {
  const docRef = doc(db, BOOKINGS_COLLECTION, id);
  return await updateDoc(docRef, { status });
};
