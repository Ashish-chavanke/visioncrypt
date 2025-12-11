import React from "react";
import { motion } from "framer-motion";

// Features array
const features = [
  {
    title: "Vision Stego",
    description: "Scan, decode, reveal metadata, stego, hidden files, and malware uncovered",
  },
  {
    title: "OSINT Mini-Suite",
    description: "Extract information from usernames, emails, and domains",
  },
  {
    title: "Multi-Layer Data Hide",
    description: "Hiding information, folders inside image layers",
  },
  {
    title: "Password Creator",
    description: "Enter plain text to generate encrypted password",
  },
];

const Hero = () => {
  return (
    <div className="relative w-full bg-[#05060F] text-white min-h-screen overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center w-full h-screen px-6 lg:px-12">
        <motion.h1
          className="text-6xl font-extrabold tracking-tight text-transparent md:text-7xl bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          VISIONCRYPT
        </motion.h1>

        <motion.h2
          className="max-w-3xl mt-4 text-2xl font-semibold text-center text-gray-300 md:text-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Unlock the Invisible. Reveal What the World Can't See
        </motion.h2>
      </section>

      {/* Features Section */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-6 py-20">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="bg-[#060A1C] border border-white/10 rounded-2xl p-6 shadow-lg relative hover:scale-105 transition-transform cursor-pointer"
            initial={{ opacity: 0, y: 60 }} // start lower and invisible
            whileInView={{ opacity: 1, y: 0 }} // slide up fully
            viewport={{ once: true, amount: 0.2 }} // trigger when 20% visible
            transition={{ duration: 0.8, delay: index * 0.15, type: "spring", stiffness: 90, damping: 12 }}
          >
            <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
            <p className="text-sm text-gray-300">{feature.description}</p>
          </motion.div>
        ))}
      </section>

      {/* Demo Section */}
      <section className="bg-[#0A0D1A] py-20">
        <div className="max-w-6xl px-6 mx-auto text-center lg:px-12">
          <h2 className="mb-6 text-3xl font-bold text-indigo-400 md:text-4xl">Live Demo</h2>
          <p className="mb-8 text-gray-400">See VisionCrypt tools in action. Upload an image, scan, hide data, or explore OSINT features.</p>
          <a
            href="/tools"
            className="px-8 py-4 font-semibold text-black transition bg-indigo-500 rounded-xl hover:bg-indigo-600"
          >
            Try Demo
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0D1A] border-t border-white/10 text-gray-400 py-12 mt-12">
        <div className="flex flex-col items-center justify-between gap-6 px-6 mx-auto max-w-7xl lg:px-12 md:flex-row">
          <p>© 2025 VisionCrypt. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-white">Twitter</a>
            <a href="#" className="transition hover:text-white">LinkedIn</a>
            <a href="#" className="transition hover:text-white">GitHub</a>
            <a href="#" className="transition hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Hero;
