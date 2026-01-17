import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Target, Award, Users, Globe, 
  Shield, TrendingUp, Clock, Zap,
  ArrowRight, ChevronRight, Star,
  Building, Heart, Lightbulb, BarChart3,
  MessageSquare, MapPin, Phone, Mail
} from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Clarity First",
      desc: "We believe in transparent, understandable financial reporting that empowers decision-making.",
      color: "from-[#A1F1BE] to-[#90e1b0]"
    },
    {
      icon: Shield,
      title: "Integrity & Trust",
      desc: "Building lasting relationships through honest advice and ethical practices.",
      color: "from-[#A1F1BE] to-[#80d1a2]"
    },
    {
      icon: TrendingUp,
      title: "Growth Focused",
      desc: "Supporting businesses not just to survive, but to thrive and expand.",
      color: "from-[#A1F1BE] to-[#70c194]"
    },
    {
      icon: Users,
      title: "Partnership Approach",
      desc: "Working as an extension of your team, not just as an external service provider.",
      color: "from-[#A1F1BE] to-[#60b186]"
    }
  ];

  const team = [
    {
      name: "Sarah Mitchell",
      role: "Founder & CEO",
      experience: "15+ years",
      specialty: "Financial Strategy",
      imageColor: "bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0]"
    },
    {
      name: "David Chen",
      role: "Head of Advisory",
      experience: "12+ years",
      specialty: "CFO Services",
      imageColor: "bg-gradient-to-br from-[#A1F1BE] to-[#80d1a2]"
    },
    {
      name: "Emma Wilson",
      role: "Compliance Director",
      experience: "10+ years",
      specialty: "Tax & Regulation",
      imageColor: "bg-gradient-to-br from-[#A1F1BE] to-[#70c194]"
    },
    {
      name: "Michael Brown",
      role: "Technology Lead",
      experience: "8+ years",
      specialty: "Digital Solutions",
      imageColor: "bg-gradient-to-br from-[#A1F1BE] to-[#60b186]"
    }
  ];

  const milestones = [
    { year: "2013", event: "Reach Global Founded", desc: "Started as a traditional accounting firm" },
    { year: "2016", event: "Digital Transformation", desc: "Adopted cloud-based solutions" },
    { year: "2019", event: "XPACT Launch", desc: "Modern financial service platform" },
    { year: "2021", event: "500+ Clients", desc: "Serving businesses nationwide" },
    { year: "2023", event: "FCA Accreditation", desc: "Full regulatory compliance" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#A1F1BE]/20 to-white pt-24 pb-16 md:pb-24">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(#A1F1BE 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }} />
        </div>
        
        {/* Animated Elements */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#A1F1BE]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-[#A1F1BE]/5 rounded-full blur-3xl" />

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
                    <span className="text-gray-900 font-medium">Our Story & Mission</span>
                  </div>
                  
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                    About
                    <span className="block text-[#A1F1BE] mt-2">XPACT</span>
                  </h1>
                  
                  <p className="text-2xl md:text-3xl text-gray-600 font-normal">
                    Financial clarity through expertise & innovation
                  </p>
                  
                  <div className="space-y-6">
                    <p className="text-xl text-gray-700 leading-relaxed">
                      MyTaxPact is a trusted online tax service, backed by the expertise of <strong>Reach Global</strong> - an accredited firm of Chartered Certified Accountants with over ten years of experience.
                    </p>
                    
                    <p className="text-xl text-gray-700 leading-relaxed">
                      We specialise in helping self-employed individuals and CIS subcontractors maximise their tax refunds and streamline their filing process.
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6">
                    {[
                      { value: "10+", label: "Years Experience", icon: Award },
                      { value: "500+", label: "Clients Served", icon: Users },
                      { value: "100%", label: "Compliance", icon: Shield },
                      { value: "24/7", label: "Support", icon: Clock }
                    ].map((stat, idx) => {
                      const Icon = stat.icon;
                      return (
                        <div key={idx} className="text-center">
                          <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                          <div className="flex items-center justify-center space-x-2">
                            <Icon className="w-4 h-4 text-[#A1F1BE]" />
                            <span className="text-sm text-gray-600">{stat.label}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-5">
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="relative"
                >
                  {/* Mission Card */}
                  <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-6">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-xl flex items-center justify-center">
                        <Target className="w-6 h-6 text-gray-900" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">Our Mission</h3>
                        <p className="text-sm text-gray-500">Why we exist</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-6">
                      To empower businesses with financial clarity through innovative technology and expert guidance, transforming complex financial data into actionable insights for confident growth.
                    </p>
                    
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-[#A1F1BE]/20 rounded-lg flex items-center justify-center">
                        <Lightbulb className="w-5 h-5 text-[#A1F1BE]" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Innovation Driven</div>
                        <div className="text-sm text-gray-500">Cutting-edge financial solutions</div>
                      </div>
                    </div>
                  </div>

                  {/* Accreditation Card */}
                  <div className="bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-2xl p-6 text-gray-900">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                          <Award className="w-5 h-5 text-gray-900" />
                        </div>
                        <div>
                          <h4 className="font-bold">Certified Experts</h4>
                          <p className="text-sm opacity-90">Fully Accredited</p>
                        </div>
                      </div>
                      <Shield className="w-8 h-8" />
                    </div>
                    <p className="text-sm mb-4">
                      Part of <strong>Reach Global</strong> - Chartered Certified Accountants with full FCA regulation.
                    </p>
                    <div className="text-xs opacity-80">
                      ● FCA Regulated ● ICAEW Member ● GDPR Compliant
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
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
                Our Core Values
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The principles that guide everything we do at XPACT
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, idx) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 h-full">
                    <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <value.icon className="w-8 h-8 text-gray-900" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                    <p className="text-gray-600">{value.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 bg-gradient-to-r from-[#A1F1BE]/10 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Modern Technology, Human Expertise
                </h2>
                
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    As a part of Reach Global, <strong>XPACT combines cutting-edge technology with personalised support</strong> from qualified accounting professionals.
                  </p>
                  
                  <p className="text-lg text-gray-700">
                    Our user-friendly platform allows clients to easily upload their information and track the progress of their claim, while our dedicated team ensures that every filing is handled with the utmost accuracy and care.
                  </p>
                  
                  <div className="space-y-4 pt-4">
                    {[
                      "Real-time financial dashboards",
                      "Secure document management",
                      "Automated compliance checks",
                      "Mobile app accessibility",
                      "Live reporting and analytics",
                      "Integration with accounting software"
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <Zap className="w-5 h-5 text-[#A1F1BE]" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Tech Stack Visualization */}
                <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Technology Stack</h3>
                  
                  <div className="space-y-6">
                    {[
                      { name: "Cloud Platform", level: 95 },
                      { name: "Security Systems", level: 100 },
                      { name: "AI Analytics", level: 85 },
                      { name: "Automation Tools", level: 90 },
                      { name: "Mobile Integration", level: 88 }
                    ].map((tech, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-900">{tech.name}</span>
                          <span className="font-semibold text-[#A1F1BE]">{tech.level}%</span>
                        </div>
                        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[#A1F1BE] to-[#90e1b0] rounded-full transition-all duration-1000"
                            style={{ width: `${tech.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                    <div className="inline-flex items-center space-x-2 text-sm text-gray-600">
                      <Shield className="w-4 h-4 text-[#A1F1BE]" />
                      <span>Enterprise-grade security & encryption</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Journey
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From traditional accounting to modern financial solutions
              </p>
            </div>

            {/* Timeline */}
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-[#A1F1BE] to-transparent hidden md:block" />
              
              <div className="space-y-12">
                {milestones.map((milestone, idx) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className={`flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    {/* Left Content */}
                    <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                      <div className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 ${idx % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                        <div className="text-sm font-semibold text-[#A1F1BE] mb-2">{milestone.year}</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.event}</h3>
                        <p className="text-gray-600">{milestone.desc}</p>
                      </div>
                    </div>
                    
                    {/* Center Dot */}
                    <div className="my-4 md:my-0 md:mx-4">
                      <div className="w-6 h-6 bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-full border-4 border-white shadow-lg" />
                    </div>
                    
                    {/* Right Year */}
                    <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
                      <div className="text-4xl font-bold text-gray-300">{milestone.year}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gradient-to-b from-white to-[#A1F1BE]/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Meet Our Leadership
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experienced professionals dedicated to your financial success
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, idx) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 h-full">
                    {/* Profile Image Placeholder */}
                    <div className={`${member.imageColor} w-full h-48 rounded-xl mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                      <Users className="w-16 h-16 text-white opacity-80" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    <div className="text-[#A1F1BE] font-semibold mb-3">{member.role}</div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <Award className="w-4 h-4 mr-2 text-[#A1F1BE]" />
                        <span>{member.experience} experience</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <BarChart3 className="w-4 h-4 mr-2 text-[#A1F1BE]" />
                        <span>Specialty: {member.specialty}</span>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-gray-100">
                      <div className="flex space-x-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Office Location */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-r from-[#A1F1BE]/10 to-transparent rounded-2xl p-8 md:p-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Our London Office</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <MapPin className="w-6 h-6 text-[#A1F1BE] mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                        <p className="text-gray-700">
                          22 Upper Ground, Southwark<br />
                          London, SE1 9PD<br />
                          United Kingdom
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <Phone className="w-6 h-6 text-[#A1F1BE] mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Contact</h4>
                        <p className="text-gray-700">
                          Phone: 0333 050 0692<br />
                          Email: info@xpactfinancial.co.uk
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <Clock className="w-6 h-6 text-[#A1F1BE] mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Business Hours</h4>
                        <p className="text-gray-700">
                          Monday - Friday: 9:00 AM - 6:00 PM<br />
                          Saturday: 10:00 AM - 2:00 PM<br />
                          Sunday: Closed
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-[#A1F1BE] to-[#90e1b0] rounded-2xl p-8 text-gray-900">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-gray-900" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Ready to Partner with Us?</h3>
                      <p className="opacity-90">Schedule a meeting at our office</p>
                    </div>
                  </div>
                  
                  <p className="mb-6">
                    Visit our London office for a face-to-face consultation with our financial experts.
                  </p>
                  
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center w-full py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors"
                  >
                    Book Office Visit
                    <ArrowRight className="ml-2" size={20} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-[#A1F1BE] to-[#90e1b0]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Join 500+ Businesses That Trust XPACT
            </h2>
            <p className="text-lg text-gray-800 mb-8 max-w-3xl mx-auto">
              Experience the perfect blend of human expertise and modern technology for all your financial needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all hover:scale-105"
              >
                Get In Touch
              </Link>
              <Link
                to="/booking"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-50 transition-all"
              >
                Book Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;