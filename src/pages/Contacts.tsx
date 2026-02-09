import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LuMapPinned } from "react-icons/lu";
import { IoMailUnread } from "react-icons/io5";
import { FaPhoneVolume } from "react-icons/fa6";
import { IoIosClock } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa6";

const Contacts: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you! Your message has been sent. We\'ll contact you within 24 hours.');
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d0d0c]/90 via-[#184d37]/50 to-[#0d0d0c]/80 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-[#d3ae4e]/20 to-[#bead5e]/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDuration: '8s'}}></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-[#184d37]/20 to-[#3a4e1e]/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDuration: '10s', animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-[#d3ae4e]/10 to-[#184d37]/10 rounded-full mix-blend-multiply filter blur-2xl animate-ping" style={{animationDuration: '12s'}}></div>
      </div>

      <div className="relative z-10 pt-24 pb-20 px-4 md:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24 max-w-4xl mx-auto"
        >
          <motion.h1 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-[#d3ae4e] via-[#bead5e] to-[#184d37] bg-clip-text text-transparent mb-6 leading-tight drop-shadow-2xl"
          >
            Get In Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-white/90 font-light max-w-2xl mx-auto mb-12 drop-shadow-lg"
          >
            Ready to discover your dream property? Our experts are here to help.
          </motion.p>
        </motion.div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Floating badges */}
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                repeatType: "reverse" 
              }}
              className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-r from-[#d3ae4e]/30 to-[#bead5e]/30 rounded-2xl blur-xl"
            />
            
            <div className="bg-white/10 backdrop-blur-2xl border border-[#d3ae4e]/30 rounded-3xl p-8 md:p-12 shadow-2xl hover:shadow-[#d3ae4e]/25 hover:border-[#d3ae4e]/50 transition-all duration-500">
              <h3 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] bg-clip-text text-transparent mb-8 drop-shadow-xl">
                Send us a message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-5 md:p-6 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/70 text-lg focus:outline-none focus:border-[#d3ae4e]/60 focus:ring-4 focus:ring-[#d3ae4e]/30 transition-all duration-400"
                      required
                    />
                  </motion.div>
                  
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full p-5 md:p-6 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/70 text-lg focus:outline-none focus:border-[#d3ae4e]/60 focus:ring-4 focus:ring-[#d3ae4e]/30 transition-all duration-400"
                      required
                    />
                  </motion.div>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-5 md:p-6 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/70 text-lg focus:outline-none focus:border-[#d3ae4e]/60 focus:ring-4 focus:ring-[#d3ae4e]/30 transition-all duration-400"
                    required
                  />
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full p-5 md:p-6 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/70 text-lg focus:outline-none focus:border-[#d3ae4e]/60 focus:ring-4 focus:ring-[#d3ae4e]/30 transition-all duration-400 appearance-none bg-no-repeat bg-right"
                  >
                    <option value="">Interested In...</option>
                    <option value="land">Land Purchase</option>
                    <option value="residential">Residential Properties</option>
                    <option value="commercial">Commercial Properties</option>
                    <option value="investment">Investment Advice</option>
                  </select>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell us about your property needs..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full p-5 md:p-6 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/70 text-lg resize-none focus:outline-none focus:border-[#d3ae4e]/60 focus:ring-4 focus:ring-[#d3ae4e]/30 transition-all duration-400"
                  />
                </motion.div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className="w-full p-6 md:p-8 bg-gradient-to-r from-[#184d37] via-[#3a4e1e] to-[#184d37] text-white font-black text-xl md:text-2xl rounded-3xl shadow-2xl hover:shadow-3xl hover:shadow-[#184d37]/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-400 flex items-center justify-center gap-3 border border-[#184d37]/30"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-12"
          >
            {/* Contact Details */}
            <div className="bg-white/5 backdrop-blur-2xl border border-[#d3ae4e]/20 rounded-3xl p-8 md:p-12 shadow-2xl hover:shadow-[#d3ae4e]/25">
              <h3 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] bg-clip-text text-transparent mb-8 drop-shadow-xl">
                Visit Us
              </h3>
              
              <div className="space-y-6">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                  className="flex items-start gap-4 p-6 bg-[#184d37]/20 rounded-2xl hover:bg-[#184d37]/30 transition-all border border-[#184d37]/30 hover:border-[#d3ae4e]/40"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl mt-1 text-[#0d0d0c]">
                    <LuMapPinned size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Westlands, Nairobi</h4>
                    <p className="text-white/90">Westlands Square, 5th Floor</p>
                    <p className="text-white/90">Nairobi, Kenya</p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.0 }}
                  className="flex items-center gap-4 p-6 bg-[#184d37]/20 rounded-2xl hover:bg-[#184d37]/30 transition-all border border-[#184d37]/30 hover:border-[#d3ae4e]/40"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-[#184d37] to-[#3a4e1e] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl text-white">
                    <FaPhoneVolume />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Phone</h4>
                    <a href="tel:+254700123456" className="text-white/95 hover:text-[#d3ae4e] text-xl font-semibold block transition-colors">+254 700 123 456</a>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 }}
                  className="flex items-center gap-4 p-6 bg-[#184d37]/20 rounded-2xl hover:bg-[#184d37]/30 transition-all border border-[#184d37]/30 hover:border-[#d3ae4e]/40"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl text-[#0d0d0c]">
                    <IoMailUnread />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Email</h4>
                    <a href="mailto:info@west60mwangaza.com" className="text-white/95 hover:text-[#d3ae4e] text-xl font-semibold block transition-colors">info@west60mwangaza.com</a>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                  className="flex items-center gap-4 p-6 bg-[#184d37]/20 rounded-2xl hover:bg-[#184d37]/30 transition-all border border-[#184d37]/30 hover:border-[#d3ae4e]/40"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-[#0d0d0c] to-[#184d37] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl text-white">
                    <IoIosClock />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Hours</h4>
                    <p className="text-white/90">Mon - Sat: 8:00 AM - 6:00 PM</p>
                    <p className="text-white/90">Sun: 10:00 AM - 4:00 PM</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <motion.a 
                href="https://wa.me/254700123456"
                whileHover={{ scale: 1.05 }}
                className="group flex items-center justify-center gap-3 p-6 bg-gradient-to-r from-[#184d37] to-[#3a4e1e] text-white font-bold rounded-2xl shadow-2xl hover:shadow-3xl hover:shadow-[#184d37]/40 transition-all duration-400 border border-[#184d37]/30"
              >
                <span className="text-xl"><FaWhatsapp /></span>
                WhatsApp
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
              
              <motion.a 
                href="tel:+254700123456"
                whileHover={{ scale: 1.05 }}
                className="group flex items-center justify-center gap-3 p-6 bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] text-[#0d0d0c] font-bold rounded-2xl shadow-2xl hover:shadow-3xl hover:shadow-[#d3ae4e]/40 transition-all duration-400 border border-[#d3ae4e]/40"
              >
                <span className="text-xl"><FaPhoneVolume /></span>
                Call Now
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
