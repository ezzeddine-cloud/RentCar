import { useState, useEffect } from 'react';
import { getVehicles, addVehicle, updateVehicle, deleteVehicle, Vehicle } from '../../lib/vehicles';
import { Edit2, Trash2, Plus, X } from 'lucide-react';
import toast from 'react-hot-toast';

export const VehicleManagement = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Omit<Vehicle, 'id'>>({
    name: '',
    category: 'Economy',
    price: 0,
    image: '',
    seats: 4,
    transmission: 'Auto',
    fuel: 'Petrol'
  });

  const fetchVehicles = async () => {
    setLoading(true);
    const data = await getVehicles();
    setVehicles(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleOpenModal = (vehicle?: Vehicle) => {
    if (vehicle) {
      setEditingId(vehicle.id!);
      setFormData({
        name: vehicle.name,
        category: vehicle.category,
        price: vehicle.price,
        image: vehicle.image,
        seats: vehicle.seats,
        transmission: vehicle.transmission,
        fuel: vehicle.fuel
      });
    } else {
      setEditingId(null);
      setFormData({
        name: '',
        category: 'Economy',
        price: 0,
        image: '',
        seats: 4,
        transmission: 'Auto',
        fuel: 'Petrol'
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingId) {
        await updateVehicle(editingId, formData);
        toast.success("Vehicle updated successfully");
      } else {
        await addVehicle(formData);
        toast.success("Vehicle added successfully");
      }
      setIsModalOpen(false);
      await fetchVehicles();
    } catch (error) {
      console.error(error);
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  };


  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this vehicle?")) {
      try {
        await deleteVehicle(id);
        toast.success("Vehicle deleted");
        fetchVehicles();
      } catch (error) {
        toast.error("Failed to delete vehicle");
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-900">Vehicle Management</h1>
        <button 
          onClick={() => handleOpenModal()} 
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Vehicle
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-4 font-semibold text-sm text-slate-600">Vehicle</th>
                <th className="p-4 font-semibold text-sm text-slate-600">Category</th>
                <th className="p-4 font-semibold text-sm text-slate-600">Price / Day</th>
                <th className="p-4 font-semibold text-sm text-slate-600">Details</th>
                <th className="p-4 font-semibold text-sm text-slate-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">Loading...</td>
                </tr>
              ) : vehicles.map(vehicle => (
                <tr key={vehicle.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <img src={vehicle.image} alt={vehicle.name} className="w-16 h-12 rounded object-cover" />
                      <span className="font-bold text-slate-900">{vehicle.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-slate-600">{vehicle.category}</td>
                  <td className="p-4 font-bold text-indigo-600">${vehicle.price}</td>
                  <td className="p-4 text-sm text-slate-600">
                    {vehicle.seats} Seats • {vehicle.transmission} • {vehicle.fuel}
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => handleOpenModal(vehicle)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors mr-2">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(vehicle.id!)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold">{editingId ? 'Edit Vehicle' : 'Add New Vehicle'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Name</label>
                  <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Category</label>
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as any})} className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all">
                    <option value="Economy">Economy</option>
                    <option value="Luxury">Luxury</option>
                    <option value="SUV">SUV</option>
                    <option value="Convertible">Convertible</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Price per day ($)</label>
                  <input type="number" required min="0" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Seats</label>
                  <input type="number" required min="1" value={formData.seats} onChange={e => setFormData({...formData, seats: Number(e.target.value)})} className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Transmission</label>
                  <select value={formData.transmission} onChange={e => setFormData({...formData, transmission: e.target.value as any})} className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all">
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Fuel</label>
                  <select value={formData.fuel} onChange={e => setFormData({...formData, fuel: e.target.value as any})} className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all">
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-slate-700">Image URL</label>
                  <input type="url" required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="https://..." />
                </div>
              </div>
              <div className="pt-6 flex justify-end gap-3 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary px-6 py-2">Cancel</button>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn-primary px-6 py-2 disabled:opacity-50"
                >
                  {loading ? 'Processing...' : (editingId ? 'Save Changes' : 'Add Vehicle')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
