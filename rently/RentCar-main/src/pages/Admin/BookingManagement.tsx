import { useState, useEffect } from 'react';
import { getBookings, updateBookingStatus, Booking } from '../../lib/bookings';
import { CheckCircle, XCircle, Clock, Calendar, Mail, Car, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'motion/react';

export const BookingManagement = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await getBookings();
      setBookings(data);
    } catch (error) {
      toast.error("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusUpdate = async (id: string, status: Booking['status']) => {
    try {
      await updateBookingStatus(id, status);
      toast.success(`Booking ${status} successfully`);
      fetchBookings();
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const getStatusBadge = (status: Booking['status']) => {
    switch (status) {
      case 'pending':
        return <span className="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"><Clock className="w-3 h-3" /> PENDING</span>;
      case 'confirmed':
        return <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"><CheckCircle className="w-3 h-3" /> CONFIRMED</span>;
      case 'cancelled':
        return <span className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"><XCircle className="w-3 h-3" /> CANCELLED</span>;
      case 'completed':
        return <span className="bg-slate-50 text-slate-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"><CheckCircle className="w-3 h-3" /> COMPLETED</span>;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 font-display">Booking Requests</h1>
          <p className="text-slate-500 mt-1">Manage and respond to car rental requests from your customers.</p>
        </div>
      </div>

      <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-6 font-semibold text-sm text-slate-600">Vehicle</th>
                <th className="p-6 font-semibold text-sm text-slate-600">Customer</th>
                <th className="p-6 font-semibold text-sm text-slate-600">Dates</th>
                <th className="p-6 font-semibold text-sm text-slate-600">Total Price</th>
                <th className="p-6 font-semibold text-sm text-slate-600">Status</th>
                <th className="p-6 font-semibold text-sm text-slate-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
                      <p className="text-slate-500 font-medium">Loading bookings...</p>
                    </div>
                  </td>
                </tr>
              ) : bookings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-20 text-center text-slate-500 font-medium">
                    No booking requests found.
                  </td>
                </tr>
              ) : bookings.map((booking) => (
                <motion.tr 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={booking.id} 
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <img src={booking.vehicleImage} alt={booking.vehicleName} className="w-20 h-14 rounded-xl object-cover shadow-sm" />
                      <span className="font-bold text-slate-900">{booking.vehicleName}</span>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900 flex items-center gap-2">
                        <Mail className="w-3 h-3 text-slate-400" /> {booking.userEmail}
                      </span>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex flex-col text-sm text-slate-600">
                      <span className="flex items-center gap-2"><Calendar className="w-3 h-3 text-indigo-500" /> {booking.pickupDate}</span>
                      <span className="flex items-center gap-2"><Calendar className="w-3 h-3 text-rose-500" /> {booking.returnDate}</span>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="text-lg font-bold text-slate-900">${booking.totalPrice}</span>
                  </td>
                  <td className="p-6">
                    {getStatusBadge(booking.status)}
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2">
                      {booking.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => booking.id && handleStatusUpdate(booking.id, 'confirmed')}
                            className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors"
                            title="Confirm Booking"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => booking.id && handleStatusUpdate(booking.id, 'cancelled')}
                            className="p-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition-colors"
                            title="Cancel Booking"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </>
                      )}
                      {booking.status === 'confirmed' && (
                        <button 
                          onClick={() => booking.id && handleStatusUpdate(booking.id, 'completed')}
                          className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100"
                        >
                          MARK COMPLETED
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
