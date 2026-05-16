import { Car, User as UserIcon } from 'lucide-react';

import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { auth } from '../../lib/firebase';
import { signOut } from 'firebase/auth';

export const Navbar = () => {
  const { currentUser, isAdmin } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Car className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900 font-display">VELOCITY</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#fleet" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Our Fleet</a>
            <a href="#benefits" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Benefits</a>
            <a href="#reviews" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Reviews</a>
            
            {isAdmin && (
              <Link to="/admin" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors">Admin Dashboard</Link>
            )}

            {currentUser ? (
              <div className="flex items-center gap-6">
                <Link to="/profile" className="flex items-center gap-2 group">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                    <UserIcon className="w-4 h-4 text-slate-600 group-hover:text-indigo-600" />
                  </div>
                  <span className="text-sm text-slate-500 font-medium group-hover:text-slate-900 transition-colors">
                    {currentUser.displayName || currentUser.email}
                  </span>
                </Link>
                <button onClick={handleLogout} className="btn-secondary py-2 px-5 text-sm">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary py-2 px-5 text-sm">Sign In</Link>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};
