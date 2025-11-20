import React from "react";
import gp from '../img/gp.jpg'

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50 py-10 px-5">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
          Contact Us <i className="fa-solid fa-envelope text-orange-500"></i>
        </h1>
        <p className="text-xl text-gray-600">
          Have questions? We are here to help! 🐾
        </p>
        <p className="text-lg text-orange-600 font-semibold mt-2">
          "We love hearing from pet parents!"
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Contact Form (Static) */}
        <div className="bg-white p-8 rounded-3xl shadow-xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Send us a Message
          </h2>

          <div className="mb-6">
            <label className="block text-gray-800 font-bold mb-2 text-lg">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="border-2 border-gray-300 p-3 rounded-xl w-full focus:border-orange-500 focus:outline-none transition-all"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-800 font-bold mb-2 text-lg">
              Email
            </label>
            <input
              type="email"
              placeholder="your.email@example.com"
              className="border-2 border-gray-300 p-3 rounded-xl w-full focus:border-orange-500 focus:outline-none transition-all"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-800 font-bold mb-2 text-lg">
              Message
            </label>
            <textarea
              placeholder="Tell us how we can help you..."
              rows="6"
              className="border-2 border-gray-300 p-3 rounded-xl w-full focus:border-orange-500 focus:outline-none transition-all resize-none"
            ></textarea>
          </div>

          <button className="w-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 px-6 py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-all duration-300 hover:scale-105">
            Send Message <i className="fa-solid fa-paper-plane ml-2"></i>
          </button>
        </div>

        {/* Support Infos */}
        <div>
          <div className="bg-gradient-to-br from-orange-100 to-amber-100 p-8 rounded-3xl shadow-xl mb-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              <i className="fa-solid fa-phone text-orange-500 mr-2"></i>
              Support Info
            </h2>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                  <i className="fa-solid fa-envelope text-2xl text-orange-500"></i>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Email</p>
                  <p className="text-gray-800 font-bold text-lg">
                    support@pawprints.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                  <i className="fa-solid fa-phone text-2xl text-orange-500"></i>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Phone</p>
                  <p className="text-gray-800 font-bold text-lg">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                  <i className="fa-solid fa-clock text-2xl text-orange-500"></i>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Hours</p>
                  <p className="text-gray-800 font-bold text-lg">
                    10 AM – 8 PM
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                  <i className="fa-solid fa-location-dot text-2xl text-orange-500"></i>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Location</p>
                  <p className="text-gray-800 font-bold text-lg">
                    Erode, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Box */}
          <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
            <div className="bg-gradient-to-br from-blue-200 to-purple-300 h-64 rounded-3xl overflow-hidden shadow-lg mb-4">
              <img
                src={gp}
                alt="banner"
                className="h-full w-full object-cover rounded-3xl"
              />
            </div>

            <p className="text-gray-600 italic">
              "We're always happy to help pet lovers!"
            </p>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="max-w-4xl mx-auto mt-12 bg-white p-8 rounded-3xl shadow-xl text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          Connect with us on Social Media
        </h3>

        <div className="flex justify-center gap-6">
          <div className="bg-blue-500 w-14 h-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-all">
            <i className="fa-brands fa-facebook text-3xl text-white"></i>
          </div>

          <div className="bg-gradient-to-r from-pink-500 to-orange-500 w-14 h-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-all">
            <i className="fa-brands fa-instagram text-3xl text-white"></i>
          </div>

          <div className="bg-blue-400 w-14 h-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-all">
            <i className="fa-brands fa-twitter text-3xl text-white"></i>
          </div>

          <div className="bg-red-500 w-14 h-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-all">
            <i className="fa-brands fa-youtube text-3xl text-white"></i>
          </div>
        </div>
      </div>
    </div>
  );
}
