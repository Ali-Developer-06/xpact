import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Calendar, Clock, Users, CheckCircle,
  ArrowRight, ChevronRight, Shield,
  MessageSquare, Phone, Mail, Video,
  Building, Target, Star, Zap
} from 'lucide-react';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    { id: 'bookkeeping', name: 'Bookkeeping & Managed Finance' },
    { id: 'filing', name: 'Year-End Filing & Compliance' },
    { id: 'cfo', name: 'CFO Advisory' },
    { id: 'tax', name: 'Tax Advisory' },
    { id: 'vat', name: 'VAT Advisory' },
    { id: 'international', name: 'International Advisory' },
    { id: 'consultation', name: 'General Consultation' }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        date: '',
        time: '',
        message: ''
      });
    }, 1500);
  };

  const bookingSteps = [
    {
      step: 1,
      title: "Select Service",
      desc: "Choose the financial service you need",
      icon: Target
    },
    {
      step: 2,
      title: "Pick Date & Time",
      desc: "Schedule at your convenience",
      icon: Calendar
    },
    {
      step: 3,
      title: "Provide Details",
      desc: "Tell us about your requirements",
      icon: Users
    },
    {
      step: 4,
      title: "Confirm Booking",
      desc: "Get instant confirmation",
      icon: CheckCircle
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#A1F1BE]/20 to-white pt-24 pb-16 md:pb-24">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(#A1F1BE 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
        </div>
        
        {/* Animated Elements */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-[#A1F1BE]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-[#A1F1BE]/5 rounded-full blur-3xl" />

        <div className="container relative mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
              {/* Left Content */}
              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                  className="space-y-8"
                >
                  <div className="inline-flex items-center px-5 py-2.5 bg-[#A1F1BE] rounded-full mb-6">
                    <div className="w-2 h-2 bg-gray-900 rounded-full mr-2 animate-pulse" />
                    <span className="text-gray-900 font-medium">Schedule Your Consultation</span>
                  </div>
                  
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                    Book Your
                    <span className="block text-[#A1F1BE] mt-2">Free Consultation</span>
                  </h1>
                  
                  <p className="text-2xl md:text-3xl text-gray-600 font-normal">
                    Get expert financial advice tailored to your business
                  </p>
                  
                  <div className="space-y-6">
                    <p className="text-xl text-gray-700 leading-relaxed">
                      Schedule a free 30-minute consultation with our financial experts. Discuss your challenges, explore solutions, and discover how XPACT can help your business grow.
                    </p>
                    
                    <div className="flex items-center space-x-6 pt-4">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-5 h-5 text-[#A1F1BE]" />
                        <span className="text-gray-700">No commitment required</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-5 h-5 text-[#A1F1BE]" />
                        <span className="text-gray-700">Expert financial advice</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Content - Stats */}
              <div className="lg:col-span-5">
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="space-y-6"
                >
                  {/* Success Rate Card */}
                  <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl flex items-center justify-center">
                          <Star className="w-6 h-6 text-gray-900" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">Consultation Success</h3>
                          <p className="text-sm text-gray-500">Client satisfaction</p>
                        </div>
                      </div>
                      <div className="text-3xl font-bold text-[#A1F1BE]">95%</div>
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        { label: "Problem Solved", value: 92 },
                        { label: "Client Retention", value: 96 },
                        { label: "Service Satisfaction", value: 94 },
                        { label: "Recommendation Rate", value: 98 }
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-700">{item.label}</span>
                            <span className="font-semibold text-gray-900">{item.value}%</span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-[#A1F1BE] to-[#90e1b0] rounded-full"
                              style={{ width: `${item.value}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Info Card */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl p-6 text-gray-900">
                      <div className="flex items-center space-x-3 mb-3">
                        <Clock className="w-8 h-8" />
                        <div>
                          <div className="text-2xl font-bold">30 min</div>
                          <div className="text-sm opacity-90">Free Session</div>
                        </div>
                      </div>
                      <p className="text-sm">No-obligation consultation</p>
                    </div>
                    
                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                      <div className="flex items-center space-x-3 mb-3">
                        <Video className="w-8 h-8 text-[#A1F1BE]" />
                        <div>
                          <div className="text-2xl font-bold text-gray-900">Online</div>
                          <div className="text-sm text-gray-500">or In-person</div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">Flexible meeting options</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Steps */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Simple 4-Step Booking
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Book your consultation in minutes with our easy process
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {bookingSteps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow h-full">
                      <div className="flex items-center justify-between mb-6">
                        <div className="text-3xl font-bold text-[#A1F1BE]">0{step.step}</div>
                        <div className="w-12 h-12 bg-[#A1F1BE]/10 rounded-xl flex items-center justify-center">
                          <Icon className="w-6 h-6 text-[#A1F1BE]" />
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-gray-600">{step.desc}</p>
                      
                      {step.step < 4 && (
                        <div className="hidden lg:block absolute top-1/2 right-0 w-8 h-0.5 bg-gray-200 transform translate-x-4" />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-16 bg-gradient-to-b from-white to-[#A1F1BE]/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
            >
              {/* Form Header */}
              <div className="bg-gradient-to-r from-[#A1F1BE] to-[#90e1b0] p-8 text-gray-900">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Schedule Your Session</h2>
                    <p className="opacity-90">Fill in your details to book a free consultation</p>
                  </div>
                  <div className="hidden md:block">
                    <div className="flex items-center space-x-2">
                      <Shield className="w-6 h-6" />
                      <span className="font-semibold">Secure & Confidential</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Success Message */}
              {isSubmitted ? (
                <div className="p-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="inline-flex w-24 h-24 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-full items-center justify-center mb-8"
                  >
                    <CheckCircle className="w-12 h-12 text-gray-900" />
                  </motion.div>
                  
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h3>
                  <p className="text-xl text-gray-600 mb-8 max-w-xl mx-auto">
                    Thank you for booking a consultation with XPACT. Our team will contact you shortly to confirm the details.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="inline-flex items-center px-4 py-2 bg-[#A1F1BE]/20 rounded-lg">
                      <Calendar className="w-5 h-5 text-[#A1F1BE] mr-2" />
                      <span className="text-gray-700">Check your email for confirmation</span>
                    </div>
                    
                    <Link
                      to="/"
                      className="inline-flex items-center justify-center px-8 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors"
                    >
                      Return to Homepage
                      <ArrowRight className="ml-2" size={20} />
                    </Link>
                  </div>
                </div>
              ) : (
                /* Booking Form */
                <form onSubmit={handleSubmit} className="p-8 md:p-12">
                  <div className="space-y-8">
                    {/* Personal Information */}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                        <Users className="w-6 h-6 text-[#A1F1BE] mr-3" />
                        Personal Information
                      </h3>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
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
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#A1F1BE] focus:border-transparent outline-none transition-all"
                            placeholder="+44 1234 567890"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Company Name
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#A1F1BE] focus:border-transparent outline-none transition-all"
                            placeholder="Your Business Ltd"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Service Selection */}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                        <Target className="w-6 h-6 text-[#A1F1BE] mr-3" />
                        Select Service
                      </h3>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        {services.map((service) => (
                          <label
                            key={service.id}
                            className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${
                              formData.service === service.id
                                ? 'border-[#A1F1BE] bg-[#A1F1BE]/10'
                                : 'border-gray-300 hover:border-gray-400'
                            }`}
                          >
                            <input
                              type="radio"
                              name="service"
                              value={service.id}
                              checked={formData.service === service.id}
                              onChange={handleChange}
                              required
                              className="w-5 h-5 text-[#A1F1BE] focus:ring-[#A1F1BE]"
                            />
                            <span className="ml-3 text-gray-700">{service.name}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Date & Time Selection */}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                        <Calendar className="w-6 h-6 text-[#A1F1BE] mr-3" />
                        Schedule Your Session
                      </h3>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Preferred Date *
                          </label>
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#A1F1BE] focus:border-transparent outline-none transition-all"
                          />
                          <p className="text-sm text-gray-500 mt-2">Available Monday-Friday</p>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Preferred Time *
                          </label>
                          <div className="grid grid-cols-2 gap-3">
                            {timeSlots.map((time) => (
                              <label
                                key={time}
                                className={`flex items-center justify-center p-3 border rounded-lg cursor-pointer transition-all ${
                                  formData.time === time
                                    ? 'border-[#A1F1BE] bg-[#A1F1BE]/10'
                                    : 'border-gray-300 hover:border-gray-400'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="time"
                                  value={time}
                                  checked={formData.time === time}
                                  onChange={handleChange}
                                  required
                                  className="sr-only"
                                />
                                <span className="text-gray-700">{time}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                        <MessageSquare className="w-6 h-6 text-[#A1F1BE] mr-3" />
                        Additional Information
                      </h3>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          What would you like to discuss? *
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={4}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#A1F1BE] focus:border-transparent outline-none transition-all resize-none"
                          placeholder="Briefly describe what you'd like to discuss during the consultation..."
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-6">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-4 px-6 rounded-xl font-semibold transition-all flex items-center justify-center ${
                          isSubmitting
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-[#A1F1BE] to-[#90e1b0] text-gray-900 hover:shadow-lg hover:scale-[1.02]'
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin mr-3" />
                            Processing Booking...
                          </>
                        ) : (
                          <>
                            <Calendar className="mr-3" size={20} />
                            Book Free Consultation
                            <ArrowRight className="ml-3" size={20} />
                          </>
                        )}
                      </button>
                      
                      <p className="text-center text-sm text-gray-500 mt-4">
                        By booking, you agree to our terms of service and privacy policy.
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Other Ways to Get in Touch
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Prefer to contact us directly? Here are alternative options
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Phone */}
              <div className="bg-gradient-to-br from-[#A1F1BE]/10 to-transparent rounded-2xl p-8 border border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl flex items-center justify-center mb-6">
                  <Phone className="w-7 h-7 text-gray-900" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Call Us</h3>
                <p className="text-gray-600 mb-6">
                  Speak directly with our team for immediate assistance
                </p>
                <a
                  href="tel:03330500692"
                  className="inline-flex items-center text-gray-900 font-semibold hover:text-[#A1F1BE] transition-colors"
                >
                  <span className="text-2xl">0333 050 0692</span>
                  <ChevronRight className="ml-2" size={20} />
                </a>
                <p className="text-sm text-gray-500 mt-2">Mon-Fri, 9am-6pm</p>
              </div>

              {/* Email */}
              <div className="bg-gradient-to-br from-[#A1F1BE]/10 to-transparent rounded-2xl p-8 border border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl flex items-center justify-center mb-6">
                  <Mail className="w-7 h-7 text-gray-900" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Email Us</h3>
                <p className="text-gray-600 mb-6">
                  Send us an email with your query and we'll respond within 24 hours
                </p>
                <a
                  href="mailto:info@xpactfinancial.co.uk"
                  className="inline-flex items-center text-gray-900 font-semibold hover:text-[#A1F1BE] transition-colors"
                >
                  <span>info@xpactfinancial.co.uk</span>
                  <ChevronRight className="ml-2" size={20} />
                </a>
                <p className="text-sm text-gray-500 mt-2">24/7 support</p>
              </div>

              {/* Office Visit */}
              <div className="bg-gradient-to-br from-[#A1F1BE]/10 to-transparent rounded-2xl p-8 border border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl flex items-center justify-center mb-6">
                  <Building className="w-7 h-7 text-gray-900" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Visit Office</h3>
                <p className="text-gray-600 mb-6">
                  Schedule an in-person meeting at our London office
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center text-gray-900 font-semibold hover:text-[#A1F1BE] transition-colors"
                >
                  <span>Book Office Visit</span>
                  <ChevronRight className="ml-2" size={20} />
                </Link>
                <p className="text-sm text-gray-500 mt-2">22 Upper Ground, London</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final Assurance */}
      <section className="py-16 bg-gradient-to-r from-[#A1F1BE] to-[#90e1b0]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-white/20 rounded-full mb-6">
              <Shield className="w-5 h-5 text-gray-900 mr-2" />
              <span className="text-gray-900 font-medium">100% Satisfaction Guarantee</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Risk-Free Consultation
            </h2>
            <p className="text-lg text-gray-800 mb-8 max-w-3xl mx-auto">
              If you're not completely satisfied with our consultation, we'll provide an additional free session or full refund. Your success is our priority.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="bg-white/20 rounded-xl p-4">
                <div className="text-2xl font-bold text-gray-900 mb-2">No Cost</div>
                <div className="text-sm text-gray-800">Free 30-minute consultation</div>
              </div>
              <div className="bg-white/20 rounded-xl p-4">
                <div className="text-2xl font-bold text-gray-900 mb-2">No Pressure</div>
                <div className="text-sm text-gray-800">No obligation to continue</div>
              </div>
              <div className="bg-white/20 rounded-xl p-4">
                <div className="text-2xl font-bold text-gray-900 mb-2">Expert Advice</div>
                <div className="text-sm text-gray-800">Certified financial experts</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Booking;