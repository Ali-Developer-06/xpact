import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Components/Home';
import About from './Components/About';
import Bookkeeping from './Components/Bookkeeping';
import YearEndFiling from './Components/YearEndFiling';
import Advisory from './Components/Advisory';
import Contact from './Components/Contact';
import Booking from './Components/Booking';
import CFOAdvisory from './Components/CFOAdvisory';
import TaxAdvisory from './Components/TaxAdvisory';

// Scroll to top component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Smooth scroll to top on every navigation
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/bookkeeping" element={<Bookkeeping />} />
            <Route path="/year-end-filing" element={<YearEndFiling />} />
            <Route path="/advisory" element={<Advisory />} />
            <Route path="/cfo-advisory" element={<CFOAdvisory />} />
            <Route path="/tax-advisory" element={<TaxAdvisory />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking" element={<Booking />} />
            
            {/* Optional: Add 404 page */}
            <Route path="*" element={
              <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">404 - Page Not Found</h1>
                  <p className="text-gray-600 mb-6">The page you're looking for doesn't exist.</p>
                  <a href="/" className="inline-flex items-center px-6 py-3 bg-[#A1F1BE] text-gray-900 rounded-lg font-semibold hover:bg-[#90e1b0] transition-colors">
                    Return to Homepage
                  </a>
                </div>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;