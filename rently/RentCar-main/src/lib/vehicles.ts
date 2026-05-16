import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from './firebase';

export interface Vehicle {
  id?: string;
  name: string;
  category: 'Economy' | 'Luxury' | 'SUV' | 'Convertible';
  price: number;
  image: string;
  seats: number;
  transmission: 'Auto' | 'Manual';
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
}


const VEHICLES_COLLECTION = 'vehicles';

const FALLBACK_VEHICLES: Vehicle[] = [
  {
    name: 'Tesla Model 3',
    category: 'Luxury',
    price: 89,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800',
    seats: 5,
    transmission: 'Auto',
    fuel: 'Electric',
  },
  {
    name: 'BMW X5',
    category: 'SUV',
    price: 120,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
    seats: 7,
    transmission: 'Auto',
    fuel: 'Diesel',
  },
  {
    name: 'Audi A4',
    category: 'Luxury',
    price: 75,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=800',
    seats: 5,
    transmission: 'Auto',
    fuel: 'Petrol',
  },
  {
    name: 'Volkswagen Golf',
    category: 'Economy',
    price: 45,
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
    seats: 5,
    transmission: 'Manual',
    fuel: 'Petrol',
  },
  {
    name: 'Ford Mustang',
    category: 'Convertible',
    price: 150,
    image: 'https://images.unsplash.com/photo-1584345604482-8135a2153300?auto=format&fit=crop&q=80&w=800',
    seats: 4,
    transmission: 'Auto',
    fuel: 'Petrol',
  },
  {
    name: 'Range Rover Sport',
    category: 'SUV',
    price: 180,
    image: 'https://images.unsplash.com/photo-1605898399783-1820b735e127?auto=format&fit=crop&q=80&w=800',
    seats: 5,
    transmission: 'Auto',
    fuel: 'Diesel',
  },
];

export const seedVehicles = async () => {
  for (const v of FALLBACK_VEHICLES) {
    await addVehicle(v);
  }
};

let vehiclesCache: Vehicle[] | null = null;
let lastFetchTime = 0;
const CACHE_DURATION = 30000; // 30 seconds

export const getVehicles = async (forceRefresh = false): Promise<Vehicle[]> => {
  const now = Date.now();
  if (!forceRefresh && vehiclesCache && (now - lastFetchTime < CACHE_DURATION)) {
    return vehiclesCache;
  }

  try {
    const querySnapshot = await getDocs(collection(db, VEHICLES_COLLECTION));
    const vehicles: Vehicle[] = [];
    querySnapshot.forEach((doc) => {
      vehicles.push({ id: doc.id, ...doc.data() } as Vehicle);
    });
    
    // Auto-seed if empty for demo purposes
    if (vehicles.length === 0) {
      await seedVehicles();
      return getVehicles(true);
    }
    
    vehiclesCache = vehicles;
    lastFetchTime = now;
    return vehicles;
  } catch (error) {
    console.error("Error fetching vehicles:", error);
    return FALLBACK_VEHICLES.map((v, i) => ({ ...v, id: String(i) }));
  }
};


export const addVehicle = async (vehicle: Omit<Vehicle, 'id'>) => {
  return await addDoc(collection(db, VEHICLES_COLLECTION), vehicle);
};

export const updateVehicle = async (id: string, vehicle: Partial<Vehicle>) => {
  const docRef = doc(db, VEHICLES_COLLECTION, id);
  return await updateDoc(docRef, vehicle);
};

export const deleteVehicle = async (id: string) => {
  const docRef = doc(db, VEHICLES_COLLECTION, id);
  return await deleteDoc(docRef);
};
