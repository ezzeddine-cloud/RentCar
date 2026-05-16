import { useState, useEffect } from 'react';
import { getLocations, addLocation, deleteLocation, Location } from '../../lib/locations';
import { Trash2, Plus, X, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

export const LocationManagement = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState('');

  const fetchLocations = async () => {
    setLoading(true);
    const data = await getLocations();
    setLocations(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addLocation({ name: newName });
      toast.success("Location added successfully");
      setIsModalOpen(false);
      setNewName('');
      await fetchLocations();
    } catch (error) {
      toast.error("Failed to add location");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this location?")) {
      try {
        await deleteLocation(id);
        toast.success("Location deleted");
        await fetchLocations();
      } catch (error) {
        toast.error("Failed to delete location");
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-900">Location Management</h1>
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Location
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden max-w-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-4 font-semibold text-sm text-slate-600">Location Name</th>
                <th className="p-4 font-semibold text-sm text-slate-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && locations.length === 0 ? (
                <tr>
                  <td colSpan={2} className="p-8 text-center text-slate-500">Loading...</td>
                </tr>
              ) : locations.map(loc => (
                <tr key={loc.id || loc.name} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="font-medium text-slate-900">{loc.name}</span>
                  </td>
                  <td className="p-4 text-right">
                    <button 
                      onClick={() => loc.id && handleDelete(loc.id)} 
                      disabled={!loc.id}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-30"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold">Add New Location</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Location Name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. London Heathrow (LHR)"
                  value={newName} 
                  onChange={e => setNewName(e.target.value)} 
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" 
                />
              </div>
              <div className="pt-6 flex justify-end gap-3 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary px-6 py-2">Cancel</button>
                <button type="submit" disabled={loading} className="btn-primary px-6 py-2">
                  {loading ? 'Adding...' : 'Add Location'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
