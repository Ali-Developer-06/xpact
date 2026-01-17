import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BarChart3, FileText, Users, Clock, 
  TrendingUp, Shield, CheckCircle, 
  ArrowRight, ChevronRight, Target,
  PieChart, Zap, Building, Users as TeamIcon,
  MessageSquare
} from 'lucide-react';

const Bookkeeping = () => {
  const subServices = [
    {
      title: "Secretarial Services",
      desc: "Financial accuracy depends on strong administration. Our secretarial support ensures statutory records, filings, and company documentation are kept accurate and up to date.",
      link: "/secretarial",
      icon: FileText,
      features: [
        "Clean statutory records",
        "Timely filings and documentation",
        "Reduced compliance risk",
        "Strong governance foundations"
      ]
    },
    {
      title: "Scalable Processes",
      desc: "As businesses grow, informal systems stop working. We design and implement scalable finance processes that grow with your business — without unnecessary complexity.",
      link: "/scalable",
      icon: TrendingUp,
      features: [
        "Processes that don't break under growth",
        "Reduced dependency on individuals",
        "Easier onboarding as teams expand",
        "Consistent financial control"
      ]
    },
    {
      title: "Real-time Insights",
      desc: "Timely information changes how decisions are made. We provide real-time visibility into key financial areas so leaders understand where the business stands when it matters most.",
      link: "/insights",
      icon: Clock,
      features: [
        "Better cash flow awareness",
        "Faster, more confident decisions",
        "Early identification of risks",
        "Clear performance tracking"
      ]
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Accurate Records",
      desc: "Well-managed records for strong financial decisions"
    },
    {
      icon: Shield,
      title: "Compliance Guaranteed",
      desc: "Meet all regulatory standards and deadlines"
    },
    {
      icon: PieChart,
      title: "Clear Visibility",
      desc: "Understand your financial position at any time"
    },
    {
      icon: Building,
      title: "Business Growth",
      desc: "Scalable systems that support expansion"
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
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#A1F1BE]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-[#A1F1BE]/5 rounded-full blur-3xl" />
        
          <div className="container relative mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                {/* Left Content - Takes 7 columns */}
                <div className="lg:col-span-7 xl:col-span-8">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    className="space-y-8"
                  >
                    <div className="inline-flex items-center px-5 py-2.5 bg-[#A1F1BE] rounded-full mb-6">
                      <div className="w-2 h-2 bg-gray-900 rounded-full mr-2 animate-pulse" />
                      <span className="text-gray-900 font-medium">Professional Financial Management</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                      Bookkeeping &
                      <span className="block text-[#A1F1BE] mt-2">Managed Finance</span>
                      <span className="block text-2xl md:text-3xl text-gray-600 mt-4 font-normal">
                        Beyond basic record-keeping
                      </span>
                    </h1>

                    <div className="space-y-6 max-w-3xl">
                      <p className="text-xl text-gray-700 leading-relaxed">
                        Strong financial decisions start with accurate, well-managed records. Xpact's Bookkeeping & Managed Finance service goes beyond basic record-keeping to provide structure, visibility, and control over your day-to-day finances.
                      </p>

                      <div className="flex items-center space-x-6 pt-4">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-[#A1F1BE]" />
                          <span className="text-gray-700">Real-time insights</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-[#A1F1BE]" />
                          <span className="text-gray-700">Scalable processes</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5 text-[#A1F1BE]" />
                          <span className="text-gray-700">Full compliance</span>
                        </div>
                      </div>
                    </div>
        
                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-6">
                      <Link
                        to="/booking"
                        className="group relative inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold overflow-hidden min-w-[200px]"
                      >
                        <span className="relative z-10 flex items-center">
                          <MessageSquare className="mr-3" size={22} />
                          Start Service
                          <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
                        </span>
                        <span className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800 group-hover:from-[#A1F1BE] group-hover:to-gray-900 transition-all duration-300" />
                      </Link>

                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-xl font-semibold hover:bg-[#A1F1BE] hover:border-[#A1F1BE] transition-all duration-300 group"
                      >
                        <span>Get Free Consultation</span>
                        <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                      </Link>
                    </div>
                  </motion.div>
                </div>
        
                {/* Right Content - Takes 5 columns */}
                <div className="lg:col-span-5 xl:col-span-4">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="relative"
                  >
                    {/* Stats Cards */}
                    <div className="space-y-6">
                      {/* Main Stats Card */}
                      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl flex items-center justify-center">
                              <BarChart3 className="w-6 h-6 text-gray-900" />
                            </div>
                            <div>
                              <h3 className="font-bold text-gray-900">Financial Accuracy</h3>
                              <p className="text-sm text-gray-500">Guaranteed</p>
                            </div>
                          </div>
                          <div className="text-3xl font-bold text-[#A1F1BE]">99.9%</div>
                        </div>

                        {/* Progress Bars */}
                        <div className="space-y-4">
                          {[
                            { label: "Data Accuracy", value: 98 },
                            { label: "Timely Reports", value: 95 },
                            { label: "Compliance", value: 100 },
                            { label: "Client Satisfaction", value: 96 }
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
                      
                      {/* Mini Cards */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="w-10 h-10 bg-[#A1F1BE]/20 rounded-lg flex items-center justify-center">
                              <Clock className="w-5 h-5 text-[#A1F1BE]" />
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-gray-900">24/7</div>
                              <div className="text-xs text-gray-500">Access</div>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">Real-time dashboard access</p>
                        </div>
                      
                        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="w-10 h-10 bg-[#A1F1BE]/20 rounded-lg flex items-center justify-center">
                              <Shield className="w-5 h-5 text-[#A1F1BE]" />
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-gray-900">100%</div>
                              <div className="text-xs text-gray-500">Secure</div>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">Bank-level security</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

      {/* Overview Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-[#A1F1BE]/10 to-transparent rounded-2xl p-8 md:p-12 mb-12"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Service Overview</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  We ensure your numbers are reliable, up to date, and meaningful — not just compliant. This service is designed to support businesses that want clarity today, not surprises tomorrow.
                </p>
                <p>
                  Strong financial decisions start with accurate, well-managed records. Xpact's Bookkeeping & Managed Finance service goes beyond basic record-keeping to provide structure, visibility, and control over your day-to-day finances.
                </p>
              </div>
            </motion.div>

            {/* Benefits Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {benefits.map((benefit, idx) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <benefit.icon className="w-10 h-10 text-[#A1F1BE] mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Services Section */}
      <section className="py-16 bg-gradient-to-b from-white to-[#A1F1BE]/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Bookkeeping Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive financial management solutions tailored to your business needs
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            {subServices.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className={`mb-8 last:mb-0 ${idx % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="flex flex-col lg:flex-row gap-8 items-start">
                    <div className="lg:w-1/4">
                      <div className="inline-flex p-4 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl mb-4">
                        <service.icon className="w-8 h-8 text-gray-900" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                      <Link
                        to={service.link}
                        className="inline-flex items-center text-[#A1F1BE] font-semibold hover:text-gray-900 transition-colors"
                      >
                        Learn More
                        <ChevronRight className="ml-1 w-4 h-4" />
                      </Link>
                    </div>
                    
                    <div className="lg:w-3/4">
                      <p className="text-gray-700 mb-6">{service.desc}</p>
                      
                      <div className="grid sm:grid-cols-2 gap-4">
                        {service.features.map((feature, i) => (
                          <div key={i} className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-[#A1F1BE] mt-0.5 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#A1F1BE] to-[#90e1b0]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Ready to Streamline Your Bookkeeping?
            </h2>
            <p className="text-lg text-gray-800 mb-8">
              Get accurate, real-time financial insights and focus on growing your business.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all hover:scale-105"
              >
                Start Free Trial
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-50 transition-all"
              >
                Schedule Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Bookkeeping;