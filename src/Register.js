import React from "react";

export default function Register() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50 py-10 px-5">
      {/* Head / Title */}
      <div className="text-center mb-10">
        <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
          Register Your Pet <i className="fa-solid fa-paw text-orange-500"></i>
        </h1>
        <p className="text-xl text-gray-600">
          Join PawPrints Contest and make your pet a star! ⭐
        </p>
      </div>

      {/* Main grid */}
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Form Section (STATIC) */}
        <div className="bg-white p-8 rounded-3xl shadow-xl">
          <div className="mb-6">
            <label className="block text-gray-800 font-bold mb-2 text-lg">
              Pet Name
            </label>
            <input
              type="text"
              placeholder="Enter your pet's name"
              className="border-2 border-gray-300 p-3 rounded-xl w-full focus:border-orange-500 focus:outline-none transition-all"
              defaultValue=""
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-800 font-bold mb-2 text-lg">
              Pet Type
            </label>
            <select
              className="border-2 border-gray-300 p-3 rounded-xl w-full focus:border-orange-500 focus:outline-none transition-all"
              defaultValue=""
            >
              <option value="">Select pet type</option>
              <option value="dog">🐕 Dog</option>
              <option value="cat">🐱 Cat</option>
              <option value="rabbit">🐰 Rabbit</option>
              <option value="bird">🦜 Bird</option>
              <option value="other">🐾 Other</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-gray-800 font-bold mb-2 text-lg">
              Age
            </label>
            <input
              type="text"
              placeholder="e.g., 2 years"
              className="border-2 border-gray-300 p-3 rounded-xl w-full focus:border-orange-500 focus:outline-none transition-all"
              defaultValue=""
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-800 font-bold mb-2 text-lg">
              Description
            </label>
            <textarea
              placeholder="Tell us something cute about your pet 😻"
              rows="4"
              className="border-2 border-gray-300 p-3 rounded-xl w-full focus:border-orange-500 focus:outline-none transition-all resize-none"
              defaultValue=""
            ></textarea>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              className="flex-1 bg-gradient-to-r from-orange-500 to-amber-600 px-6 py-3 rounded-xl text-white font-bold shadow-lg transition-all duration-300"
            >
              Submit <i className="fa-solid fa-check ml-2"></i>
            </button>

            <button
              type="button"
              className="flex-1 bg-gray-300 px-6 py-3 rounded-xl text-gray-800 font-bold shadow-lg transition-all duration-300"
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Tips & Samples (STATIC) */}
        <div>
          <div className="bg-gradient-to-br from-orange-100 to-amber-100 p-8 rounded-3xl shadow-xl mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              <i className="fa-solid fa-lightbulb text-yellow-600 mr-2"></i>
              Tips for Good Submission
            </h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <i className="fa-solid fa-star text-orange-500 mr-3 mt-1"></i>
                <span>Use a clear, high-quality photo</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-star text-orange-500 mr-3 mt-1"></i>
                <span>Make sure your pet is the main focus</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-star text-orange-500 mr-3 mt-1"></i>
                <span>Write a fun and unique description</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-star text-orange-500 mr-3 mt-1"></i>
                <span>Be honest about age and type</span>
              </li>
              <li className="flex items-start">
                <i className="fa-solid fa-star text-orange-500 mr-3 mt-1"></i>
                <span>Show your pet's personality!</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Sample Cute Pets
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-blue-200 to-blue-300 h-24 rounded-2xl flex items-center justify-center shadow-lg">
                <i className="fa-solid fa-dog text-4xl text-white"></i>
              </div>
              <div className="bg-gradient-to-br from-pink-200 to-pink-300 h-24 rounded-2xl flex items-center justify-center shadow-lg">
                <i className="fa-solid fa-cat text-4xl text-white"></i>
              </div>
              <div className="bg-gradient-to-br from-purple-200 to-purple-300 h-24 rounded-2xl flex items-center justify-center shadow-lg">
                <i className="fa-solid fa-rabbit text-4xl text-white"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

    
    </div>
  );
}
