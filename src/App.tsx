import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BookingProvider } from "./contexts/BookingContext";
import AppRouter from "./AppRouter";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <BookingProvider>
        <TooltipProvider>
          <Toaster />
          <Routes>
            <Route path="/*" element={<AppRouter />} />
          </Routes>
        </TooltipProvider>
      </BookingProvider>
    </BrowserRouter>
  );
}

export default App;
