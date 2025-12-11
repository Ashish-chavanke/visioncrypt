import React, { useState } from "react";
import { FaUser, FaEnvelope, FaCommentDots, FaGithub, FaLinkedin, FaPaperPlane } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData({ name: "", email: "", message: "" });
    alert("Message sent (UI only, email not connected yet).");
  };

  return (
    <div className="pt-24 pb-24 bg-gradient-to-b from-[#0b0f1a] to-[#121827] text-white flex flex-col items-center">
      
      {/* Header */}
      <div className="text-center mb-12 px-6 md:px-16">
        <h2 className="text-sm tracking-widest text-indigo-400 font-semibold mb-2">CONTACT VISIONCRYPT</h2>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          Have a question or idea? Send a message and it will be delivered directly.
        </p>
      </div>

      {/* Contact Form */}
      <div className="bg-[#1b1f3a]/80 p-10 md:p-16 rounded-3xl shadow-2xl w-full max-w-3xl border border-white/20 relative">
        
        {/* Banner */}
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-teal-500 px-6 py-2 rounded-full shadow-lg text-white font-bold text-center">
          Send a Message
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 mt-8">
          <div className="flex items-center bg-[#272d55] rounded-xl p-4 border border-white/10 shadow-inner focus-within:ring-2 ring-indigo-500 transition-all">
            <FaUser className="text-gray-400 mr-4 text-xl" />
            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="bg-transparent w-full text-white outline-none placeholder-gray-400" />
          </div>

          <div className="flex items-center bg-[#272d55] rounded-xl p-4 border border-white/10 shadow-inner focus-within:ring-2 ring-indigo-500 transition-all">
            <FaEnvelope className="text-gray-400 mr-4 text-xl" />
            <input type="email" name="email" placeholder="Your Gmail" value={formData.email} onChange={handleChange} required className="bg-transparent w-full text-white outline-none placeholder-gray-400" />
          </div>

          <div className="flex items-start bg-[#272d55] rounded-xl p-4 border border-white/10 shadow-inner focus-within:ring-2 ring-indigo-500 transition-all">
            <FaCommentDots className="text-gray-400 mr-4 mt-2 text-xl" />
            <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required className="bg-transparent w-full text-white outline-none placeholder-gray-400 resize-none h-40" />
          </div>

          <button type="submit" className="flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-indigo-500 text-white font-semibold py-3 rounded-full hover:scale-105 transition-transform duration-300 shadow-lg">
            <FaPaperPlane /> Send Message
          </button>
        </form>

        {/* Social Icons */}
        <div className="flex gap-6 mt-10 justify-center">
          {/* Gmail Icon First */}
          <a
            href="mailto:cyberash17@gmail.com"
            className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center text-black font-bold text-lg hover:bg-white hover:text-red-600 transition-colors"
          >
            G
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Ashish-chavanke"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center text-black text-lg hover:bg-white hover:text-black transition-colors"
          >
            <FaGithub />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/ashish-chavanke-12695a323/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center text-black text-lg hover:bg-white hover:text-blue-700 transition-colors"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
