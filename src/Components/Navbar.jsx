import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const services = [
    { name: 'Bookkeeping', path: '/bookkeeping' },
    { name: 'Year-End Filing', path: '/year-end-filing' },
    { name: 'Advisory', path: '/advisory' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-gray-900 font-bold text-xl">X</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">PACT</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`font-medium ${location.pathname === '/' ? 'text-primary' : 'text-gray-600 hover:text-gray-900'}`}>
              Home
            </Link>
            
            <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <button className="flex items-center font-medium text-gray-600 hover:text-gray-900">
                Services <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2"
                  >
                    {services.map((service) => (
                      <Link
                        key={service.name}
                        to={service.path}
                        className="block px-4 py-2 text-gray-600 hover:bg-primary/10 hover:text-gray-900 transition-colors"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/about" className="font-medium text-gray-600 hover:text-gray-900">
              About
            </Link>

            <Link to="/contact" className="font-medium text-gray-600 hover:text-gray-900">
              Contact
            </Link>
            
            <Link
              to="/booking"
              className="px-6 py-2 bg-primary text-gray-900 rounded-lg font-semibold hover:bg-[#90e1b0] transition-colors shadow-md hover:shadow-lg"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="pt-4 pb-2 space-y-1">
                <Link
                  to="/"
                  className="block py-3 px-4 text-gray-600 hover:bg-gray-50 rounded-lg font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
                <div className="py-3 px-4">
                  <div className="font-medium text-gray-600 mb-2">Services</div>
                  <div className="space-y-1 pl-4">
                    {services.map((service) => (
                      <Link
                        key={service.name}
                        to={service.path}
                        className="block py-2 text-gray-500 hover:text-gray-900"
                        onClick={() => setIsOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link
                  to="/about"
                  className="block py-3 px-4 text-gray-600 hover:bg-gray-50 rounded-lg font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  About
                </Link>
                <Link
                  to="/booking"
                  className="block py-3 px-4 mt-4 bg-primary text-gray-900 rounded-lg font-semibold text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Book Consultation
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;