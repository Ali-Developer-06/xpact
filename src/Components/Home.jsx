import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BarChart3, FileText, Users, Shield, Clock, 
  TrendingUp, CheckCircle, ArrowRight, Star,
  MessageSquare, Award, Globe,
  LineChart, Lock, Zap, Users as TeamIcon,
  Building, Target, PieChart, Calendar,
  ChevronRight
} from 'lucide-react';

const Home = () => {
  // Services Data
  const services = [
    {
      icon: BarChart3,
      title: "Bookkeeping & Managed Finance",
      desc: "Accurate financial records with real-time insights and scalable processes.",
      link: "/bookkeeping",
      subServices: ["Secretarial Services", "Scalable Processes", "Real-time Insights"],
      color: "from-[#A1F1BE] to-[#90e1b0]"
    },
    {
      icon: FileText,
      title: "Year-End Filing & Compliance",
      desc: "Stress-free compliance with expert oversight and trusted tax handling.",
      link: "/year-end-filing",
      subServices: ["Filing Support", "Expert Oversight", "Trusted Taxes"],
      color: "from-[#A1F1BE] to-[#80d1a2]"
    },
    {
      icon: Users,
      title: "XPACT Advisory",
      desc: "Strategic financial guidance with CFO-level insights for confident growth.",
      link: "/advisory",
      subServices: ["CFO Advisory", "Tax Advisory", "VAT Advisory", "International Advisory"],
      color: "from-[#A1F1BE] to-[#70c194]"
    }
  ];

  // Stats Data
  const stats = [
    { value: "95%", label: "Client Satisfaction", icon: Star },
    { value: "500+", label: "Businesses Served", icon: Users },
    { value: "24/7", label: "Support Available", icon: Clock },
    { value: "10+", label: "Years Experience", icon: Award }
  ];

  // Features
  const features = [
    {
      icon: Zap,
      title: "Real-time Processing",
      desc: "Instant financial insights and updates",
      bgColor: "bg-[#A1F1BE]/20"
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      desc: "Bank-level security with full compliance",
      bgColor: "bg-[#A1F1BE]/15"
    },
    {
      icon: LineChart,
      title: "Growth Analytics",
      desc: "Data-driven insights for business growth",
      bgColor: "bg-[#A1F1BE]/20"
    },
    {
      icon: TeamIcon,
      title: "Expert Team",
      desc: "Certified accountants and advisors",
      bgColor: "bg-[#A1F1BE]/15"
    }
  ];

  // Testimonials
  const testimonials = [
    {
      text: "XPACT's real-time insights helped us grow 40% faster. Their team is exceptional!",
      author: "Sarah Johnson",
      role: "CEO, TechStart Inc",
      rating: 5
    },
    {
      text: "Finally found a financial partner that understands scaling businesses. Highly recommended!",
      author: "Michael Chen",
      role: "Founder, GreenEnergy Co",
      rating: 5
    },
    {
      text: "Compliance used to be stressful. Now it's seamless and efficient with XPACT.",
      author: "Emma Wilson",
      role: "Director, RetailPro Ltd",
      rating: 5
    }
  ];

  return (
    <div className="overflow-hidden">
        {/* === HERO SECTION === */}
        <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#A1F1BE]/30 via-white to-white">
          {/* Background Pattern */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white to-transparent opacity-50" />

            {/* Animated Gradient Orbs */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-[#A1F1BE]/20 to-transparent rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-l from-[#A1F1BE]/15 to-transparent rounded-full blur-3xl" />

            {/* Geometric Pattern */}
            <div className="absolute inset-0 opacity-[0.02]">
              <div className="absolute inset-0" style={{
                backgroundImage: `
                  linear-gradient(90deg, #A1F1BE 1px, transparent 1px),
                  linear-gradient(180deg, #A1F1BE 1px, transparent 1px)
                `,
                backgroundSize: '80px 80px'
              }} />
            </div>
          </div>
          
          {/* Main Content - Centered */}
          <div className="container relative mx-auto px-4 min-h-screen flex items-center justify-center">
            <div className="w-full max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="space-y-8"
                >
                  <div>
                    <div className="inline-flex items-center px-5 py-2.5 bg-[#A1F1BE] rounded-full my-6">
                      <div className="w-2 h-2 bg-gray-900 rounded-full mr-2 animate-pulse" />
                      <span className="text-gray-900 font-medium text-sm">Trusted by 500+ UK Businesses</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
                      Financial
                      <span className="block text-[#A1F1BE] mt-2">Clarity Meets</span>
                      <span className="block">Modern Expertise</span>
                    </h1>
                  </div>

                  <p className="text-xl text-gray-700 leading-relaxed max-w-xl">
                    XPACT delivers professional financial management with cutting-edge technology. 
                    Experience clarity, compliance, and confidence in every business decision.
                  </p>
          
                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Link
                      to="/booking"
                      className="group relative inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center">
                        <MessageSquare className="mr-3" size={22} />
                        Book Free Consultation
                        <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
                      </span>
                      <span className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800 group-hover:from-[#A1F1BE] group-hover:to-gray-900 transition-all duration-300" />
                    </Link>

                    <Link
                      to="/bookkeeping"
                      className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-xl font-semibold hover:bg-[#A1F1BE] hover:border-[#A1F1BE] transition-all duration-300 group"
                    >
                      <span>Explore Services</span>
                      <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                    </Link>
                  </div>
          
                  {/* Trust Badges */}
                  <div className="flex flex-wrap items-center gap-6 pt-8">
                    <div className="flex items-center space-x-2">
                      <div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center">
                        <Shield className="w-5 h-5 text-[#A1F1BE]" />
                      </div>
                      <span className="text-sm text-gray-600">FCA Regulated</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center">
                        <Award className="w-5 h-5 text-[#A1F1BE]" />
                      </div>
                      <span className="text-sm text-gray-600">10+ Years Experience</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center">
                        <Users className="w-5 h-5 text-[#A1F1BE]" />
                      </div>
                      <span className="text-sm text-gray-600">Certified Experts</span>
                    </div>
                  </div>
                </motion.div>
          
                {/* Right Content - Visual Elements */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative"
                >
                  {/* Floating Cards */}
                  <div className="relative h-[500px]">
                    {/* Main Card */}
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-100"
                    >
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl flex items-center justify-center">
                            <BarChart3 className="w-6 h-6 text-gray-900" />
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900">Real-time Dashboard</h3>
                            <p className="text-sm text-gray-500">Live Financial Insights</p>
                          </div>
                        </div>
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      </div>

                      {/* Chart Visualization */}
                      <div className="space-y-4">
                        {[75, 60, 90, 80, 85].map((height, idx) => (
                          <div key={idx} className="flex items-center">
                            <div className="w-8 text-sm text-gray-500">Q{idx + 1}</div>
                            <div className="flex-1 ml-4">
                              <div 
                                className="h-2 bg-gradient-to-r from-[#A1F1BE] to-[#90e1b0] rounded-full"
                                style={{ width: `${height}%` }}
                              />
                            </div>
                            <div className="w-12 text-right text-sm font-semibold text-gray-900">{height}%</div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                    
                    {/* Floating Card 1 */}
                    <motion.div
                      animate={{ y: [0, 15, 0] }}
                      transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                      className="absolute top-1/3 -left-4 w-64 bg-white rounded-xl shadow-lg p-6 border border-gray-100"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <FileText className="w-8 h-8 text-[#A1F1BE]" />
                        <div className="text-xs px-2 py-1 bg-[#A1F1BE]/20 text-gray-900 rounded">Compliance</div>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">Year-End Filing</h4>
                      <p className="text-sm text-gray-600">Automated & Stress-free</p>
                    </motion.div>
                    
                    {/* Floating Card 2 */}
                    <motion.div
                      animate={{ y: [0, -15, 0] }}
                      transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                      className="absolute bottom-1/4 -right-4 w-64 bg-white rounded-xl shadow-lg p-6 border border-gray-100"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <Users className="w-8 h-8 text-[#A1F1BE]" />
                        <div className="text-xs px-2 py-1 bg-[#A1F1BE]/20 text-gray-900 rounded">Advisory</div>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">CFO Insights</h4>
                      <p className="text-sm text-gray-600">Strategic Guidance</p>
                    </motion.div>
                    
                    {/* Floating Card 3 */}
                    <motion.div
                      animate={{ y: [0, 10, 0] }}
                      transition={{ duration: 5, repeat: Infinity, delay: 0.8 }}
                      className="absolute bottom-8 left-8 w-56 bg-white rounded-xl shadow-lg p-6 border border-gray-100"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-[#A1F1BE]/20 rounded-lg flex items-center justify-center">
                          <TrendingUp className="w-5 h-5 text-[#A1F1BE]" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900">40%</div>
                          <div className="text-sm text-gray-500">Faster Growth</div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
                    
          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <div className="flex flex-col items-center">
              <span className="text-sm text-gray-500 mb-2">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-[#A1F1BE] rounded-full mt-2 animate-bounce" />
              </div>
            </div>
          </motion.div>
        </section>

      {/* === STATS SECTION === */}
      <section className="py-12 mt-5 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6"
                >
                  <Icon className="w-8 h-8 text-[#A1F1BE] mx-auto mb-4" />
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-gray-300 font-medium">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* === SERVICES SECTION === */}
      <section id="services" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Financial Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tailored solutions designed to support your business at every stage
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <div className="relative">
                  <div className="inline-flex p-4 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl mb-6">
                    <service.icon className="w-8 h-8 text-gray-900" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.desc}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {service.subServices.map((sub, i) => (
                      <li key={i} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-[#A1F1BE] rounded-full mr-3" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to={service.link}
                    className="inline-flex items-center text-gray-900 font-semibold group-hover:text-[#A1F1BE] transition-colors"
                  >
                    Explore Service Details
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === FEATURES SECTION === */}
      <section className="py-16 bg-gradient-to-r from-[#A1F1BE]/10 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Modern Businesses Choose XPACT
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We combine decade-long financial expertise with cutting-edge technology to deliver exceptional value and results.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="w-7 h-7 text-gray-900" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Certified Expertise</h3>
                    <p className="text-gray-600">Chartered Certified Accountants with 10+ years experience</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Globe className="w-7 h-7 text-gray-900" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Modern Technology</h3>
                    <p className="text-gray-600">Cutting-edge platforms with real-time tracking and insights</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {features.map((feature, idx) => (
                <div 
                  key={feature.title}
                  className={`${feature.bgColor} p-6 rounded-2xl border border-[#A1F1BE]/20 hover:border-[#A1F1BE] transition-colors`}
                >
                  <feature.icon className="w-10 h-10 text-gray-900 mb-4" />
                  <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* === WHY CHOOSE US DETAILED === */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              About XPACT
            </h2>
            
            <div className="bg-gradient-to-r from-[#A1F1BE]/10 to-transparent rounded-2xl p-8 border border-[#A1F1BE]/30">
              <p className="text-gray-700 text-lg mb-6">
                <strong>MyTaxPact</strong> is a trusted online tax service, backed by the expertise of <strong>Reach Global</strong> - an accredited firm of Chartered Certified Accountants with over ten years of experience.
              </p>
              
              <p className="text-gray-700 mb-6">
                We specialise in helping self-employed individuals and CIS subcontractors maximise their tax refunds and streamline their filing process.
              </p>
              
              <p className="text-gray-700">
                As a part of Reach Global, <strong>XPACT combines cutting-edge technology with personalised support</strong> from qualified accounting professionals. Our user-friendly platform allows clients to easily upload their information and track the progress of their claim, while our dedicated team ensures that every filing is handled with the utmost accuracy and care.
              </p>
              
              <div className="flex items-center justify-center mt-8">
                <div className="inline-flex items-center px-6 py-3 bg-[#A1F1BE] rounded-lg">
                  <Lock className="w-5 h-5 text-gray-900 mr-2" />
                  <span className="text-gray-900 font-medium">FCA Regulated & Fully Compliant</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* === TESTIMONIALS === */}
      <section className="py-16 bg-gradient-to-b from-white to-[#A1F1BE]/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-gray-600">Join 500+ businesses that trust XPACT</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-6 text-lg">"{testimonial.text}"</p>
                <div className="border-t border-gray-100 pt-4">
                  <h4 className="font-semibold text-gray-900">{testimonial.author}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === FINAL CTA === */}
      <section className="py-16 bg-gradient-to-r from-[#A1F1BE] to-[#90e1b0]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Start Your Financial Transformation Today
            </h2>
            <p className="text-lg text-gray-800 mb-8">
              Book a free, no-obligation consultation with our experts. Discover how XPACT can bring clarity and confidence to your business finances.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all hover:scale-105 shadow-lg"
              >
                <MessageSquare className="mr-2" size={20} />
                Book Free Consultation
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-50 transition-all border-2 border-transparent hover:border-gray-900"
              >
                Contact Our Team
              </Link>
            </div>
            
            <p className="text-gray-700 mt-6 text-sm">
              No commitment required • 30-minute consultation • Expert advice
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;