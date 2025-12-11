import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#05060f] border-b border-white/10">
      <div className="w-full max-w-[1800px] mx-auto flex items-center px-10 py-4">

        {/* Logo */}
        <Link to="/" className="flex items-center mr-32">
          <img src={logo} alt="logo" className="w-16 h-16 object-contain mr-2" />
          <span className="text-2xl font-bold text-white tracking-wide mt-2">
            VISIONCRYPT
          </span>
        </Link>

        {/* Navigation Items */}
        <ul className="hidden sm:flex space-x-12 text-white text-sm font-medium ml-auto">
          {["Home", "Tools", "Premium", "About", "Contact"].map((item, idx) => (
            <li key={idx}>
              <Link
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="relative text-white transition-all hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-teal-400 hover:to-purple-500 hover:drop-shadow-[0_0_8px_rgba(128,0,128,0.5)]"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* Login Button */}
        <button className="px-7 py-2 rounded-full ml-14 bg-gradient-to-r from-teal-500 to-purple-500 text-white font-semibold transition-all hover:shadow-[0_0_6px_rgba(128,0,128,0.4)] hover:scale-105">
          Login
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
