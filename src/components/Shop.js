import React from "react";

export default function Shop() {
  return (
    <section id="petshop" className="p-6">
      <h2 className="text-4xl font-bold text-center text-amber-700 mb-10">
        Adopt Your New Best Friend
      </h2>

      <div className="flex flex-wrap justify-evenly gap-8 text-center">
        {/* Pet Item 1 */}
        <div className="group bg-white rounded-3xl shadow-xl overflow-hidden w-80">
          <img
            src="/mnt/data/A_high-resolution_digital_photograph_captures_a_go.png"
            alt="pet-buddy"
            className="w-full h-80 object-cover group-hover:scale-105 transition-all duration-300"
          />
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800">Buddy</h3>
            <p className="text-sm text-gray-600 mt-2">
              Golden Retriever • 2 months
            </p>
            <p className="text-lg font-semibold text-green-600 mt-2">₹12,500</p>
            <button className="mt-4 px-6 py-2 bg-amber-600 text-white rounded-xl shadow-md hover:bg-amber-700">
              Buy Now
            </button>
          </div>
        </div>

        {/* Pet Item 2 */}
        <div className="group bg-white rounded-3xl shadow-xl overflow-hidden w-80">
          <img
            src="/mnt/data/A_high-resolution_digital_photograph_captures_a_go.png"
            alt="pet-luna"
            className="w-full h-80 object-cover group-hover:scale-105 transition-all duration-300"
          />
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800">Luna</h3>
            <p className="text-sm text-gray-600 mt-2">Persian Cat • 5 months</p>
            <p className="text-lg font-semibold text-green-600 mt-2">₹8,000</p>
            <button className="mt-4 px-6 py-2 bg-amber-600 text-white rounded-xl shadow-md hover:bg-amber-700">
              Buy Now
            </button>
          </div>
        </div>

        {/* Pet Item 3 */}
        <div className="group bg-white rounded-3xl shadow-xl overflow-hidden w-80">
          <img
            src="/mnt/data/A_high-resolution_digital_photograph_captures_a_go.png"
            alt="pet-milo"
            className="w-full h-80 object-cover group-hover:scale-105 transition-all duration-300"
          />
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800">Milo</h3>
            <p className="text-sm text-gray-600 mt-2">
              Holland Lop Rabbit • 4 months
            </p>
            <p className="text-lg font-semibold text-green-600 mt-2">₹3,200</p>
            <button className="mt-4 px-6 py-2 bg-amber-600 text-white rounded-xl shadow-md hover:bg-amber-700">
              Buy Now
            </button>
          </div>
        </div>

        {/* Pet Item 4 */}
        <div className="group bg-white rounded-3xl shadow-xl overflow-hidden w-80">
          <img
            src="/mnt/data/A_high-resolution_digital_photograph_captures_a_go.png"
            alt="pet-oreo"
            className="w-full h-80 object-cover group-hover:scale-105 transition-all duration-300"
          />
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800">Oreo</h3>
            <p className="text-sm text-gray-600 mt-2">
              Siberian Husky • 6 months
            </p>
            <p className="text-lg font-semibold text-green-600 mt-2">₹18,000</p>
            <button className="mt-4 px-6 py-2 bg-amber-600 text-white rounded-xl shadow-md hover:bg-amber-700">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
