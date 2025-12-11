import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Updated Tools array — added locked flag for selected tools
const tools = [
  {
    title: "Vision Stego Scanner",
    description:
      "Scan images to detect steganography, hidden files, malware traces, and embedded data.",
    link: "/tool/vision-stego",
    icon: "🧠",
    locked: false,
  },
  {
    title: "Hide Data in Image",
    description:
      "Encrypt and embed hidden messages or files inside images using secure stego algorithms.",
    link: "/tool/stego-hide",
    icon: "🖼️",
    locked: false,
  },
  {
    title: "Multi-Layer Stego Decoder",
    description:
      "Extract and decode multi-layer steganography from complex or obfuscated images.",
    link: "/tool/stego-decode",
    icon: "🌀",
    locked: true,
  },
  {
    title: "EXIF Metadata Analyzer",
    description:
      "Analyze EXIF metadata from images and files for deep forensic investigation.",
    link: "/tool/exif",
    icon: "📸",
    locked: false,
  },
  {
    title: "AI Image Detector",
    description:
      "Detect whether an image is AI-generated or real using visual fingerprinting.",
    link: "/tool/ai-detect",
    icon: "🤖",
    locked: true,
  },
  {
    title: "Password Creator",
    description:
      "Generate strong, encrypted, and highly secure passwords from plain text.",
    link: "/tool/password-creator",
    icon: "🔐",
    locked: false,
  },
  {
    title: "OSINT Username Tracker",
    description:
      "Track footprints and linked accounts for any username across platforms.",
    link: "/tool/osint-username",
    icon: "🕵️",
    locked: false,
  },
  {
    title: "Reverse Image OSINT",
    description:
      "Perform global reverse image lookups to identify origins and internet matches.",
    link: "/tool/reverse-image",
    icon: "🔍",
    locked: true,
  },
  {
    title: "Metadata Cleaner",
    description:
      "Remove sensitive metadata from images and files to ensure privacy and anonymity.",
    link: "/tool/metadata-cleaner",
    icon: "🧹",
    locked: true,
  },
  {
    title: "URL Threat Scanner",
    description:
      "Analyze URLs for phishing, malware, redirects, and suspicious behavior.",
    link: "/tool/url-scan",
    icon: "⚠️",
    locked: true,
  },
];

const Tools = () => {
  return (
    <div className="pt-24 px-6 md:px-16 lg:px-32 text-white min-h-screen bg-[#090d1a]">
      <h2 className="text-sm font-semibold tracking-widest text-indigo-400">TOOLKIT</h2>
      <h1 className="mt-2 mb-4 text-3xl font-bold md:text-4xl">Choose a tool</h1>
      <p className="max-w-2xl mb-10 text-gray-400">
        Every tool lives on its own page with focused inputs, caching, export, 
        and report-saving controls. Start wherever your investigation requires.
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool, index) => (
          <motion.div
            key={index}
            className="bg-[#0f1528] border border-white/10 p-6 rounded-xl hover:border-indigo-500/40 transition-all relative"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            {/* 🔒 Locked Badge */}
            {tool.locked && (
              <div className="absolute px-2 py-1 text-xs bg-red-600 rounded-md top-3 right-3">
                🔒 Coming Soon
              </div>
            )}

            <div className="mb-3 text-4xl">{tool.icon}</div>
            <h3 className="mb-2 text-lg font-semibold">{tool.title}</h3>
            <p className="mb-4 text-sm text-gray-400">{tool.description}</p>

            {!tool.locked ? (
              <Link
                to={tool.link}
                className="text-sm font-medium text-indigo-400 hover:text-indigo-300"
              >
                Open tool →
              </Link>
            ) : (
              <span className="text-sm text-gray-600 cursor-not-allowed">
                Not available
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Tools;
