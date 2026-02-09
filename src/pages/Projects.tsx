import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Land1 from '../assets/Land/Land1.png';
import Land2 from '../assets/Land/Land2.png';
import Land3 from '../assets/Land/Land3.png';
import Land4 from '../assets/Land/Land4.png';
import Land5 from '../assets/Land/Land5.png';

interface Project {
  id: number;
  image: string;
  title: string;
  desc: string;
  category: 'land' | 'residential' | 'commercial';
  price: string;
  location: string;
  size: string;
}

const projects: Project[] = [
  { 
    id: 1, 
    image: Land1, 
    title: 'Kilimani Prime Land', 
    desc: '5 acres in the heart of Nairobi with commercial potential.',
    category: 'land', 
    price: 'KSh 45M', 
    location: 'Kilimani, Nairobi', 
    size: '5 Acres' 
  },
  { 
    id: 2, 
    image: Land2, 
    title: 'Lavington Views', 
    desc: '3 acres elevated plot with panoramic city views.',
    category: 'land', 
    price: 'KSh 32M', 
    location: 'Lavington, Nairobi', 
    size: '3 Acres' 
  },
  { 
    id: 3, 
    image: Land3, 
    title: 'Runda Luxury Villas', 
    desc: 'Exclusive gated community with 6 modern villas.',
    category: 'residential', 
    price: 'KSh 120M', 
    location: 'Runda, Nairobi', 
    size: '10 Acres' 
  },
  { 
    id: 4, 
    image: Land4, 
    title: 'Westlands Offices', 
    desc: 'Grade A commercial offices with rooftop parking.',
    category: 'commercial', 
    price: 'KSh 250M', 
    location: 'Westlands, Nairobi', 
    size: '2 Acres' 
  },
  { 
    id: 5, 
    image: Land5, 
    title: 'Karen Estate Plot', 
    desc: 'Prime residential land near diplomatic residences.',
    category: 'land', 
    price: 'KSh 28M', 
    location: 'Karen, Nairobi', 
    size: '2.5 Acres' 
  },
];

const categories = ['all', 'land', 'residential', 'commercial'] as const;

