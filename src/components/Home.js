import React from "react";
import bannerbg from "../img/bannerbg.png";
import dog from "../img/maindog.jpg";
import cat from "../img/maincat.jpg";
import rab from "../img/main rabbit.jpg";
import { useNavigate } from "react-router-dom";

export default function Home () {
    const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50">
<<<<<<< HEAD
      <div className="bg-gradient-to-r from-orange-400 to-amber-400 mx-5 my-5 flex rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex flex-1 items-center p-8 lg:p-12">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
=======
      <div className="bg-gradient-to-r from-orange-400 to-amber-400 mx-3 sm:mx-5 my-4 sm:my-5 flex flex-col md:flex-row rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex flex-1 items-center p-6 sm:p-8 lg:p-12">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
>>>>>>> d85c5bf (Make pet shop responsive)
              Welcome to PawPrints!
            </h1>
            <h3 className="text-lg lg:text-xl text-white/90 max-w-md mt-5">
              Discover the cutest pets and vote for your favorite!
            </h3>
<<<<<<< HEAD
            <div className="flex justify-center gap-4 mt-8">
=======
            <div className="flex flex-wrap justify-start gap-3 sm:gap-4 mt-8">
>>>>>>> d85c5bf (Make pet shop responsive)
              <button
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
                onClick={() => navigate("Shop")}
              >
                View Pet
              </button>
              <button
                className="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
                onClick={() => navigate("Register")}
              >
                Register Your Pet
              </button>
            </div>
          </div>
        </div>

<<<<<<< HEAD
        <div className="flex-1 flex justify-end items-center">
          <img
            src={bannerbg}
            alt="banner"
            className="drop-shadow-2xl max-h-96 object-contain"
=======
        <div className="flex-1 flex justify-center md:justify-end items-center px-4">
          <img
            src={bannerbg}
            alt="banner"
            className="drop-shadow-2xl max-h-64 sm:max-h-80 lg:max-h-96 w-full object-contain"
>>>>>>> d85c5bf (Make pet shop responsive)
          />
        </div>
      </div>

      <div className="flex flex-wrap justify-evenly gap-8 mt-16 px-5">
<<<<<<< HEAD
        <div className="text-center bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 min-w-[250px]">
=======
        <div className="text-center bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 w-full max-w-sm">
>>>>>>> d85c5bf (Make pet shop responsive)
          <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <i
              className="fa-solid fa-paw text-5xl"
              style={{ color: "#f97316" }}
            ></i>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Cute Pets</h1>
          <h3 className="text-gray-600">Explore all pets</h3>
        </div>

<<<<<<< HEAD
        <div className="text-center bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 min-w-[250px]">
=======
        <div className="text-center bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 w-full max-w-sm">
>>>>>>> d85c5bf (Make pet shop responsive)
          <div className="bg-yellow-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <i
              className="fa-solid fa-trophy text-5xl"
              style={{ color: "#ca8a04" }}
            ></i>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Awards</h1>
          <h3 className="text-gray-600">See winners</h3>
        </div>

<<<<<<< HEAD
        <div className="text-center bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 min-w-[250px]">
=======
        <div className="text-center bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 w-full max-w-sm">
>>>>>>> d85c5bf (Make pet shop responsive)
          <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <i
              className="fa-solid fa-feather text-5xl"
              style={{ color: "#d97706" }}
            ></i>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Join Now</h1>
          <h3 className="text-gray-600">Register quickly</h3>
        </div>
      </div>

      <div className="items-center mt-20 px-5">
        <h1 className="text-5xl lg:text-6xl text-center font-bold text-gray-800 mb-12 p-5">
          Feature Pets
        </h1>
        <div className="flex flex-wrap justify-evenly gap-8 p-10 text-center">
          <div className="group">
            <img
              src={dog}
              alt="banner"
<<<<<<< HEAD
              className="drop-shadow-2xl rounded-t-3xl w-80 h-80 object-cover shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
=======
              className="drop-shadow-2xl rounded-t-3xl w-full max-w-xs h-72 sm:h-80 object-cover shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
>>>>>>> d85c5bf (Make pet shop responsive)
            />
            <h1 className="text-3xl font-bold text-gray-800 m-5">Tommy</h1>
          </div>
          <div className="group">
            <img
              src={cat}
              alt="maincat"
<<<<<<< HEAD
              className="drop-shadow-2xl rounded-t-3xl w-80 h-80 object-cover shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
=======
              className="drop-shadow-2xl rounded-t-3xl w-full max-w-xs h-72 sm:h-80 object-cover shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
>>>>>>> d85c5bf (Make pet shop responsive)
            />
            <h1 className="text-3xl font-bold text-gray-800 m-5">Snowy</h1>
          </div>
          <div className="group">
            <img
              src={rab}
<<<<<<< HEAD
              className="drop-shadow-2xl rounded-t-3xl w-80 h-80 object-cover shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
=======
              alt="Coco the rabbit"
              className="drop-shadow-2xl rounded-t-3xl w-full max-w-xs h-72 sm:h-80 object-cover shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
>>>>>>> d85c5bf (Make pet shop responsive)
            />
            <h1 className="text-3xl font-bold text-gray-800 m-5">Coco</h1>
          </div>
        </div>
        <div className="flex justify-center mb-12">
          <button
<<<<<<< HEAD
            className="text-2xl lg:text-3xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold px-10 py-5 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105"
=======
            className="text-xl sm:text-2xl lg:text-3xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold px-6 sm:px-10 py-4 sm:py-5 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105"
>>>>>>> d85c5bf (Make pet shop responsive)
            onClick={() => navigate("Pets")}
          >
            See all post <i className="fa-solid fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>

      <div className="mt-16 px-5">
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-xl">
          <p className="text-xl lg:text-2xl text-gray-700 text-center leading-relaxed">
            PawStars is a fun online pet show where everyone can showcase their
            pets, vote for their favorites, and celebrate the joy animals bring
            into our lives
          </p>
        </div>
      </div>

      <div className="mt-20 px-5 pb-20">
        <h1 className="text-4xl lg:text-5xl text-center font-bold text-gray-800 mb-12">
          How its work
        </h1>
        <div className="flex flex-wrap justify-evenly gap-12 text-center mb-12">
          <div className="min-w-[200px]">
            <div className="bg-gradient-to-br from-green-100 to-green-200 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <i
                className="fa-solid fa-upload text-5xl"
                style={{ color: "#16a34a" }}
              ></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">
              Upload your pet
            </h1>
          </div>
          <div className="min-w-[200px]">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <i
                className="fa-solid fa-check-to-slot text-5xl"
                style={{ color: "#2563eb" }}
              ></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Get votes</h1>
          </div>
          <div className="min-w-[200px]">
            <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <i
                className="fa-solid fa-medal text-5xl"
                style={{ color: "#ca8a04" }}
              ></i>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Win awards</h1>
          </div>
        </div>
      </div>

<<<<<<< HEAD
      <div className="flex justify-center gap-6 pb-20">
=======
      <div className="flex flex-wrap justify-center gap-3 sm:gap-6 px-4 pb-20">
>>>>>>> d85c5bf (Make pet shop responsive)
        <button
          className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-xl font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
          onClick={() => navigate("Shop")}
        >
          View Pets
        </button>

        <button
          className="px-8 py-4 bg-yellow-400 hover:bg-yellow-500 text-gray-800 text-xl font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
          onClick={() => navigate("Register")}
        >
          Register
        </button>
      </div>
    </div>
  );
}
