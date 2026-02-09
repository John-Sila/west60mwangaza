import React from 'react';
import { motion } from 'framer-motion';

interface TeamMemberProps {
  name: string;
  rank: string;
  image: string;
  delay?: number;
}

const TeamMember: React.FC<TeamMemberProps> = ({ name, rank, image, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }}
    whileHover={{ 
      scale: 1.05, 
      y: -10,
      boxShadow: "0 30px 60px -15px rgba(24,77,55,0.3)"
    }}
    className="text-center group cursor-pointer relative overflow-hidden rounded-3xl p-8 bg-white/60 backdrop-blur-xl hover:bg-white/90 border border-[#184d37]/20 hover:border-[#d3ae4e]/40 shadow-2xl hover:shadow-[#d3ae4e]/25 transition-all duration-700"
  >
    {/* Team Image with luxury frame */}
    <div className="relative mb-8">
      <div className="w-64 h-64 mx-auto rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-3xl group-hover:shadow-[#184d37]/30 transition-all duration-700 relative z-10 border-4 border-white/50 hover:border-[#d3ae4e]/60">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 group-hover:brightness-110" 
        />
        {/* Luxury gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#184d37]/20 via-transparent to-[#d3ae4e]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>
      
      {/* Floating gold accent */}
      <motion.div 
        className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-[#d3ae4e]/40 to-[#bead5e]/40 rounded-2xl blur-xl"
        animate={{ 
          y: [0, -8, 0],
          rotate: [0, 8, -8, 0]
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          repeatType: "reverse" 
        }}
      />
    </div>

    {/* Name */}
    <motion.h3 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-3xl md:text-4xl font-black bg-gradient-to-r from-[#184d37] via-[#0d0d0c] to-[#3a4e1e] bg-clip-text text-transparent mb-4 drop-shadow-xl group-hover:scale-105 transition-all duration-300"
    >
      {name}
    </motion.h3>

    {/* Rank */}
    <motion.p 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="text-xl font-bold bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] bg-clip-text text-transparent px-6 py-3 rounded-2xl bg-white/20 backdrop-blur-sm border border-[#d3ae4e]/30 shadow-lg hover:shadow-xl hover:shadow-[#d3ae4e]/40 transition-all duration-300"
    >
      {rank}
    </motion.p>

    {/* Subtle status indicator */}
    <motion.div 
      className="absolute top-6 left-6 w-4 h-4 bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] rounded-full shadow-lg"
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      animate={{ 
        scale: [1, 1.2, 1],
        opacity: [0.7, 1, 0.7]
      }}
      transition={{ 
        duration: 2, 
        repeat: Infinity,
        repeatType: "reverse"
      }}
    />
  </motion.div>
);

export default TeamMember;
