import { Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import HomestayListing from "./pages/HomestayListing";
import HomestayDetail from "./pages/HomestayDetail";
import BookingPage from "./pages/BookingPage";
import BookingConfirmation from "./pages/BookingConfirmation";
import MyBookings from "./pages/MyBookings";
import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import HomestayForm from "./pages/HomestayForm";
import UserDashboard from "./pages/UserDashboard";
import NotFound from "./pages/NotFound";

export function AppRouter() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Index />} />
      <Route path="/homestays" element={<HomestayListing />} />
      <Route path="/homestay/:id" element={<HomestayDetail />} />

      {/* Authentication */}
      <Route path="/login" element={<LoginPage />} />

      {/* Booking Flow */}
      <Route path="/homestay/:id/book" element={<BookingPage />} />
      <Route path="/booking/:id" element={<BookingConfirmation />} />

      {/* User Dashboard */}
      <Route path="/bookings" element={<MyBookings />} />
      <Route path="/dashboard" element={<UserDashboard />} />

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/homestays" element={<AdminDashboard />} />
      <Route path="/admin/homestays/:id" element={<HomestayForm />} />
      <Route path="/admin/bookings" element={<AdminDashboard />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRouter;
