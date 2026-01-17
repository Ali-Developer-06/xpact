import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FileText, Shield, Target, Calendar,
  CheckCircle, AlertCircle, Lock, TrendingUp,
  ArrowRight, ChevronRight, Award,
  PieChart, Users, Clock, BarChart3
} from 'lucide-react';

const YearEndFiling = () => {
  const subServices = [
    {
      title: "Filing Support",
      desc: "We prepare and submit statutory accounts in line with Companies House and HMRC requirements, ensuring accuracy and completeness throughout the process.",
      link: "/filing-support",
      icon: FileText,
      features: [
        "On-time submissions",
        "Clear documentation",
        "Reduced regulatory risk",
        "Confidence in compliance"
      ]
    },
    {
      title: "Expert Oversight",
      desc: "Every set of accounts is reviewed with professional judgement — not treated as a tick-box exercise. Our oversight ensures figures are consistent, defensible, and aligned with the broader financial picture.",
      link: "/expert-oversight",
      icon: Shield,
      features: [
        "Professional judgement review",
        "Consistent and defensible figures",
        "Aligned with financial picture",
        "Protection from errors"
      ]
    },
    {
      title: "Trusted Taxes",
      desc: "Tax is approached with structure and responsibility. We ensure obligations are met accurately while helping businesses understand what their numbers mean — not just what is owed.",
      link: "/trusted-taxes",
      icon: Target,
      features: [
        "Corporation tax preparation",
        "Clear explanations, not confusion",
        "Compliance-first mindset",
        "Reduced exposure to penalties"
      ]
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Data Collection",
      desc: "We gather all necessary financial documents and records",
      icon: FileText
    },
    {
      step: "02",
      title: "Review & Analysis",
      desc: "Professional review of financial statements and compliance",
      icon: Shield
    },
    {
      step: "03",
      title: "Tax Preparation",
      desc: "Accurate tax calculations and liability assessment",
      icon: PieChart
    },
    {
      step: "04",
      title: "Submission",
      desc: "Timely filing with Companies House and HMRC",
      icon: CheckCircle
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#A1F1BE]/15 to-white pt-24 pb-16 md:pb-24">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(45deg, #A1F1BE 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }} />
        </div>
        
        {/* Animated Elements */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-[#A1F1BE]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-[#A1F1BE]/5 rounded-full blur-3xl" />
        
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
                    <span className="text-gray-900 font-medium">Stress-Free Compliance</span>
                  </div>

                  <div className="space-y-4">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                      Year-End Accounts,
                      <span className="block text-[#A1F1BE] mt-2">Filing & Compliance</span>
                    </h1>

                    <p className="text-2xl md:text-3xl text-gray-600 font-normal">
                      More than a statutory requirement — a reflection of your business health
                    </p>
                  </div>

                  <div className="space-y-6 max-w-3xl">
                    <p className="text-xl text-gray-700 leading-relaxed">
                      Year-end accounts reflect the financial health and discipline of a business. Xpact ensures your year-end process is accurate, structured, and stress-free. We manage compliance with care and foresight, not last-minute urgency.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
                      {[
                        { icon: CheckCircle, text: "On-time submissions" },
                        { icon: Shield, text: "Expert oversight" },
                        { icon: Target, text: "Trusted tax handling" },
                        { icon: FileText, text: "Clear documentation" },
                        { icon: Award, text: "No penalties" },
                        { icon: Calendar, text: "Deadline reminders" }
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
                        <Calendar className="mr-3" size={22} />
                        Start Filing Process
                        <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
                      </span>
                      <span className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800 group-hover:from-[#A1F1BE] group-hover:to-gray-900 transition-all duration-300" />
                    </Link>
                    
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-xl font-semibold hover:bg-[#A1F1BE] hover:border-[#A1F1BE] transition-all duration-300 group"
                    >
                      <span>Get Compliance Check</span>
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
                  className="relative"
                >
                  {/* Compliance Timeline */}
                  <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                      <Clock className="w-5 h-5 text-[#A1F1BE] mr-2" />
                      Filing Timeline
                    </h3>
                    
                    <div className="space-y-6">
                      {[
                        { month: "January", task: "Year-end review", status: "completed" },
                        { month: "March", task: "Tax calculations", status: "current" },
                        { month: "June", task: "Draft accounts", status: "upcoming" },
                        { month: "September", task: "Final submission", status: "upcoming" }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start">
                          <div className="relative">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              item.status === 'completed' ? 'bg-[#A1F1BE]' :
                              item.status === 'current' ? 'bg-[#A1F1BE] animate-pulse' :
                              'bg-gray-200'
                            }`}>
                              {item.status === 'completed' && <CheckCircle className="w-5 h-5 text-gray-900" />}
                              {item.status === 'current' && <div className="w-3 h-3 bg-gray-900 rounded-full" />}
                              {item.status === 'upcoming' && <div className="w-2 h-2 bg-gray-500 rounded-full" />}
                            </div>
                            {idx < 3 && (
                              <div className={`absolute top-10 left-1/2 w-0.5 h-8 -translate-x-1/2 ${
                                item.status === 'completed' ? 'bg-[#A1F1BE]' : 'bg-gray-200'
                              }`} />
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="font-semibold text-gray-900">{item.month}</div>
                            <div className="text-sm text-gray-600">{item.task}</div>
                            <div className={`text-xs mt-1 ${
                              item.status === 'completed' ? 'text-green-600' :
                              item.status === 'current' ? 'text-[#A1F1BE] font-semibold' :
                              'text-gray-500'
                            }`}>
                              {item.status === 'completed' ? '✓ Completed' :
                               item.status === 'current' ? '● In Progress' :
                               '○ Upcoming'}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-gray-100">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="text-sm text-gray-500">Next Deadline</div>
                          <div className="text-lg font-bold text-gray-900">31 March</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500">Days Remaining</div>
                          <div className="text-2xl font-bold text-[#A1F1BE]">45</div>
                        </div>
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
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Service Overview</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  We manage compliance with care and foresight, not last-minute urgency. Our approach removes uncertainty, missed deadlines, and unnecessary follow-ups.
                </p>
                <p>
                  Trust is built through transparency, accuracy, and consistency in handling your year-end accounts and tax obligations.
                </p>
              </div>
            </motion.div>

            {/* Process Steps */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our 4-Step Process</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {processSteps.map((step, idx) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                      <div className="text-3xl font-bold text-[#A1F1BE] mb-4">{step.step}</div>
                      <step.icon className="w-8 h-8 text-gray-900 mb-4" />
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h4>
                      <p className="text-sm text-gray-600">{step.desc}</p>
                    </div>
                    {idx < processSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 right-0 w-6 h-0.5 bg-gray-200 transform translate-x-3" />
                    )}
                  </motion.div>
                ))}
              </div>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Comprehensive Compliance Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              End-to-end support for your year-end filing and tax obligations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {subServices.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex p-4 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl mb-6">
                  <service.icon className="w-8 h-8 text-gray-900" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-700 mb-6">{service.desc}</p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <CheckCircle className="w-5 h-5 text-[#A1F1BE] mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to={service.link}
                  className="inline-flex items-center text-gray-900 font-semibold hover:text-[#A1F1BE] transition-colors"
                >
                  Learn More
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Assurance */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-[#A1F1BE]/10 to-transparent rounded-2xl p-8 md:p-12"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/3">
                  <div className="w-20 h-20 bg-[#A1F1BE] rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                    <Lock className="w-10 h-10 text-gray-900" />
                  </div>
                </div>
                <div className="md:w-2/3">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Compliance Guarantee</h3>
                  <p className="text-gray-700 mb-6">
                    We guarantee accurate and timely submissions to Companies House and HMRC. Our expert team stays updated with the latest regulations to ensure your business remains fully compliant.
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Award className="w-5 h-5 text-[#A1F1BE] mr-2" />
                      <span className="text-sm text-gray-600">100% Submission Rate</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-[#A1F1BE] mr-2" />
                      <span className="text-sm text-gray-600">Zero Penalties</span>
                    </div>
                  </div>
                </div>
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
              Stress-Free Year-End Filing
            </h2>
            <p className="text-lg text-gray-800 mb-8">
              Let us handle your compliance while you focus on growing your business.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all hover:scale-105"
              >
                Get Started Today
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-50 transition-all"
              >
                Request Quote
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default YearEndFiling;