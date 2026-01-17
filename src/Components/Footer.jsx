import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-gray-900 font-bold text-xl">X</span>
              </div>
              <span className="text-2xl font-bold">PACT</span>
            </div>
            <p className="text-gray-300 mb-4">
              Financial accountants | management consultants
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <MapPin className="w-5 h-5 mr-3 text-primary" />
                <span>22 Upper Ground, Southwark, London, SE1 9PD, United Kingdom</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="w-5 h-5 mr-3 text-primary" />
                <span>0333 050 0692</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-300 hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/bookkeeping" className="text-gray-300 hover:text-primary transition-colors">Bookkeeping</Link></li>
              <li><Link to="/year-end-filing" className="text-gray-300 hover:text-primary transition-colors">Year-End Filing</Link></li>
              <li><Link to="/advisory" className="text-gray-300 hover:text-primary transition-colors">Advisory</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li><Link to="/bookkeeping" className="text-gray-300 hover:text-primary transition-colors">Bookkeeping & Managed Finance</Link></li>
              <li><Link to="/year-end-filing" className="text-gray-300 hover:text-primary transition-colors">Year-End Accounts & Compliance</Link></li>
              <li><Link to="/advisory" className="text-gray-300 hover:text-primary transition-colors">XPACT Advisory</Link></li>
              <li><Link to="/cfo-advisory" className="text-gray-300 hover:text-primary transition-colors">CFO Advisory</Link></li>
              <li><Link to="/tax-advisory" className="text-gray-300 hover:text-primary transition-colors">Tax Advisory</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Get in Touch</h3>
            <p className="text-gray-300 mb-4">
              Ready to transform your financial management? Contact us today.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-primary text-gray-900 rounded-lg font-semibold hover:bg-[#90e1b0] transition-colors"
            >
              Contact Us
            </Link>
            
            <div className="flex space-x-4 mt-6">
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400">
          <p>Copyright © {currentYear} Reach Global Professional services Limited T/A XPACT - All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;