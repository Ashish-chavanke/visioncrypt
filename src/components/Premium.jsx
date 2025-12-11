import React, { useState, useEffect } from "react";

const Premium = () => {
  const [showPopup, setShowPopup] = useState(false);

  const premiumTools = [
    { title: "Vision Stego Scanner", ctf: true },
    { title: "Hide Data in Image", ctf: false },
    { title: "Multi-Layer Stego Decoder", ctf: true },
    { title: "EXIF Metadata Analyzer", ctf: false },
    { title: "AI Image Detector", ctf: false },
    { title: "Password Creator", ctf: false },
    { title: "OSINT Username Tracker", ctf: true },
    { title: "Reverse Image OSINT", ctf: false },
    { title: "Metadata Cleaner", ctf: false },
    { title: "URL Threat Scanner", ctf: true },
  ];

  const pricingPlans = [
    {
      title: "Weekly Plan",
      priceINR: 9,
      priceUSD: 0.11,
      features: [
        "Access to all tools for 7 days",
        "Basic support",
        "Limited report export",
      ],
    },
    {
      title: "Monthly Plan",
      priceINR: 19,
      priceUSD: 0.23,
      features: [
        "Access to all tools for 30 days",
        "Priority support",
        "Unlimited report export",
      ],
    },
    {
      title: "Yearly Plan",
      priceINR: 99,
      priceUSD: 1.2,
      features: [
        "Access to all tools for 365 days",
        "24/7 priority support",
        "Unlimited report export",
        "Exclusive updates",
      ],
    },
  ];

  // Show popup initially
  useEffect(() => {
    setShowPopup(true);
  }, []);

  const handleCardClick = () => {
    // Show popup whenever a tool card is clicked
    setShowPopup(true);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#0b0f1a] to-[#121827] text-white pt-24 pb-24 px-6 md:px-16">
      
      {/* Premium tools in background */}
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 transition-all ${showPopup ? "blur-sm" : ""}`}>
        {premiumTools.map((tool, idx) => (
          <div
            key={idx}
            onClick={handleCardClick} // <-- Popup shows when clicked
            className="cursor-pointer bg-[#1b1f3a]/80 p-6 rounded-2xl border border-white/10 shadow-lg flex flex-col justify-between relative hover:scale-105 transition-transform hover:shadow-[0_0_15px_rgba(128,0,128,0.4)]"
          >
            <h3 className="text-lg font-semibold mb-2">{tool.title}</h3>
            {tool.ctf && (
              <span className="absolute top-2 right-2 text-xs bg-purple-600 text-white px-2 py-1 rounded-full">
                CTF Mode
              </span>
            )}
            <p className="text-gray-400 text-sm">
              Premium tool features unlocked in subscription
            </p>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#1b1f3a] rounded-3xl p-8 md:p-16 w-11/12 max-w-4xl relative shadow-2xl animate-fadeIn">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl font-bold"
            >
              &times;
            </button>
            <h2 className="text-3xl font-bold text-center mb-8">
              Choose Your Plan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingPlans.map((plan, idx) => (
                <div
                  key={idx}
                  className="bg-[#272d55]/80 p-6 rounded-2xl border border-white/10 shadow-lg flex flex-col justify-between hover:scale-105 transition-transform hover:shadow-[0_0_20px_rgba(128,0,128,0.5)]"
                >
                  <h3 className="text-xl font-semibold mb-4">{plan.title}</h3>
                  <p className="text-lg font-bold mb-2">
                    ₹{plan.priceINR} / ${plan.priceUSD.toFixed(2)}
                  </p>
                  <ul className="text-gray-300 text-sm mb-6 space-y-1">
                    {plan.features.map((feat, i) => (
                      <li key={i}>• {feat}</li>
                    ))}
                  </ul>
                  <button className="mt-auto px-4 py-2 rounded-full bg-gradient-to-r from-teal-500 to-purple-500 text-white font-semibold hover:scale-105 transition-transform shadow-md">
                    Subscribe
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Optional: Page title */}
      <h1 className="text-center text-4xl md:text-5xl font-bold mt-12">
        Premium Tools & CTF Modes
      </h1>
    </div>
  );
};

export default Premium;