const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'land' | 'residential' | 'commercial'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#184d37]/5 via-[#bead5e]/5 to-[#0d0d0c]/5 py-20 px-4 md:px-8">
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
          className="text-5xl md:text-7xl font-black bg-gradient-to-r from-[#184d37] via-[#0d0d0c] to-[#3a4e1e] bg-clip-text text-transparent mb-6 drop-shadow-2xl"
        >
          Our Portfolio
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl text-[#184d37]/80 font-light max-w-2xl mx-auto"
        >
          Premium properties across prime Nairobi locations
        </motion.p>
      </motion.div>

      {/* Filter Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap gap-4 justify-center mb-20 max-w-4xl mx-auto"
      >
        {categories.map((category) => (
          <motion.button
            key={category}
            onClick={() => setSelectedCategory(category)}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`px-8 py-3 rounded-2xl font-semibold text-sm md:text-base shadow-lg transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-[#184d37] to-[#3a4e1e] text-white shadow-[#184d37]/30 border border-[#184d37]/40'
                : 'bg-white/80 text-[#184d37] hover:bg-[#d3ae4e]/10 border border-[#184d37]/20 hover:border-[#d3ae4e]/40 hover:shadow-[#d3ae4e]/20 backdrop-blur-sm'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </motion.button>
        ))}
      </motion.div>

      {/* Masonry Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 mb-12">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -12 }}
                className="break-inside-avoid mb-6 group cursor-pointer relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl hover:shadow-[#184d37]/25 transition-all duration-700 border border-[#184d37]/10 hover:border-[#d3ae4e]/30 bg-white/70 backdrop-blur-sm hover:bg-white/90"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden rounded-3xl">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 md:h-80 object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0c]/70 via-[#184d37]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Price Badge */}
                  <motion.div 
                    className="absolute top-6 right-6 bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] text-[#0d0d0c] px-4 py-3 rounded-2xl font-bold shadow-2xl border border-[#d3ae4e]/50"
                    whileHover={{ scale: 1.08, y: -2 }}
                  >
                    {project.price}
                  </motion.div>

                  {/* Location Badge */}
                  <div className="absolute bottom-6 left-6 bg-gradient-to-r from-[#184d37] to-[#3a4e1e] text-white px-4 py-3 rounded-2xl font-semibold text-sm shadow-2xl border border-[#184d37]/50">
                    📍 {project.location}
                  </div>
                </div>

                {/* Content Overlay */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-[#0d0d0c]/95 via-[#184d37]/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex items-end p-8"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <div className="text-white">
                    <h3 className="text-2xl md:text-3xl font-black mb-3 drop-shadow-lg">{project.title}</h3>
                    <p className="text-lg opacity-95 mb-6 drop-shadow-md leading-relaxed">{project.desc}</p>
                    <div className="flex items-center text-sm opacity-90 gap-6 mb-6">
                      <span>📏 {project.size}</span>
                      <span className="px-3 py-1 bg-[#d3ae4e]/20 text-[#0d0d0c] rounded-xl font-medium"> {project.category.toUpperCase()}</span>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(211,174,78,0.4)" }}
                      className="px-8 py-3 bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] text-[#0d0d0c] font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-[#d3ae4e]/40 border border-[#d3ae4e]/30 transition-all duration-300"
                    >
                      View Details
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#0d0d0c]/95 backdrop-blur-md border border-[#184d37]/20"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              className="max-w-4xl w-full max-h-[90vh] overflow-auto bg-gradient-to-b from-[#184d37]/20 to-[#0d0d0c]/30 backdrop-blur-2xl rounded-3xl border border-[#d3ae4e]/30 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <motion.img 
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-96 object-cover rounded-3xl shadow-2xl border border-[#d3ae4e]/40"
                  />
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-4xl font-black bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] bg-clip-text text-transparent mb-6 drop-shadow-2xl">
                        {selectedProject.title}
                      </h2>
                      <div className="flex flex-wrap gap-4">
                        <div className="bg-gradient-to-r from-[#d3ae4e]/20 to-[#bead5e]/20 text-[#0d0d0c] px-6 py-3 rounded-2xl backdrop-blur-sm font-bold border border-[#d3ae4e]/40 shadow-xl">
                          {selectedProject.price}
                        </div>
                        <div className="bg-gradient-to-r from-[#184d37]/20 to-[#3a4e1e]/20 text-white px-6 py-3 rounded-2xl backdrop-blur-sm font-bold border border-[#184d37]/40 shadow-xl">
                          📍 {selectedProject.location}
                        </div>
                        <div className="bg-gradient-to-r from-[#0d0d0c]/20 to-[#184d37]/20 text-white px-6 py-3 rounded-2xl backdrop-blur-sm font-semibold border border-[#184d37]/40 shadow-xl">
                          📏 {selectedProject.size}
                        </div>
                      </div>
                    </div>
                    <p className="text-xl text-white/95 leading-relaxed drop-shadow-lg">{selectedProject.desc}</p>
                    <div className="flex gap-4 pt-4">
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        className="flex-1 bg-gradient-to-r from-[#184d37] to-[#3a4e1e] text-white py-5 px-8 font-bold rounded-3xl shadow-2xl hover:shadow-3xl hover:shadow-[#184d37]/40 border border-[#184d37]/30 transition-all duration-300"
                      >
                        Contact Agent
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        className="px-10 py-5 bg-gradient-to-r from-[#d3ae4e]/20 to-[#bead5e]/20 text-[#0d0d0c] font-bold rounded-3xl backdrop-blur-sm hover:bg-[#d3ae4e]/40 border-2 border-[#d3ae4e]/50 shadow-xl hover:shadow-[#d3ae4e]/30 transition-all duration-300"
                        onClick={() => setSelectedProject(null)}
                      >
                        Close
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center py-24 mt-20 bg-gradient-to-b from-[#184d37]/5 to-transparent"
      >
        <div className="max-w-2xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-[#184d37] to-[#3a4e1e] bg-clip-text text-transparent mb-6 drop-shadow-xl">
            Ready to find your perfect property?
          </h3>
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(24,77,55,0.4)" }}
            className="px-16 py-7 bg-gradient-to-r from-[#184d37] via-[#3a4e1e] to-[#184d37] text-white text-xl font-bold rounded-3xl shadow-2xl hover:shadow-3xl hover:shadow-[#184d37]/50 mt-8 border border-[#184d37]/30 transition-all duration-300"
          >
            View All Properties
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
};

export default Projects;
