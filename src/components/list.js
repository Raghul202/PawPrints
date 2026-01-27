import React from "react";
import { useNavigate } from "react-router-dom";

export default function List() {
  const navi = useNavigate();

  const pets = [
    { id: 1, name: "Persian Cat", price: 4500, category: "Cat" },
    { id: 2, name: "Golden Retriever", price: 8000, category: "Dog" },
    { id: 3, name: "Labrador Dog", price: 7500, category: "Dog" },
    { id: 4, name: "Syrian Hamster", price: 1200, category: "Hamster" },
    { id: 5, name: "African Grey Parrot", price: 6000, category: "Parrot" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-orange-300 via-amber-300 to-yellow-300 p-6">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8 drop-shadow-lg">
        🐾 Pet Store List
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((p, i) => (
          <div
            key={p.id}
            className="bg-white rounded-2xl p-6 shadow-xl hover:scale-105 transition-transform duration-300 border border-gray-200  hover:shadow-black "
          >
            <p className="text-lg font-semibold text-gray-700">
              <span className="font-bold text-orange-600">ID:</span> {p.id}
            </p>
            <p className="text-lg font-semibold text-gray-700">
              <span className="font-bold text-orange-600">Name:</span> {p.name}
            </p>
            <p className="text-lg font-semibold text-gray-700">
              <span className="font-bold text-orange-600">Price:</span> ₹ {p.price}.00
            </p>
            <p className="text-lg font-semibold text-gray-700 mb-4">
              <span className="font-bold text-orange-600">Category:</span> {p.category}
            </p>

            <button
              onClick={() => navi(`/list/${p.id}`)}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-xl font-bold shadow-md transition-all"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
