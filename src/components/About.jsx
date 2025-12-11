import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import cyber from "../assets/cyber.png";       
import mission from "../assets/mission.png";   
import vision from "../assets/vision.png";     

const About = () => {
  return (
    <div className="pt-24 text-white bg-gradient-to-b from-[#090d1a] to-[#0f1528]">

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center px-6 md:px-16 lg:px-32 mb-16"
      >
        <h2 className="text-sm tracking-widest text-indigo-400 font-semibold mb-2">ABOUT VISIONCRYPT</h2>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Uncover Hidden Data with VisionCrypt</h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          VisionCrypt is a professional-grade steganography and cybersecurity toolkit.  
          Dive into hidden files, analyze metadata, track digital footprints, and strengthen your online security.
        </p>
      </motion.div>

      {/* Why VisionCrypt Section */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row items-center justify-center gap-12 px-6 md:px-16 lg:px-32 mb-16"
      >
        <div className="md:w-1/2 bg-[#0f1528]/50 p-8 rounded-3xl border border-white/10 shadow-lg">
          <h3 className="text-3xl font-bold text-indigo-400 mb-4">Why VisionCrypt?</h3>
          <p className="text-gray-400 mb-4">
            Detect hidden messages, uncover multi-layer steganography, analyze digital artifacts, and generate strong passwords.  
            Ideal for OSINT, digital forensics, and cybersecurity professionals.
          </p>
          <p className="text-gray-400">
            Built for accuracy, speed, and reliability, VisionCrypt empowers professional-grade investigations.
          </p>
        </div>
        <div className="md:w-1/2">
          <img
            src={cyber}
            alt="Cyber Security"
            className="rounded-3xl shadow-lg w-[400px] h-[250px] object-cover mx-auto"
          />
        </div>
      </motion.div>

      {/* Our Mission Section */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 md:px-16 lg:px-32 mb-16"
      >
        <div className="bg-[#0f1528]/50 p-8 rounded-3xl border border-white/10 shadow-lg flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <img
              src={mission}
              alt="Mission"
              className="rounded-3xl shadow-lg w-[500px] h-[300px] object-cover mx-auto"
            />
          </div>
          <div className="md:w-1/2">
            <h3 className="text-3xl font-bold text-indigo-400 mb-4">Our Mission</h3>
            <p className="text-gray-400 mb-2">
              Empower users to uncover hidden data, enhance digital privacy, and explore steganography safely and professionally.
            </p>
            <p className="text-gray-400">
              VisionCrypt simplifies complex digital investigations, making them faster, deeper, and more accurate for researchers and professionals alike.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Our Vision Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 md:px-16 lg:px-32 mb-16 flex flex-col md:flex-row items-center gap-8"
      >
        <div className="md:w-1/2">
          <h3 className="text-3xl font-bold text-indigo-400 mb-4">Our Vision</h3>
          <p className="text-gray-400 mb-4">
            Build VisionCrypt as a leading cybersecurity and steganography platform to uncover hidden information, verify digital content, and protect digital identities.
          </p>
          <p className="text-gray-400">
            Our vision: a world where digital investigations are simple, precise, and accessible for all.
          </p>
        </div>
        <div className="md:w-1/2">
          <img
            src={vision}
            alt="Vision"
            className="rounded-3xl shadow-lg w-[500px] h-[300px] object-cover mx-auto"
          />
        </div>
      </motion.div>

      {/* Community & Support Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 md:px-16 lg:px-32 mb-16 text-center"
      >
        <h2 className="text-3xl font-bold text-indigo-400 mb-6">Community & Support</h2>
        <p className="text-gray-400 max-w-3xl mx-auto mb-4">
          Supported by cybersecurity professionals, digital forensics experts, and OSINT researchers.  
          Collaborate, learn, and contribute to safer digital investigations.
        </p>
        <p className="text-gray-400 max-w-3xl mx-auto">
          Our dedicated support team ensures users get guidance on tool usage, result interpretation, and advanced features.
        </p>
      </motion.div>

      {/* Get Started Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 md:px-16 lg:px-32 text-center mb-24"
      >
        <h2 className="text-4xl font-bold mb-6">Get Started with VisionCrypt</h2>
        <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
          Explore VisionCrypt’s complete suite of tools to analyze files, uncover hidden information, and enhance your digital investigation capabilities.
        </p>
        <Link
          to="/tools"
          className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-teal-500 to-teal-700 hover:opacity-90 text-white font-semibold transition-all"
        >
          Explore Tools
        </Link>
      </motion.div>

    </div>
  );
};

export default About;
