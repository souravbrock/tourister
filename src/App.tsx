import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./contexts/AuthContext";
import { BookingProvider } from "./contexts/BookingContext";
import { DataProvider } from "./contexts/DataContext";
import AppRouter from "./AppRouter";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <DataProvider>
          <BookingProvider>
            <TooltipProvider>
              <Toaster />
              <Routes>
                <Route path="/*" element={<AppRouter />} />
              </Routes>
            </TooltipProvider>
          </BookingProvider>
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
