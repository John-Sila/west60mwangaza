import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TeamMember from "../components/TeamMember";
import team1 from "../assets/Persons/team1.png";
import team2 from "../assets/Persons/team2.png";
import team3 from "../assets/Persons/team3.png";
import team4 from "../assets/Persons/team4.png";

const team = [
  { name: "John Doe", rank: "CEO", image: team1 },
  { name: "Jane Smith", rank: "Lead Agent", image: team2 },
  { name: "Mike Johnson", rank: "Sales Manager", image: team3 },
  { name: "Mike Johnson", rank: "Sales Manager", image: team4 },
];

const stats = [
  { number: "500+", label: "Properties Sold" },
  { number: "10+", label: "Years Experience" },
  { number: "98%", label: "Client Satisfaction" },
];

const Home: React.FC = () => {
  const heroRef = useRef(null);

  // Scroll tracking only for hero
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Parallax speeds
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "120%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <div className="relative overflow-hidden">
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden pt-20"
      >
        {/* Background Layer (Parallax) */}
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0"
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `
                linear-gradient(135deg, rgba(24,77,55,0.8), rgba(13,13,12,0.9)),
                url('https://advancedvaluers.co.ke/wp-content/uploads/2023/09/WhatsApp-Image-2023-09-06-at-11.46.53.jpeg')
              `,
            }}
          />
        </motion.div>

        {/* Foreground Content */}
        <motion.div
          style={{ y: contentY }}
          className="relative z-20 max-w-7xl mx-auto text-center px-6"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-block bg-gradient-to-r from-[#d3ae4e]/20 via-[#bead5e]/20 to-[#184d37]/20 backdrop-blur-md border border-[#d3ae4e]/30 px-6 py-3 rounded-full text-[#d3ae4e] mb-8 shadow-lg"
          >
            Premium Real Estate Solutions
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl lg:text-9xl font-black bg-gradient-to-r from-[#d3ae4e] via-[#bead5e] to-[#184d37] bg-clip-text text-transparent mb-8 drop-shadow-2xl"
          >
            West 60 Mwangaza
          </motion.h1>

          <p className="text-xl md:text-2xl text-white/95 max-w-2xl mx-auto mb-12 drop-shadow-lg font-light">
            Discover exceptional properties in prime locations with expert guidance and unmatched service.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-12 py-6 bg-gradient-to-r from-[#184d37] to-[#3a4e1e] text-white font-bold text-lg rounded-2xl shadow-2xl hover:shadow-[#184d37]/50 border border-[#184d37]/20 hover:brightness-105 transition-all duration-300"
            >
              Explore Properties
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-12 py-6 text-white/90 font-semibold text-lg rounded-2xl border-2 border-[#d3ae4e]/40 bg-[#d3ae4e]/10 backdrop-blur-sm hover:bg-[#d3ae4e]/20 hover:border-[#d3ae4e]/60 transition-all duration-300"
            >
              Watch Video Tour
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* STATS SECTION */}
      <section className="relative py-28 px-6 bg-gradient-to-b from-[#0d0d0c] to-[#184d37]/20 text-white overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-[#d3ae4e]/20 rounded-full blur-xl" />
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-[#bead5e]/20 rounded-full blur-xl animate-pulse" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-[#d3ae4e] to-[#bead5e] bg-clip-text text-transparent mb-4 drop-shadow-xl">
            Trusted Excellence
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Proven results that speak for themselves</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="group relative text-center p-12 bg-gradient-to-b from-[#184d37]/20 to-[#0d0d0c]/50 backdrop-blur-xl border border-[#d3ae4e]/20 rounded-3xl shadow-2xl hover:shadow-[#d3ae4e]/25 hover:border-[#d3ae4e]/40 transition-all duration-500"
            >
              <div className="text-5xl font-black bg-gradient-to-r from-[#d3ae4e] via-[#bead5e] to-[#184d37] bg-clip-text text-transparent mb-6 drop-shadow-2xl group-hover:scale-110 transition-all duration-300">
                {stat.number}
              </div>
              <p className="text-white/90 text-lg font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="py-28 px-6 bg-gradient-to-b from-[#184d37]/5 to-white">
        <div className="max-w-6xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-[#184d37] via-[#0d0d0c] to-[#3a4e1e] bg-clip-text text-transparent mb-4 drop-shadow-xl">
            Our Leadership
          </h2>
          <p className="text-[#184d37] text-xl font-light max-w-2xl mx-auto">Meet the experts driving West 60 Mwangaza forward</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {team.map((member, i) => (
            <TeamMember key={i} {...member} delay={i * 0.3} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
