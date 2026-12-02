import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Services from "./page/Services";
import About from "./Components/About";
import Navbaar from "./Components/Navbaar";
import NavTop from "./Components/NavTop";
import Footer from "./Components/Footer";
import News from "./Components/News";
import Contact from "./Components/Contact";
import Review from "./Components/Review";
import ServiceDetails from "./Components/ServiceDetails";
import ServicesOverview from "./Components/ServicesOverview";
import Properties from "./Components/Properties";
import PropertyDetails from "./Components/PropertyDetails";
import PropertyInquiryCart from "./Components/PropertyInquiryCart";
import PropertyInquiry from "./Components/PropertyInquiry";
import LatestNewsDetails from "./Components/LatestNewsDetails";
import { PropertyCartProvider } from "./Components/PropertyCartContext";
import { SiteDataProvider } from "./Components/SiteDataContext";
import { QuoteRequestProvider } from "./Components/QuoteRequestContext";
import SiteMetadata from "./Components/SiteMetadata";
import AdminPanel from "./Components/AdminPanel";
import LegalPage from "./Components/LegalPage";

function AppContent() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) {
    return <Routes><Route path="/admin/*" element={<AdminPanel />} /></Routes>;
  }

  return (
    <>
      <SiteMetadata />
      <NavTop />
      <Navbaar />
        <Routes>
          <Route path="/" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesOverview />} />
          <Route path="/services/:slug" element={<ServiceDetails />} />
          <Route path="/reviews" element={<Review />} />
          <Route path="/privacy-policy" element={<LegalPage slug="privacy-policy" />} />
          <Route path="/terms-of-service" element={<LegalPage slug="terms-of-service" />} />
          <Route path="/cookie-policy" element={<LegalPage slug="cookie-policy" />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:id" element={<PropertyDetails />} />
          <Route path="/news/article/:articleIndex" element={<LatestNewsDetails />} />
          <Route path="/saved-properties" element={<PropertyInquiryCart />} />
          <Route path="/property-inquiry" element={<PropertyInquiry />} />
          <Route path="/cart" element={<Navigate to="/saved-properties" replace />} />
          <Route path="/checkout" element={<Navigate to="/property-inquiry" replace />} />
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="news" element={<News/>}/>
          <Route path="contact" element={<Contact />} />    
        </Routes>
      <Footer />
    </>
  );
}

function App() {
  return (
    <PropertyCartProvider>
      <SiteDataProvider>
        <QuoteRequestProvider>
          <AppContent />
        </QuoteRequestProvider>
      </SiteDataProvider>
    </PropertyCartProvider>
  );
}
export default App;