import { Car, Instagram, Facebook, Twitter, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export const Footer = () => (
  <footer className="bg-slate-900 text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Car className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight font-display">VELOCITY</span>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed">
            Premium car rental services for business and leisure. Experience the road like never before with our high-end fleet.
          </p>
          <div className="flex gap-4">
            <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-indigo-600 transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-indigo-600 transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="bg-slate-800 p-2 rounded-lg hover:bg-indigo-600 transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><a href="#fleet" className="hover:text-white transition-colors">Our Fleet</a></li>
            <li><a href="#benefits" className="hover:text-white transition-colors">Benefits</a></li>
            <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
            <li><button onClick={() => toast.success("Special offers coming soon!")} className="hover:text-white transition-colors text-left">Special Offers</button></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><button onClick={() => toast.success("Help Center loading...")} className="hover:text-white transition-colors text-left">Help Center</button></li>
            <li><button onClick={() => toast.success("Terms of Service")} className="hover:text-white transition-colors text-left">Terms of Service</button></li>
            <li><button onClick={() => toast.success("Privacy Policy")} className="hover:text-white transition-colors text-left">Privacy Policy</button></li>
            <li><button onClick={() => toast.success("Rental Policy")} className="hover:text-white transition-colors text-left">Rental Policy</button></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-indigo-500" /> +1 (555) 123-4567</li>
            <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-indigo-500" /> support@velocity.com</li>
            <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-indigo-500" /> 123 Rental Way, San Francisco, CA</li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
        <p>© 2026 Velocity Rentals. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
