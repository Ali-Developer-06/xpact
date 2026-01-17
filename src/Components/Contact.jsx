import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, Phone, MapPin, MessageSquare,
  Clock, Send, CheckCircle, Building
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Get in <span className="text-[#A1F1BE]">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Have questions? We're here to help. Contact our team for expert financial advice.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Contact Info */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                {/* Contact Card */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
                  
                  <div className="space-y-6">
                    {/* Address */}
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-[#A1F1BE]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-[#A1F1BE]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Our Office</h4>
                        <p className="text-gray-600">
                          22 Upper Ground, Southwark<br />
                          London, SE1 9PD<br />
                          United Kingdom
                        </p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-[#A1F1BE]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-[#A1F1BE]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Call Us</h4>
                        <p className="text-gray-600">
                          0333 050 0692
                        </p>
                        <p className="text-sm text-gray-500 mt-1">Mon-Fri, 9am-6pm</p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-[#A1F1BE]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-[#A1F1BE]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Email Us</h4>
                        <p className="text-gray-600">
                          info@xpactfinancial.co.uk
                        </p>
                        <p className="text-sm text-gray-500 mt-1">Response within 24 hours</p>
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-[#A1F1BE]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-[#A1F1BE]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Business Hours</h4>
                        <p className="text-gray-600">
                          Monday - Friday: 9:00 AM - 6:00 PM<br />
                          Saturday: 10:00 AM - 2:00 PM<br />
                          Sunday: Closed
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">24/7</div>
                        <div className="text-sm text-gray-600">Email Support</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">1-2</div>
                        <div className="text-sm text-gray-600">Hours Response</div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Emergency Card */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-2xl p-6 text-gray-900"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-gray-900" />
                    </div>
                    <div>
                      <h4 className="font-bold">Urgent Support?</h4>
                      <p className="text-sm opacity-90">Need immediate assistance</p>
                    </div>
                  </div>
                  <p className="text-sm mb-4">
                    For urgent matters outside business hours, use our emergency contact.
                  </p>
                  <a
                    href="tel:03330500692"
                    className="block w-full py-3 bg-gray-900 text-white text-center rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                  >
                    Emergency Contact
                  </a>
                </motion.div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 h-full"
              >
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="inline-flex w-20 h-20 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-full items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10 text-gray-900" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Message Sent Successfully!</h3>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto">
                      Thank you for contacting XPACT. Our team will get back to you within 24 hours.
                    </p>
                    
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl flex items-center justify-center">
                        <MessageSquare className="w-6 h-6 text-gray-900" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">Send us a Message</h3>
                        <p className="text-gray-600">We'll respond as soon as possible</p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#A1F1BE] focus:border-transparent outline-none transition-all"
                            placeholder="John Smith"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#A1F1BE] focus:border-transparent outline-none transition-all"
                            placeholder="john@example.com"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#A1F1BE] focus:border-transparent outline-none transition-all"
                            placeholder="+44 1234 567890"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Subject *
                          </label>
                          <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#A1F1BE] focus:border-transparent outline-none transition-all"
                            placeholder="How can we help?"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Your Message *
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#A1F1BE] focus:border-transparent outline-none transition-all resize-none"
                          placeholder="Please describe your requirements in detail..."
                        />
                      </div>

                      <div>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`w-full py-4 rounded-xl font-semibold transition-all flex items-center justify-center ${
                            isSubmitting
                              ? 'bg-gray-400 cursor-not-allowed'
                              : 'bg-gradient-to-r from-[#A1F1BE] to-[#90e1b0] text-gray-900 hover:shadow-lg'
                          }`}
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin mr-3" />
                              Sending Message...
                            </>
                          ) : (
                            <>
                              <Send className="mr-3" size={20} />
                              Send Message
                            </>
                          )}
                        </button>
                        
                        <p className="text-center text-sm text-gray-500 mt-4">
                          We'll respond within 24 hours. Your information is secure with us.
                        </p>
                      </div>
                    </form>
                  </>
                )}
              </motion.div>
            </div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12"
          >
            <div className="bg-gradient-to-r from-[#A1F1BE]/10 to-transparent rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Other Ways to Connect</h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                <a
                  href="mailto:support@xpactfinancial.co.uk"
                  className="flex items-center justify-center p-6 bg-white rounded-xl border border-gray-100 hover:border-[#A1F1BE] transition-colors group"
                >
                  <Mail className="w-6 h-6 text-[#A1F1BE] mr-3" />
                  <span className="text-gray-900 font-medium group-hover:text-[#A1F1BE] transition-colors">
                    Support Email
                  </span>
                </a>
                
                <a
                  href="tel:03330500692"
                  className="flex items-center justify-center p-6 bg-white rounded-xl border border-gray-100 hover:border-[#A1F1BE] transition-colors group"
                >
                  <Phone className="w-6 h-6 text-[#A1F1BE] mr-3" />
                  <span className="text-gray-900 font-medium group-hover:text-[#A1F1BE] transition-colors">
                    Call Support
                  </span>
                </a>
                
                <a
                  href="#"
                  className="flex items-center justify-center p-6 bg-white rounded-xl border border-gray-100 hover:border-[#A1F1BE] transition-colors group"
                >
                  <Building className="w-6 h-6 text-[#A1F1BE] mr-3" />
                  <span className="text-gray-900 font-medium group-hover:text-[#A1F1BE] transition-colors">
                    Visit Office
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;