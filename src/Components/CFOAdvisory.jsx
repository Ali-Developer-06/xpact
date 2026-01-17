import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, BarChart3, Target, Users,
  CheckCircle, ArrowRight, Shield, Zap,
  PieChart, Clock, DollarSign, Lightbulb
} from 'lucide-react';

const CFOAdvisory = () => {
  const services = [
    {
      icon: BarChart3,
      title: "Strategic Planning",
      desc: "Long-term financial roadmaps aligned with business objectives",
      features: ["Business forecasting", "Growth strategy", "Market analysis"]
    },
    {
      icon: PieChart,
      title: "Cash Flow Management",
      desc: "Optimize cash flow and working capital management",
      features: ["Cash flow forecasting", "Working capital optimization", "Liquidity planning"]
    },
    {
      icon: Target,
      title: "Financial Modeling",
      desc: "Build robust financial models for decision-making",
      features: ["Scenario analysis", "Valuation models", "Investment appraisal"]
    },
    {
      icon: Users,
      title: "Board Advisory",
      desc: "Support board-level financial discussions and reporting",
      features: ["Board presentations", "Investor relations", "Stakeholder management"]
    }
  ];

  const benefits = [
    "Senior-level financial expertise without full-time cost",
    "Strategic insights for growth and funding decisions",
    "Improved financial discipline across the organization",
    "Confident, data-driven leadership decisions",
    "Better cash flow control and risk management",
    "Stronger alignment between strategy and financials"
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
              <span className="text-gray-900 font-medium">Strategic Finance</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              CFO Advisory
            </h1>
            
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Senior-level financial thinking for growing businesses without the cost of a full-time CFO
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
              <TrendingUp className="w-8 h-8 text-[#A1F1BE] mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">What This Service Solves</h2>
                <p className="text-gray-700 mb-4">
                  Many growing businesses reach a stage where basic accounting is no longer enough. 
                  Reports exist, but decisions still feel uncertain. Cash flow pressure appears unexpectedly, 
                  forecasts lack confidence, and financial conversations remain reactive.
                </p>
                <p className="text-gray-700">
                  CFO Advisory fills this gap by providing experienced financial oversight and strategic input 
                  aligned with business goals.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Services Grid */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our CFO Advisory Services</h3>
            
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
                    <Users className="w-5 h-5" />
                    <span>Founders scaling their business</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Target className="w-5 h-5" />
                    <span>Directors needing clearer financial direction</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5" />
                    <span>Businesses preparing for growth or funding</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Lightbulb className="w-5 h-5" />
                    <span>Leadership teams seeking confident decisions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Outcomes */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Expected Outcomes</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: DollarSign, text: "Clear financial direction" },
                { icon: Shield, text: "Improved cash flow control" },
                { icon: Lightbulb, text: "Better-quality decisions" },
                { icon: Clock, text: "Reduced financial uncertainty" }
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4 text-center border border-gray-100">
                  <item.icon className="w-8 h-8 text-[#A1F1BE] mx-auto mb-2" />
                  <p className="text-sm text-gray-700">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                CFO Advisory isn't about adding layers — it's about removing confusion. 
                When leaders understand their financial position clearly, decisions become deliberate, not reactive.
              </p>
            </div>
            
            <Link
              to="/booking"
              className="inline-flex items-center px-8 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors"
            >
              Schedule CFO Consultation
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CFOAdvisory;