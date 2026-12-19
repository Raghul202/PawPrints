import React from "react";
import { useNavigate } from "react-router-dom";

export default function List1() {
  const navi = useNavigate();

  const pet = {
    id: 1,
    name: "Persian Cat",
    price: 4500,
    category: "Cat",
  };

  return (
<<<<<<< HEAD
    <div className="bg-white shadow-xl rounded-2xl p-6 m-6 w-80 mx-auto text-center">
=======
    <div className="bg-white shadow-xl rounded-2xl p-6 m-4 sm:m-6 w-[calc(100%-2rem)] max-w-sm mx-auto text-center">
>>>>>>> d85c5bf (Make pet shop responsive)
      <h1 className="text-2xl font-bold text-orange-600 mb-">{pet.name}</h1>

      <div className="space-y-1 text-gray-700 text-lg">
        <p>ID: {pet.id}</p>
        <p className="font-semibold">₹ {pet.price}</p>
        <p className="italic">{pet.category}</p>
      </div>

      <button
        onClick={() => navi(`/lists/${pet.name}`)}
        className="mt-5 bg-orange-500 hover:bg-orange-600 transition-all text-white font-semibold py-2 px-6 rounded-full"
      >
        Click Me
      </button>
    </div>
  );
}
