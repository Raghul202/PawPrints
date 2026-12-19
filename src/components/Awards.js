import React from "react";
import winner from "../img/winner.jpg";
import windog from "../img/windog.jpg";
import wincat from "../img/wincat.jpg";
import winrab from "../img/winrab.jpg";

export default function Awards() {
  return (
    <div className="bg-orange-50 min-h-screen p-5">
      {/* Page Title */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">🏆 Awards</h1>
        <h3 className="text-gray-600 mt-2">See the top winners of the event</h3>
      </div>

      {/* Main Winner */}
      <div className="bg-yellow-200 max-w-xl mx-auto p-6 rounded-3xl shadow-lg text-center mb-12">
        <h2 className="text-3xl font-bold mb-3">Overall Winner</h2>

        <div className="bg-white w-64 h-64 mx-auto rounded-2xl overflow-hidden shadow-lg mb-4">
          <img
            src={winner}
            className="w-full h-full object-cover rounded-2xl"
            alt="winner"
          />
        </div>

        <h3 className="text-2xl font-bold">Bruno (Dog)</h3>
        <p className="mt-2 text-gray-700">
          Total Votes: <span className="font-bold text-orange-600">3240</span>
        </p>
      </div>

      {/* Award Categories */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">
          Award Categories
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
            <div className="bg-yellow-300 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-3xl mb-4">
              🥇
            </div>
            <h3 className="text-2xl font-bold">Cutest Pet</h3>
            <p className="text-gray-700 mt-2">Winner: Bruno (Dog)</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
            <div className="bg-gray-300 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-3xl mb-4">
              🥈
            </div>
            <h3 className="text-2xl font-bold">Most Unique Pet</h3>
            <p className="text-gray-700 mt-2">Winner: Snowy (Cat)</p>
          </div>

          {/* Card 3 */}
          <div className="bg-orange-300 p-6 rounded-3xl shadow-lg text-center">
            <div className="bg-orange-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-3xl mb-4">
              🥉
            </div>
            <h3 className="text-2xl font-bold">Best Dressed Pet</h3>
            <p className="text-gray-700 mt-2">Winner: Momo (Rabbit)</p>
          </div>
        </div>
      </div>

      {/* Runner-up */}
      <div className="max-w-4xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-center mb-6">Runner-ups ⭐</h2>
        <div className="flex justify-center gap-10 flex-wrap">
          <div className="text-center">
            <div className="bg-pink-300 w-28 h-28 rounded-3xl overflow-hidden shadow-lg">
<<<<<<< HEAD
              <img src={wincat} className="w-full h-full object-cover" />
=======
              <img src={wincat} alt="Snowy the cat" className="w-full h-full object-cover" />
>>>>>>> d85c5bf (Make pet shop responsive)
            </div>
            <p className="font-bold mt-3">Snowy (Cat)</p>
          </div>

          <div className="text-center">
            <div className="bg-purple-300 w-28 h-28 rounded-3xl overflow-hidden shadow-lg">
<<<<<<< HEAD
              <img src={winrab} className="w-full h-full object-cover" />
=======
              <img src={winrab} alt="Momo the rabbit" className="w-full h-full object-cover" />
>>>>>>> d85c5bf (Make pet shop responsive)
            </div>
            <p className="font-bold mt-3">Momo (Rabbit)</p>
          </div>

          <div className="text-center">
            <div className="bg-blue-300 w-28 h-28 rounded-3xl overflow-hidden shadow-lg">
<<<<<<< HEAD
              <img src={windog} className="w-full h-full object-cover" />
=======
              <img src={windog} alt="Tommy the dog" className="w-full h-full object-cover" />
>>>>>>> d85c5bf (Make pet shop responsive)
            </div>
            <p className="font-bold mt-3">Tommy (Dog)</p>
          </div>
        </div>
      </div>

      {/* Past winners */}
      <div className="max-w-3xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-center mb-6">Past Winners</h2>

        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <div className="flex gap-4 items-center border-b pb-4 mb-4">
            <div className="bg-orange-400 text-white px-4 py-3 rounded-full font-bold">
              2022
            </div>
            <p className="text-xl font-semibold">🐕 Bruno (Dog)</p>
          </div>

          <div className="flex gap-4 items-center border-b pb-4 mb-4">
            <div className="bg-orange-400 text-white px-4 py-3 rounded-full font-bold">
              2023
            </div>
            <p className="text-xl font-semibold">🐱 Snowy (Cat)</p>
          </div>

          <div className="flex gap-4 items-center">
            <div className="bg-orange-400 text-white px-4 py-3 rounded-full font-bold">
              2024
            </div>
            <p className="text-xl font-semibold">🐰 Momo (Rabbit)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
