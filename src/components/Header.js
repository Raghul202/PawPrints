import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  return (
<<<<<<< HEAD
    <div className="relative bg-gradient-to-r from-orange-400/80 via-amber-500/80 to-orange-500/80 backdrop-blur-lg flex justify-between shadow-2xl ">
    
      <div className="absolute inset-0 bg-black/10"></div>

      <h1 className="relative flex justify-start items-center p-5 text-white font-extrabold text-2xl drop-shadow-xl">
        Paw Prints <i className="fa-solid fa-paw fa-bounce ml-2"></i>
      </h1>

      <ul className="relative flex gap-6 justify-end p-5 font-extrabold">
        {/* Home */}
        <li
          className="px-6 py-3 rounded-xl cursor-pointer 
=======
    <header className="relative bg-gradient-to-r from-orange-400/80 via-amber-500/80 to-orange-500/80 backdrop-blur-lg flex flex-col lg:flex-row lg:justify-between lg:items-center shadow-2xl">
    
      <div className="absolute inset-0 bg-black/10"></div>

      <h1 className="relative flex justify-center lg:justify-start items-center px-4 pt-4 pb-2 lg:p-5 text-white font-extrabold text-2xl drop-shadow-xl">
        Paw Prints <i className="fa-solid fa-paw fa-bounce ml-2"></i>
      </h1>

      <ul className="relative flex flex-wrap gap-2 sm:gap-3 justify-center lg:justify-end px-3 pb-4 pt-2 lg:p-5 font-extrabold">
        {/* Home */}
        <li
          className="px-3 sm:px-5 py-2 sm:py-3 rounded-xl cursor-pointer text-sm sm:text-base 
>>>>>>> d85c5bf (Make pet shop responsive)
    bg-blue-600 hover:bg-blue-700 
    text-white shadow-lg hover:shadow-blue-300/50 
    hover:scale-105 transition-all duration-300"
          onClick={() => navigate("/")}
        >
          Home
        </li>

        {/* Pets */}
        <li
<<<<<<< HEAD
          className="px-6 py-3 rounded-xl cursor-pointer 
=======
          className="px-3 sm:px-5 py-2 sm:py-3 rounded-xl cursor-pointer text-sm sm:text-base 
>>>>>>> d85c5bf (Make pet shop responsive)
    bg-gradient-to-r from-orange-500 to-amber-600 
    hover:from-orange-600 hover:to-amber-700 
    text-white shadow-lg hover:shadow-orange-300/50 
    hover:scale-105 transition-all duration-300"
          onClick={() => navigate("/Pets")}
        >
          Pets
        </li>

      
        <li
<<<<<<< HEAD
          className="px-6 py-3 rounded-xl cursor-pointer 
=======
          className="px-3 sm:px-5 py-2 sm:py-3 rounded-xl cursor-pointer text-sm sm:text-base 
>>>>>>> d85c5bf (Make pet shop responsive)
    bg-gradient-to-r from-pink-500 to-rose-600
    hover:from-pink-600 hover:to-rose-700
    text-white shadow-lg hover:shadow-pink-300/50
    hover:scale-105 transition-all duration-300"
          onClick={() => navigate("/Shop")}
        >
          Shop
        </li>

       
        <li
<<<<<<< HEAD
          className="px-6 py-3 rounded-xl cursor-pointer 
=======
          className="px-3 sm:px-5 py-2 sm:py-3 rounded-xl cursor-pointer text-sm sm:text-base 
>>>>>>> d85c5bf (Make pet shop responsive)
    bg-gradient-to-r from-purple-500 to-violet-600
    hover:from-purple-600 hover:to-violet-700
    text-white shadow-lg hover:shadow-purple-300/50
    hover:scale-105 transition-all duration-300"
          onClick={() => navigate("/Awards")}
        >
          Awards
        </li>

        {/* Register */}
        <li
<<<<<<< HEAD
          className="px-6 py-3 rounded-xl cursor-pointer 
=======
          className="px-3 sm:px-5 py-2 sm:py-3 rounded-xl cursor-pointer text-sm sm:text-base 
>>>>>>> d85c5bf (Make pet shop responsive)
    bg-green-600 hover:bg-green-700 
    text-white shadow-lg hover:shadow-green-300/50 
    hover:scale-105 transition-all duration-300"
          onClick={() => navigate("/Register")}
        >
          Register
        </li>

        <li
<<<<<<< HEAD
          className="px-6 py-3 rounded-xl cursor-pointer 
=======
          className="px-3 sm:px-5 py-2 sm:py-3 rounded-xl cursor-pointer text-sm sm:text-base 
>>>>>>> d85c5bf (Make pet shop responsive)
    bg-gradient-to-r from-red-500 to-orange-500
    hover:from-red-600 hover:to-orange-600
    text-white shadow-lg hover:shadow-red-300/50 
    hover:scale-105 transition-all duration-300"
          onClick={() => navigate("/Contact")}
        >
          Contact
        </li>
      </ul>
<<<<<<< HEAD
    </div>
=======
    </header>
>>>>>>> d85c5bf (Make pet shop responsive)
  );
}
