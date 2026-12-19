import React from "react";
import winner from '../img/winner.jpg'
import wincat from "../img/wincat.jpg";
import winrab from "../img/winrab.jpg";

export default function Pets() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50">
      {/* PET GRID (Option A + C) */}
      <section className="mt-12 px-5">
        <h2 className="text-4xl text-center font-bold text-gray-800 mb-8">
          Featured Pets
        </h2>

<<<<<<< HEAD
        <div className="flex flex-wrap justify-evenly gap-8 p-6 text-center">
          {/* Pet Card 1 */}
          <div className="group bg-white rounded-3xl shadow-xl overflow-hidden w-80">
=======
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 p-2 sm:p-6 text-center">
          {/* Pet Card 1 */}
          <div className="group bg-white rounded-3xl shadow-xl overflow-hidden w-full max-w-sm mx-auto">
>>>>>>> d85c5bf (Make pet shop responsive)
            <img
              src={winner}
              alt="pet-tommy"
              className="w-full h-80 object-cover group-hover:scale-105 transition-all duration-300"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800">Tommy</h3>
              <p className="text-sm text-gray-600 mt-2">
                Golden Retriever • 3 years
              </p>
              <div className="mt-4 flex gap-3 justify-center">
                <button className="px-4 py-2 bg-amber-600 text-white rounded-xl shadow-md">
                  View Profile
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow-md">
                  Vote
                </button>
              </div>
            </div>
          </div>

          {/* Pet Card 2 */}
<<<<<<< HEAD
          <div className="group bg-white rounded-3xl shadow-xl overflow-hidden w-80">
=======
          <div className="group bg-white rounded-3xl shadow-xl overflow-hidden w-full max-w-sm mx-auto">
>>>>>>> d85c5bf (Make pet shop responsive)
            <img
              src={wincat}
              alt="pet-snowy"
              className="w-full h-80 object-cover group-hover:scale-105 transition-all duration-300"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800">Snowy</h3>
              <p className="text-sm text-gray-600 mt-2">
                Siamese Cat • 2 years
              </p>
              <div className="mt-4 flex gap-3 justify-center">
                <button className="px-4 py-2 bg-amber-600 text-white rounded-xl shadow-md">
                  View Profile
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow-md">
                  Vote
                </button>
              </div>
            </div>
          </div>

          {/* Pet Card 3 */}
<<<<<<< HEAD
          <div className="group bg-white rounded-3xl shadow-xl overflow-hidden w-80">
=======
          <div className="group bg-white rounded-3xl shadow-xl overflow-hidden w-full max-w-sm mx-auto">
>>>>>>> d85c5bf (Make pet shop responsive)
            <img
              src={winrab}
              alt="pet-coco"
              className="w-full h-80 object-cover group-hover:scale-105 transition-all duration-300"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800">Coco</h3>
              <p className="text-sm text-gray-600 mt-2">
                Mini Lop Rabbit • 1 year
              </p>
              <div className="mt-4 flex gap-3 justify-center">
                <button className="px-4 py-2 bg-amber-600 text-white rounded-xl shadow-md">
                  View Profile
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow-md">
                  Vote
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL PROFILE (Option B) */}
      <section className="max-w-4xl mx-auto mt-16 px-5">
<<<<<<< HEAD
        <div className="bg-white p-10 rounded-3xl shadow-xl">
=======
        <div className="bg-white p-5 sm:p-8 lg:p-10 rounded-3xl shadow-xl">
>>>>>>> d85c5bf (Make pet shop responsive)
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="w-full lg:w-1/2">
              <img
                src={winner}
                alt="winner"
<<<<<<< HEAD
                className="w-full h-96 object-cover rounded-3xl shadow-2xl"
=======
                className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-3xl shadow-2xl"
>>>>>>> d85c5bf (Make pet shop responsive)
              />
            </div>

            <div className="w-full lg:w-1/2">
              <h2 className="text-4xl font-bold text-gray-800">Tommy</h2>
              <p className="text-gray-600 mt-2">
                Golden Retriever • 3 years • Male
              </p>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-800">About Tommy</h3>
                <p className="text-gray-700 mt-2 leading-relaxed">
                  Tommy loves long walks, belly rubs and chasing butterflies. He
                  is very friendly with kids and other pets, and his favorite
                  treat is peanut butter biscuits.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-amber-100 p-4 rounded-xl text-center">
                  <p className="font-bold text-gray-800 text-lg">Votes</p>
                  <p className="text-orange-600 font-bold text-2xl mt-2">
                    3,240
                  </p>
                </div>
                <div className="bg-blue-100 p-4 rounded-xl text-center">
                  <p className="font-bold text-gray-800 text-lg">Category</p>
                  <p className="text-gray-800 font-bold text-2xl mt-2">
                    Cutest Pet
                  </p>
                </div>
              </div>

<<<<<<< HEAD
              <div className="mt-6 flex gap-4">
=======
              <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
>>>>>>> d85c5bf (Make pet shop responsive)
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl font-bold shadow-lg">
                  Vote
                </button>
                <button className="flex-1 px-6 py-3 bg-gray-200 text-gray-800 rounded-xl font-bold shadow-lg">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
