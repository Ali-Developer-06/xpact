import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Shield, FileText, Target, TrendingUp,
  CheckCircle, ArrowRight, Calculator, Zap,
  Clock, PieChart, DollarSign, AlertCircle
} from 'lucide-react';

const TaxAdvisory = () => {
  const services = [
    {
      icon: Calculator,
      title: "Tax Planning",
      desc: "Strategic tax planning aligned with business objectives",
      features: ["Tax efficiency analysis", "Timing optimization", "Structure review"]
    },
    {
      icon: FileText,
      title: "Compliance Support",
      desc: "Ensure all tax obligations are met accurately and timely",
      features: ["Tax return preparation", "Deadline management", "Documentation support"]
    },
    {
      icon: Target,
      title: "Strategic Advice",
      desc: "Tax implications for business decisions and growth plans",
      features: ["Expansion planning", "M&A tax considerations", "International tax"]
    },
    {
      icon: Shield,
      title: "Risk Management",
      desc: "Identify and mitigate potential tax risks and exposures",
      features: ["Risk assessment", "Audit support", "Dispute resolution"]
    }
  ];

  const benefits = [
    "Fewer surprises and unexpected tax liabilities",
    "Better cash flow planning and management",
    "Responsible, compliant tax decision-making",
    "Confidence in long-term financial positioning",
    "Clear understanding of tax implications",
    "Proactive rather than reactive tax management"
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center px-4 py-2 bg-[#A1F1BE] rounded-full mb-6">
              <span className="text-gray-900 font-medium">Expert Tax Guidance</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tax Advisory
            </h1>
            
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Strategic tax decisions for long-term business performance and stability
            </p>
          </motion.div>

          {/* Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#A1F1BE]/10 to-transparent rounded-2xl p-8 mb-12"
          >
            <div className="flex items-start space-x-4">
              <Shield className="w-8 h-8 text-[#A1F1BE] mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">What This Service Solves</h2>
                <p className="text-gray-700 mb-4">
                  Many tax issues arise not from avoidance, but from poor timing, lack of foresight, 
                  or unclear understanding. Businesses often discover consequences too late — when flexibility is gone.
                </p>
                <p className="text-gray-700">
                  Tax Advisory brings structure and foresight to tax-related decisions, 
                  helping businesses understand implications before they're made.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Services Grid */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Tax Advisory Services</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {services.map((service, idx) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#A1F1BE]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-6 h-6 text-[#A1F1BE]" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h4>
                      <p className="text-gray-600 text-sm mb-4">{service.desc}</p>
                      <ul className="space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center text-sm text-gray-700">
                            <CheckCircle className="w-4 h-4 text-[#A1F1BE] mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Key Benefits</h3>
            
            <div className="bg-white rounded-xl p-8 border border-gray-100">
              <ul className="space-y-4">
                {benefits.map((benefit, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start"
                  >
                    <Zap className="w-5 h-5 text-[#A1F1BE] mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Who It's For */}
          <div className="mb-12">
            <div className="bg-gradient-to-r from-[#A1F1BE] to-[#90e1b0] rounded-2xl p-8 text-gray-900">
              <h3 className="text-2xl font-bold mb-6">Who This Is For</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5" />
                    <span>Businesses planning growth or restructuring</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5" />
                    <span>Directors wanting clarity around tax exposure</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5" />
                    <span>Companies seeking responsible tax management</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Target className="w-5 h-5" />
                    <span>Leaders who value informed decisions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Approach */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Approach</h3>
            
            <div className="bg-white rounded-xl p-8 border border-gray-100">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <AlertCircle className="w-6 h-6 text-[#A1F1BE] mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Clarity First</h4>
                    <p className="text-gray-700">
                      We focus on explaining the impact of tax decisions in plain terms, 
                      ensuring leadership teams understand how tax fits into the wider financial picture.
                    </p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-[#A1F1BE] mr-2" />
                      <span className="text-gray-700">Tax planning aligned with business strategy</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-[#A1F1BE] mr-2" />
                      <span className="text-gray-700">Understanding tax exposure before decisions</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-[#A1F1BE] mr-2" />
                      <span className="text-gray-700">Structuring advice for growth or change</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-[#A1F1BE] mr-2" />
                      <span className="text-gray-700">Clear explanations without technical overload</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                Good tax advice doesn't complicate decisions — it supports them. 
                Clarity allows businesses to plan responsibly and move forward with confidence.
              </p>
            </div>
            
            <Link
              to="/booking"
              className="inline-flex items-center px-8 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors"
            >
              Get Tax Consultation
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxAdvisory;