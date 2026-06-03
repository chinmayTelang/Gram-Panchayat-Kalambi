import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Committee from "@/pages/Committee";
import Staff from "@/pages/Staff";
import Emergency from "@/pages/Emergency";
import Schemes from "@/pages/Schemes";
import Announcements from "@/pages/Announcements";
import Infrastructure from "@/pages/Infrastructure";
import Finance from "@/pages/Finance";
import Grievance from "@/pages/Grievance";
import Gallery from "@/pages/Gallery";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <Sonner />
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/committee" element={<Committee />} />
                <Route path="/staff" element={<Staff />} />
                <Route path="/emergency" element={<Emergency />} />
                <Route path="/schemes" element={<Schemes />} />
                <Route path="/announcements" element={<Announcements />} />
                <Route path="/infrastructure" element={<Infrastructure />} />
                <Route path="/finance" element={<Finance />} />
                <Route path="/grievance" element={<Grievance />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
           
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
