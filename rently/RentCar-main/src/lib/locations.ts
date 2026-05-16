import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from './firebase';

export interface Location {
  id?: string;
  name: string;
}

const LOCATIONS_COLLECTION = 'locations';

const FALLBACK_LOCATIONS: Location[] = [
  { name: 'San Francisco Airport (SFO)' },
  { name: 'Los Angeles Airport (LAX)' },
  { name: 'New York (JFK)' },
  { name: 'Miami International (MIA)' },
];

let locationsCache: Location[] | null = null;
let lastFetchTime = 0;
const CACHE_DURATION = 60000; // 60 seconds

export const getLocations = async (forceRefresh = false): Promise<Location[]> => {
  const now = Date.now();
  if (!forceRefresh && locationsCache && (now - lastFetchTime < CACHE_DURATION)) {
    return locationsCache;
  }

  try {
    const querySnapshot = await getDocs(collection(db, LOCATIONS_COLLECTION));
    const locations: Location[] = [];
    querySnapshot.forEach((doc) => {
      locations.push({ id: doc.id, ...doc.data() } as Location);
    });
    
    if (locations.length === 0) {
      return FALLBACK_LOCATIONS;
    }
    
    locationsCache = locations;
    lastFetchTime = now;
    return locations;
  } catch (error) {
    console.error("Error fetching locations:", error);
    return FALLBACK_LOCATIONS;
  }
};


export const addLocation = async (location: Omit<Location, 'id'>) => {
  return await addDoc(collection(db, LOCATIONS_COLLECTION), location);
};

export const deleteLocation = async (id: string) => {
  const docRef = doc(db, LOCATIONS_COLLECTION, id);
  return await deleteDoc(docRef);
};
