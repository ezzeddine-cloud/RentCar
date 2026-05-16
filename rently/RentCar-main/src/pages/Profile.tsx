import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { User as UserIcon, Mail, Shield, Calendar, MapPin, Settings, X, Camera, Phone, Home, Upload, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { updateProfile } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../lib/firebase';
import { getUserProfile, updateUserProfile, type UserProfile } from '../lib/user';
import toast from 'react-hot-toast';


export const Profile = () => {
  const { currentUser, isAdmin } = useAuth();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [profileData, setProfileData] = useState<UserProfile | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [photoURL, setPhotoURL] = useState(currentUser?.photoURL || '');

  useEffect(() => {
    if (currentUser) {
      getUserProfile(currentUser.uid).then(data => {
        if (data) {
          setProfileData(data);
          setFirstName(data.firstName || '');
          setLastName(data.lastName || '');
          setPhone(data.phone || '');
          setAddress(data.address || '');
          setCity(data.city || '');
        } else {
          const names = currentUser.displayName?.split(' ') || [];
          setFirstName(names[0] || '');
          setLastName(names.slice(1).join(' ') || '');
        }
      });
    }
  }, [currentUser]);

  if (!currentUser) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type and size
    if (!file.type.startsWith('image/')) {
      toast.error("Please upload an image file");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("File is too large. Max size is 2MB");
      return;
    }

    setUploading(true);
    try {
      const storageRef = ref(storage, `avatars/${currentUser.uid}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setPhotoURL(url);
      toast.success("Photo uploaded! Click 'Update Profile' to save.");
    } catch (error) {
      console.error(error);
      toast.error("Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      toast.error("You must be logged in");
      return;
    }
    
    setLoading(true);
    console.log("Starting profile update...");
    
    try {
      // 1. Update Firebase Auth (Photo & Display Name)
      // This is the part that might be slow or failing
      await updateProfile(currentUser, {
        displayName: `${firstName} ${lastName}`.trim(),
        photoURL: photoURL
      });
      console.log("Auth profile updated");

      // 2. Update Firestore (Extended Data)
      await updateUserProfile(currentUser.uid, {
        firstName,
        lastName,
        phone,
        address,
        city,
      });
      console.log("Firestore profile updated");

      const updated = await getUserProfile(currentUser.uid);
      setProfileData(updated);
      
      toast.success("Profile updated successfully!");
      setIsEditModalOpen(false);
    } catch (error: any) {
      console.error("Profile update error:", error);
      toast.error(error.message || "Failed to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  const stats = [
    { label: 'Member Since', value: new Date(currentUser.metadata.creationTime || '').toLocaleDateString(), icon: <Calendar className="w-5 h-5" /> },
    { label: 'Account Type', value: isAdmin ? 'Administrator' : 'Standard User', icon: <Shield className="w-5 h-5" /> },
    { label: 'Location', value: profileData?.city || 'Not set', icon: <MapPin className="w-5 h-5" /> },
  ];

  const infoBlocks = [
    { label: 'Phone Number', value: profileData?.phone || 'Not provided', icon: <Phone className="w-4 h-4" /> },
    { label: 'Address', value: profileData?.address || 'Not provided', icon: <Home className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] shadow-xl border border-slate-100 overflow-hidden"
        >
          {/* Header/Cover */}
          <div className="h-40 bg-indigo-600 relative">
            <div className="absolute -bottom-16 left-10">
              <div className="group relative w-32 h-32 bg-white rounded-3xl p-1 shadow-2xl">
                <div className="w-full h-full bg-slate-100 rounded-2xl flex items-center justify-center overflow-hidden">
                  {currentUser.photoURL ? (
                    <img src={currentUser.photoURL} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <UserIcon className="w-12 h-12 text-slate-400" />
                  )}
                </div>
                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  className="absolute inset-0 bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"
                >
                  <Camera className="w-8 h-8" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-20 pb-10 px-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">{currentUser.displayName || 'Anonymous User'}</h1>
                <div className="flex flex-wrap gap-4 mt-2">
                  <p className="text-slate-500 flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4" /> {currentUser.email}
                  </p>
                  {profileData?.phone && (
                    <p className="text-slate-500 flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4" /> {profileData.phone}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  className="btn-secondary flex items-center gap-2 py-2.5 shadow-sm"
                >
                  <Settings className="w-4 h-4" /> Edit Profile
                </button>
                {isAdmin && (
                  <Link to="/admin" className="btn-primary py-2.5 shadow-indigo-100 shadow-lg">
                    Admin Panel
                  </Link>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {stats.map((stat, i) => (
                <div key={i} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:shadow-sm transition-shadow">
                  <div className="text-indigo-600 mb-3 bg-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm">
                    {stat.icon}
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-10 border-t border-slate-100">
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-slate-900">Personal Information</h2>
                <div className="space-y-4">
                  {infoBlocks.map((block, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50">
                      <div className="text-slate-400">{block.icon}</div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">{block.label}</p>
                        <p className="text-sm font-semibold text-slate-700">{block.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Activity</h2>
                <div className="bg-slate-50 rounded-[32px] p-8 text-center border border-dashed border-slate-200">
                  <p className="text-slate-500 text-sm">No recent rental activity found.</p>
                  <Link to="/" className="text-indigo-600 font-bold text-sm mt-2 inline-block hover:underline">
                    Start your first journey →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative bg-white rounded-[40px] shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center p-8 border-b border-slate-100 bg-slate-50/50 sticky top-0 bg-white z-10">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Edit Personal Profile</h2>
                  <p className="text-sm text-slate-500">Keep your information up to date.</p>
                </div>
                <button onClick={() => setIsEditModalOpen(false)} className="p-3 hover:bg-white rounded-2xl shadow-sm border border-transparent hover:border-slate-100 transition-all">
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <form onSubmit={handleUpdateProfile} className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Avatar Upload */}
                  <div className="md:col-span-2 flex flex-col items-center p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <div className="relative w-24 h-24 mb-4">
                      <div className="w-full h-full rounded-2xl overflow-hidden bg-white border-2 border-indigo-100 flex items-center justify-center shadow-inner">
                        {uploading ? (
                          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
                        ) : photoURL ? (
                          <img src={photoURL} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                          <UserIcon className="w-10 h-10 text-slate-300" />
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-2 rounded-xl shadow-lg hover:bg-indigo-700 transition-colors"
                      >
                        <Upload className="w-4 h-4" />
                      </button>
                    </div>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileUpload} 
                      className="hidden" 
                      accept="image/*"
                    />
                    <p className="text-xs font-bold text-slate-400 uppercase">Change Photo Profile</p>
                    <p className="text-[10px] text-slate-400 mt-1 italic">Max size: 2MB (JPG, PNG)</p>
                  </div>

                  {/* Personal Info */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Identity</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1.5 uppercase">First Name</label>
                        <input
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1.5 uppercase">Last Name</label>
                        <input
                          type="text"
                          required
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1.5 uppercase">Phone Number</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
                        placeholder="+33 6 12 34 56 78"
                      />
                    </div>
                  </div>

                  {/* Address Info */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Location</h3>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1.5 uppercase">Address</label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
                        placeholder="123 Main St"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1.5 uppercase">City</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
                        placeholder="Paris"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex gap-4 border-t border-slate-100 pt-8">
                  <button 
                    type="button" 
                    onClick={() => setIsEditModalOpen(false)}
                    className="flex-1 btn-secondary py-4 rounded-2xl font-bold"
                  >
                    Discard Changes
                  </button>
                  <button 
                    type="submit" 
                    disabled={loading || uploading}
                    className="flex-1 btn-primary py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 disabled:opacity-50"
                  >
                    {loading ? 'Saving Changes...' : 'Update Profile'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};



