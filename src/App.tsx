import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import Index from "./pages/Index";
import HowItWorks from "./pages/HowItWorks";
import Casinos from "./pages/Casinos";
import Reviews from "./pages/Reviews";
import Guides from "./pages/Guides";
import HowWeRate from "./pages/HowWeRate";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import CookiePolicy from "./pages/CookiePolicy";
import AffiliateDisclosure from "./pages/AffiliateDisclosure";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import BonusDetail from "./pages/BonusDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<PageLayout />}>
            <Route index element={<Index />} />
            <Route path="how-it-works" element={<HowItWorks />} />
            <Route path="casinos" element={<Casinos />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="guides" element={<Guides />} />
            <Route path="how-we-rate" element={<HowWeRate />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            <Route path="terms-of-service" element={<TermsOfService />} />
            <Route path="cookie-policy" element={<CookiePolicy />} />
            <Route path="affiliate-disclosure" element={<AffiliateDisclosure />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<SignUp />} />
            <Route path="bonus/:id" element={<BonusDetail />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
