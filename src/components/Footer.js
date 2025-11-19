import React from "react";

export default function Footer() {
  return (
    <div className="relative bg-gradient-to-r from-gray-800 to-gray-900 text-white py-10 shadow-2xl">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      <ul className="relative flex flex-col items-center gap-4 font-semibold text-lg">
        <li className="hover:text-orange-400 cursor-pointer transition-colors duration-300">
          About Us
        </li>
        <li className="hover:text-amber-400 cursor-pointer transition-colors duration-300">
          Privacy Policy
        </li>
        <li className="hover:text-orange-400 cursor-pointer transition-colors duration-300">
          Terms & Conditions
        </li>
        <li className="hover:text-amber-400 cursor-pointer transition-colors duration-300">
          Help & Support
        </li>
      </ul>

      <p className="relative text-center text-gray-400 mt-6 text-base">
        Paw Prints — Caring for Pets with Love 🐾
      </p>
    </div>
  );
}
