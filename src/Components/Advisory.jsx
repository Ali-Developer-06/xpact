import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Users, Target, Globe, TrendingUp,
  ArrowRight, ChevronRight, Award,
  BarChart3, PieChart, Shield, Zap,
  MessageSquare, Lightbulb, Building,
  CheckCircle, Clock, DollarSign
} from 'lucide-react';

const Advisory = () => {
  const subServices = [
    {
      title: "CFO Advisory",
      desc: "As businesses grow, financial decisions become more complex. Our CFO Advisory service provides senior-level financial thinking without the cost or commitment of a full-time CFO.",
      link: "/cfo-advisory",
      icon: Users,
      features: [
        "Strategic planning and forecasting",
        "Cash flow management and scenario modelling",
        "Board-level financial insight",
        "Decision support during growth or change"
      ],
      isPrimary: true
    },
    {
      title: "Tax Advisory",
      desc: "Tax decisions impact long-term performance. Our advisory approach helps businesses understand the implications of decisions before they are made, not after.",
      link: "/tax-advisory",
      icon: Target,
      features: [
        "Tax planning aligned with business strategy",
        "Understanding tax exposure before decisions",
        "Structuring advice for growth or change",
        "Clear explanations without technical overload"
      ]
    },
    {
      title: "VAT Advisory",
      desc: "VAT can become complex quickly as businesses grow. We provide guidance to ensure VAT is handled correctly, efficiently, and with minimal disruption to cash flow and operations.",
      link: "/vat-advisory",
      icon: PieChart,
      features: [
        "VAT registration and structuring guidance",
        "Ongoing VAT compliance support",
        "Cash flow impact awareness",
        "Clear explanations of obligations"
      ]
    },
    {
      title: "International Advisory",
      desc: "For businesses operating across borders, financial clarity becomes even more critical. We support international considerations with a structured approach.",
      link: "/international-advisory",
      icon: Globe,
      features: [
        "Cross-border financial coordination",
        "Reporting structure support",
        "Alignment between international operations",
        "Clear communication of financial impact"
      ]
    }
  ];

  const advisoryApproach = [
    {
      title: "Strategic Insight",
      desc: "Transform financial data into actionable business strategy",
      icon: Lightbulb
    },
    {
      title: "Growth Planning",
      desc: "Support expansion, funding, and restructuring decisions",
      icon: TrendingUp
    },
    {
      title: "Risk Management",
      desc: "Identify and mitigate financial risks proactively",
      icon: Shield
    },
    {
      title: "Performance Optimization",
      desc: "Improve financial discipline and operational efficiency",
      icon: Zap
    }
  ];

  return (
    <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-[#A1F1BE]/10 via-white to-white pt-24 pb-16 md:pb-24">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle, #A1F1BE 1px, transparent 1px)`,
              backgroundSize: '100px 100px'
            }} />
          </div>
        
          {/* Animated Elements */}
          <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-[#A1F1BE]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-[#A1F1BE]/5 rounded-full blur-3xl" />
        
          <div className="container relative mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                {/* Left Content - Takes 8 columns */}
                <div className="lg:col-span-8 xl:col-span-9">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    className="space-y-8"
                  >
                    <div className="inline-flex items-center px-5 py-2.5 bg-[#A1F1BE] rounded-full mb-6">
                      <div className="w-2 h-2 bg-gray-900 rounded-full mr-2 animate-pulse" />
                      <span className="text-gray-900 font-medium">Strategic Financial Partnership</span>
                    </div>

                    <div className="space-y-4">
                      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                        XPACT Advisory
                        <span className="block text-[#A1F1BE] mt-2">Strategic Financial Guidance</span>
                      </h1>

                      <p className="text-2xl md:text-3xl text-gray-600 font-normal">
                        For leaders who need more than accounting support
                      </p>
                    </div>

                    <div className="space-y-6 max-w-3xl">
                      <p className="text-xl text-gray-700 leading-relaxed">
                        Xpact Advisory is built for leaders who need more than accounting support. This service focuses on strategic finance — helping directors and founders make informed decisions backed by insight, not assumptions.
                      </p>

                      <div className="bg-gradient-to-r from-[#A1F1BE]/10 to-transparent rounded-xl p-6 border border-[#A1F1BE]/20">
                        <div className="flex items-center space-x-3 mb-4">
                          <Users className="w-8 h-8 text-[#A1F1BE]" />
                          <h3 className="text-xl font-semibold text-gray-900">At the core: CFO-level advisory</h3>
                        </div>
                        <p className="text-gray-700">
                          We work closely with leadership teams to translate financial data into direction, structure, and clarity. This service is about leadership support — not reports for the sake of reporting.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                        {[
                          { icon: Lightbulb, text: "Strategic Insight" },
                          { icon: TrendingUp, text: "Growth Planning" },
                          { icon: Shield, text: "Risk Management" },
                          { icon: Zap, text: "Performance Optimization" }
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <item.icon className="w-5 h-5 text-[#A1F1BE] flex-shrink-0" />
                            <span className="text-gray-700 text-sm md:text-base">{item.text}</span>
                          </div>
                        ))}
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
                          Book Strategy Session
                          <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
                        </span>
                        <span className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800 group-hover:from-[#A1F1BE] group-hover:to-gray-900 transition-all duration-300" />
                      </Link>
                    
                      <Link
                        to="#advisory-services"
                        className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-xl font-semibold hover:bg-[#A1F1BE] hover:border-[#A1F1BE] transition-all duration-300 group"
                      >
                        <span>View Advisory Services</span>
                        <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                      </Link>
                    </div>
                  </motion.div>
                </div>
                    
                {/* Right Content - Takes 4 columns */}
                <div className="lg:col-span-4 xl:col-span-3">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="space-y-6"
                  >
                    {/* Advisory Impact Card */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <Target className="w-5 h-5 text-[#A1F1BE] mr-2" />
                        Advisory Impact
                      </h3>
                    
                      <div className="space-y-6">
                        {[
                          { value: "40%", label: "Faster business growth", color: "from-[#A1F1BE] to-[#90e1b0]" },
                          { value: "65%", label: "Better decision making", color: "from-[#A1F1BE] to-[#80d1a2]" },
                          { value: "85%", label: "Risk reduction", color: "from-[#A1F1BE] to-[#70c194]" },
                          { value: "95%", label: "Client satisfaction", color: "from-[#A1F1BE] to-[#60b186]" }
                        ].map((item, idx) => (
                          <div key={idx} className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-gray-700 font-medium">{item.label}</span>
                              <span className="text-2xl font-bold text-gray-900">{item.value}</span>
                            </div>
                            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                                style={{ 
                                  width: item.value,
                                  animation: `fillWidth 1.5s ease-out ${idx * 0.2}s forwards`
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    
                      <div className="mt-8 pt-6 border-t border-gray-100">
                        <div className="text-center">
                          <div className="text-sm text-gray-500 mb-2">Average results from</div>
                          <div className="text-2xl font-bold text-gray-900">500+ Businesses</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Quick Contact Card */}
                    <div className="bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-2xl p-6 text-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                        <MessageSquare className="w-6 h-6 text-gray-900" />
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">Need Immediate Advice?</h4>
                      <p className="text-sm text-gray-800 mb-4">Speak with our advisory team today</p>
                      <Link
                        to="/contact"
                        className="inline-block w-full py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                      >
                        Contact Now
                      </Link>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-6">At the core of this service is CFO-level advisory.</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  We work closely with leadership teams to translate financial data into direction, structure, and clarity. This service is about leadership support — not reports for the sake of reporting.
                </p>
                <p>
                  When leaders understand their numbers, they lead with confidence. When financial insight is clear, growth becomes intentional — not reactive.
                </p>
              </div>
            </motion.div>

            {/* Advisory Approach */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Advisory Approach</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {advisoryApproach.map((approach, idx) => (
                  <motion.div
                    key={approach.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <approach.icon className="w-10 h-10 text-[#A1F1BE] mb-4" />
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{approach.title}</h4>
                    <p className="text-sm text-gray-600">{approach.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Services Section */}
      <section id="advisory-services" className="py-16 bg-gradient-to-b from-white to-[#A1F1BE]/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Comprehensive Advisory Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Strategic financial guidance for every stage of your business journey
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
                className={`mb-8 last:mb-0 ${service.isPrimary ? 'lg:col-span-2' : ''}`}
              >
                <div className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-100 ${
                  service.isPrimary ? 'border-2 border-[#A1F1BE]' : ''
                }`}>
                  <div className="flex flex-col lg:flex-row gap-8 items-start">
                    <div className="lg:w-1/4">
                      <div className={`inline-flex p-4 rounded-xl mb-4 ${
                        service.isPrimary 
                          ? 'bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0]' 
                          : 'bg-[#A1F1BE]/20'
                      }`}>
                        <service.icon className="w-8 h-8 text-gray-900" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                      {service.isPrimary && (
                        <span className="inline-block px-3 py-1 bg-[#A1F1BE] text-gray-900 text-sm font-medium rounded-full mb-3">
                          Primary Focus
                        </span>
                      )}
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
                      
                      {service.isPrimary && (
                        <div className="mt-8 pt-6 border-t border-gray-100">
                          <h4 className="font-semibold text-gray-900 mb-3">How CFO Advisory supports you:</h4>
                          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {[
                              "Strategic planning and forecasting",
                              "Cash flow management",
                              "Board-level insight",
                              "Decision support",
                              "Improved financial discipline",
                              "Growth strategy development"
                            ].map((item, i) => (
                              <div key={i} className="flex items-center">
                                <div className="w-2 h-2 bg-[#A1F1BE] rounded-full mr-3" />
                                <span className="text-sm text-gray-700">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <MessageSquare className="w-16 h-16 text-[#A1F1BE] mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Xpact Advisory exists to support better decisions.
              </h2>
              <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
                When leaders understand their numbers, they lead with confidence. When financial insight is clear, growth becomes intentional — not reactive.
              </p>
              <div className="flex items-center justify-center space-x-4">
                <Building className="w-6 h-6 text-[#A1F1BE]" />
                <span className="text-gray-600">Strategic Financial Partnership</span>
              </div>
            </motion.div>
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
              Ready for Strategic Financial Guidance?
            </h2>
            <p className="text-lg text-gray-800 mb-8">
              Transform your financial data into actionable business strategy with our expert advisory services.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all hover:scale-105"
              >
                Book Strategy Session
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-50 transition-all"
              >
                Speak with an Advisor
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Advisory;