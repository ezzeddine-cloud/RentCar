import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { Login } from './pages/Auth/Login';
import { Register } from './pages/Auth/Register';
import { useAuth } from './contexts/AuthContext';
import { AdminLayout } from './pages/Admin/AdminLayout';
import { DashboardOverview } from './pages/Admin/DashboardOverview';
import { VehicleManagement } from './pages/Admin/VehicleManagement';
import { LocationManagement } from './pages/Admin/LocationManagement';
import { BookingManagement } from './pages/Admin/BookingManagement';
import { Profile } from './pages/Profile';

const ProtectedAdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { currentUser, isAdmin, loading } = useAuth();

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!currentUser || !isAdmin) return <Navigate to="/" replace />;

  return <>{children}</>;
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Main Layout Routes */}
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <div className="flex-grow">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </div>
              <Footer />
            </>
          }
        />


        {/* Admin Routes */}
        <Route path="/admin" element={<ProtectedAdminRoute><AdminLayout /></ProtectedAdminRoute>}>
          <Route index element={<DashboardOverview />} />
          <Route path="bookings" element={<BookingManagement />} />
          <Route path="vehicles" element={<VehicleManagement />} />
          <Route path="locations" element={<LocationManagement />} />
        </Route>
      </Routes>
    </div>
  );
}
