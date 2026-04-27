import { Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import HomestayListing from "./pages/HomestayListing";
import HomestayDetail from "./pages/HomestayDetail";
import BookingConfirmation from "./pages/BookingConfirmation";
import MyBookings from "./pages/MyBookings";
import NotFound from "./pages/NotFound";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/homestays" element={<HomestayListing />} />
      <Route path="/homestay/:id" element={<HomestayDetail />} />
      <Route path="/booking/:id" element={<BookingConfirmation />} />
      <Route path="/bookings" element={<MyBookings />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRouter;
