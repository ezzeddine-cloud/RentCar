import { Shield, Clock, MapPin, Star, ChevronRight, Calendar, Users, Fuel, Gauge, X, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Vehicle, getVehicles } from '../lib/vehicles';
import { getLocations, Location } from '../lib/locations';
import { createBooking } from '../lib/bookings';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const Hero = () => (
  <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <div className="absolute inset-0 -z-10">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-50/50 rounded-l-[100px] transform translate-x-20" />
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold tracking-wider uppercase mb-6">
            Premium Car Rental
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
            Drive the <span className="text-indigo-600">Experience</span>, Not Just the Car.
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            Unlock the freedom of the open road with our premium fleet. From sleek city cars to rugged adventure SUVs, we have the perfect ride for your next journey.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#fleet" className="btn-primary flex items-center gap-2">
              Browse Fleet <ChevronRight className="w-4 h-4" />
            </a>
            <a href="#benefits" className="btn-secondary">Learn More</a>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?img=${i + 10}`}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-white"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 text-amber-500 mb-0.5">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-slate-600 font-medium">Trusted by 10,000+ drivers</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200"
            alt="Luxury Car"
            className="rounded-[40px] shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-2xl max-w-[240px]">
            <div className="flex items-center gap-4 mb-3">
              <div className="bg-emerald-100 p-2 rounded-lg">
                <Shield className="text-emerald-600 w-5 h-5" />
              </div>
              <span className="font-bold text-slate-900">Fully Insured</span>
            </div>
            <p className="text-xs text-slate-500">Drive with peace of mind. All our rentals include premium insurance coverage.</p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const BookingWidget = ({ onSearch }: { onSearch: (location: string) => void }) => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState('');

  useEffect(() => {
    getLocations().then(data => {
      setLocations(data);
      if (data.length > 0) setSelectedLocation(data[0].name);
    });
  }, []);

  return (
    <section className="relative -mt-12 z-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 lg:p-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-3 h-3" /> Pickup Location
              </label>
              <select 
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 transition-all"
              >
                {locations.map(loc => (
                  <option key={loc.id || loc.name} value={loc.name}>{loc.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Calendar className="w-3 h-3" /> Pickup Date
              </label>
              <input type="date" className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Calendar className="w-3 h-3" /> Return Date
              </label>
              <input type="date" className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="flex items-end">
              <button 
                onClick={() => {
                  onSearch(selectedLocation);
                  toast.success(`Showing results for ${selectedLocation}`);
                  document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary w-full py-3.5 shadow-lg shadow-indigo-200"
              >
                Search Availability
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const BookingModal = ({ vehicle, onClose }: { vehicle: Vehicle; onClose: () => void }) => {
  const { currentUser } = useAuth();
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    if (pickupDate && returnDate) {
      const start = new Date(pickupDate);
      const end = new Date(returnDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
      setTotalPrice(diffDays * vehicle.price);
    }
  }, [pickupDate, returnDate, vehicle.price]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      toast.error("Please login to book a car");
      return;
    }

    setLoading(true);
    try {
      await createBooking({
        userId: currentUser.uid,
        userEmail: currentUser.email!,
        vehicleId: vehicle.id!,
        vehicleName: vehicle.name,
        vehicleImage: vehicle.image,
        pickupDate,
        returnDate,
        totalPrice,
      });
      toast.success("Booking request sent successfully!");
      onClose();
    } catch (error) {
      toast.error("Failed to send booking request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-[40px] shadow-2xl w-full max-w-2xl overflow-hidden"
      >
        <div className="relative h-48 overflow-hidden">
          <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover" />
          <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-white/20 backdrop-blur-md text-white rounded-full hover:bg-white/40 transition-all">
            <X className="w-6 h-6" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-900/80 to-transparent">
            <h2 className="text-3xl font-bold text-white font-display">{vehicle.name}</h2>
          </div>
        </div>

        <form onSubmit={handleBooking} className="p-8 lg:p-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Calendar className="w-3 h-3 text-indigo-500" /> Pickup Date
              </label>
              <input 
                type="date" 
                required 
                min={new Date().toISOString().split('T')[0]}
                value={pickupDate}
                onChange={e => setPickupDate(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-2xl py-4 px-5 text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 transition-all" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Calendar className="w-3 h-3 text-rose-500" /> Return Date
              </label>
              <input 
                type="date" 
                required 
                min={pickupDate || new Date().toISOString().split('T')[0]}
                value={returnDate}
                onChange={e => setReturnDate(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-2xl py-4 px-5 text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 transition-all" 
              />
            </div>
          </div>

          <div className="bg-slate-50 rounded-3xl p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-3 rounded-2xl">
                <CreditCard className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Price</p>
                <p className="text-3xl font-extrabold text-slate-900">${totalPrice}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-slate-600">${vehicle.price} <span className="text-slate-400 font-medium">/ day</span></p>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button type="button" onClick={onClose} className="btn-secondary flex-1 py-4">Cancel</button>
            <button 
              type="submit" 
              disabled={loading || !totalPrice}
              className="btn-primary flex-1 py-4 shadow-xl shadow-indigo-100 disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const Fleet = ({ searchLocation }: { searchLocation?: string }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      const data = await getVehicles();
      setVehicles(data);
      setLoading(false);
    };
    fetchVehicles();
  }, []);

  const categories = ['All', 'Economy', 'Luxury', 'SUV', 'Convertible'];
  
  const filteredVehicles = vehicles.filter(v => {
    const matchesCategory = activeCategory === 'All' || v.category === activeCategory;
    return matchesCategory;
  });

  return (
    <section id="fleet" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 font-display">Our Premium Fleet</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Choose from our wide range of meticulously maintained vehicles, from fuel-efficient compacts to high-end luxury sedans.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map((vehicle) => (
              <motion.div
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                key={vehicle.id}
                className="group bg-white rounded-[32px] border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold text-indigo-600 uppercase tracking-wider">
                      {vehicle.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{vehicle.name}</h3>
                      <div className="flex items-center gap-4 text-slate-400 text-sm">
                        <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {vehicle.seats}</span>
                        <span className="flex items-center gap-1"><Gauge className="w-4 h-4" /> {vehicle.transmission}</span>
                        <span className="flex items-center gap-1"><Fuel className="w-4 h-4" /> {vehicle.fuel}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-indigo-600">${vehicle.price}</span>
                      <span className="text-slate-400 text-xs block">/ day</span>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-slate-50 flex gap-3">
                    <button 
                      onClick={() => setSelectedVehicle(vehicle)}
                      className="btn-primary flex-1 py-2.5 text-sm"
                    >
                      Rent Now
                    </button>
                    <button className="btn-secondary px-4 py-2.5"><ChevronRight className="w-4 h-4" /></button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedVehicle && (
          <BookingModal vehicle={selectedVehicle} onClose={() => setSelectedVehicle(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

const Benefits = () => (
  <section id="benefits" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 mb-6 font-display">Why Choose Velocity?</h2>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed">
            We've reimagined the car rental experience to be as smooth as the cars we rent. No long queues, no hidden fees, just pure driving pleasure.
          </p>
          
          <div className="space-y-8">
            {[
              { icon: <Clock className="w-6 h-6 text-indigo-600" />, title: '24/7 Roadside Assistance', desc: 'We are always here to help you, no matter where you are or what time it is.' },
              { icon: <Shield className="w-6 h-6 text-indigo-600" />, title: 'Premium Insurance Included', desc: 'Your safety is our priority. All rentals come with comprehensive coverage.' },
              { icon: <MapPin className="w-6 h-6 text-indigo-600" />, title: 'Flexible Pickup Locations', desc: 'Pick up your car at the airport, your hotel, or any of our city locations.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex-shrink-0 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 h-fit">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h4>
                  <p className="text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-square rounded-[60px] overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1200"
              alt="Driving"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -top-10 -right-10 bg-indigo-600 p-10 rounded-[40px] shadow-2xl hidden lg:block">
            <div className="text-white text-center">
              <span className="text-5xl font-bold block mb-1">15+</span>
              <span className="text-sm font-medium opacity-80 uppercase tracking-widest">Years Experience</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const REVIEWS = [
  {
    name: 'Sarah Johnson',
    role: 'Business Traveler',
    content: 'The booking process was incredibly smooth. The car was spotless and ready for me at the airport. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Family Vacation',
    content: 'Great selection of SUVs. We rented an X5 for our mountain trip and it was perfect. Excellent customer service.',
    rating: 5,
  },
  {
    name: 'Emma Williams',
    role: 'Weekend Getaway',
    content: 'Affordable prices and no hidden fees. The Tesla Model 3 was a dream to drive. Will definitely use Velocity again.',
    rating: 4,
  },
];

const Reviews = () => (
  <section id="reviews" className="py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4 font-display">What Our Drivers Say</h2>
        <p className="text-slate-500">Real experiences from our community of travelers.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {REVIEWS.map((review, i) => (
          <div key={i} className="bg-slate-50 p-8 rounded-[32px] border border-slate-100 flex flex-col">
            <div className="flex items-center gap-1 text-amber-500 mb-6">
              {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <p className="text-slate-700 italic mb-8 flex-grow">"{review.content}"</p>
            <div className="flex items-center gap-4">
              <img
                src={`https://i.pravatar.cc/100?img=${i + 20}`}
                alt={review.name}
                className="w-12 h-12 rounded-full"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-bold text-slate-900">{review.name}</h4>
                <p className="text-xs text-slate-500">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const HomePage = () => {
  const [searchLocation, setSearchLocation] = useState('');

  return (
    <main>
      <Hero />
      <BookingWidget onSearch={setSearchLocation} />
      <Fleet searchLocation={searchLocation} />
      <Benefits />
      <Reviews />
    </main>
  );
};
