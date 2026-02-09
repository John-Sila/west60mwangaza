import React from 'react';
import { motion } from 'framer-motion';
import ConsultancyImage from '../assets/Services/consultancy.png';
import LandSalesImage from '../assets/Services/sellingLand.png';
import ManagementImage from '../assets/Services/management.png';

interface Service {
  icon: string;
  title: string;
  desc: string;
}

const services: Service[] = [
  {
    icon: LandSalesImage, 
    title: 'Selling Land',
    desc: 'West60 Mwangaza Properties deals in selling of land. We have the best rates in town and our plots are well documented to ensure our clients have a peace of mind.'
  },
  {
    icon: ConsultancyImage, 
    title: 'Consultancy on Land Issues',
    desc: 'Do you have burning questions on how, where and when to acquire land? Come to us and we will walk the journey with you.'
  },
  {
    icon: ManagementImage, 
    title: 'Management Projects',
    desc: 'Do you have a large piece of land and need a reputable firm to handle the sub-division and sale? Come to us.'
  },
];

const Services: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#184d37]/5 via-[#bead5e]/5 to-[#0d0d0c]/5 py-24 px-4 md:px-8 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-10 w-72 h-72 bg-gradient-to-r from-[#d3ae4e]/20 to-[#184d37]/20 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute bottom-40 right-20 w-64 h-64 bg-gradient-to-r from-[#bead5e]/20 to-[#3a4e1e]/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-3000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <motion.h1 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-black bg-gradient-to-r from-[#184d37] via-[#0d0d0c] to-[#3a4e1e] bg-clip-text text-transparent mb-6 drop-shadow-2xl"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-[#184d37]/80 font-light max-w-3xl mx-auto leading-relaxed"
          >
            Comprehensive real estate solutions tailored for your land investment journey
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 80, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              whileHover={{ 
                y: -20, 
                scale: 1.02,
                boxShadow: "0 35px 60px -20px rgba(24,77,55,0.25)"
              }}
              className="group relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl border border-[#184d37]/20 shadow-xl hover:shadow-2xl hover:shadow-[#d3ae4e]/25 hover:border-[#d3ae4e]/40 transition-all duration-700"
            >
              {/* Service Image */}
              <div className="relative h-64 md:h-72 overflow-hidden rounded-t-3xl">
                <img 
                  src={service.icon} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 group-hover:brightness-110"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0c]/60 via-[#184d37]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                {/* Service Number Badge */}
                <motion.div 
                  className="absolute top-6 left-6 w-14 h-14 bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] text-[#0d0d0c] rounded-2xl flex items-center justify-center font-bold text-xl shadow-2xl border-2 border-[#d3ae4e]/50"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {i + 1}
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-10">
                <motion.h3 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="text-2xl md:text-3xl font-black bg-gradient-to-r from-[#184d37] to-[#3a4e1e] bg-clip-text text-transparent mb-4 group-hover:scale-105 transition-all duration-300"
                >
                  {service.title}
                </motion.h3>
                
                <motion.p 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg text-[#0d0d0c]/80 leading-relaxed mb-8 line-clamp-3"
                >
                  {service.desc}
                </motion.p>

                <motion.div 
                  className="flex items-center gap-3 pt-2 opacity-0 group-hover:opacity-100 transition-all duration-500"
                  initial={{ x: 20 }}
                  whileHover={{ x: 0 }}
                >
                  <div className="w-3 h-3 bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] rounded-full shadow-lg" />
                  <span className="text-sm font-semibold text-[#184d37] uppercase tracking-wide hover:text-[#d3ae4e] transition-colors">Learn More</span>
                </motion.div>
              </div>

              {/* Floating accent elements */}
              <motion.div 
                className="absolute top-4 right-4 w-24 h-24 bg-gradient-to-r from-[#d3ae4e]/30 to-[#184d37]/30 rounded-2xl blur-xl opacity-80"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  repeatType: "reverse" 
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center py-24 mt-20 bg-gradient-to-b from-[#184d37]/5 to-transparent"
        >
          <div className="max-w-3xl mx-auto">
            <motion.h3 
              className="text-3xl md:text-4xl font-black bg-gradient-to-r from-[#184d37] via-[#0d0d0c] to-[#3a4e1e] bg-clip-text text-transparent mb-6 drop-shadow-xl"
            >
              Ready to Start Your Land Journey?
            </motion.h3>
            <motion.p className="text-xl text-[#184d37]/80 mb-10 max-w-2xl mx-auto">
              Our experts are ready to guide you through every step of your real estate investment.
            </motion.p>
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(24,77,55,0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="px-16 py-7 bg-gradient-to-r from-[#184d37] via-[#3a4e1e] to-[#184d37] text-white text-xl font-bold rounded-3xl shadow-2xl hover:shadow-3xl hover:shadow-[#184d37]/50 transition-all duration-300 border border-[#184d37]/30"
            >
              Get Expert Consultation
            </motion.button>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Services;
