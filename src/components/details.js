import React from "react";
import { useParams } from "react-router-dom";

export default function Detail() {
  const pets = [
    { id: 1, name: "Persian Cat", price: 4500, category: "Cat" },
    { id: 2, name: "Golden Retriever", price: 8000, category: "Dog" },
    { id: 3, name: "Labrador Dog", price: 7500, category: "Dog" },
    { id: 4, name: "Syrian Hamster", price: 1200, category: "Hamster" },
    { id: 5, name: "African Grey Parrot", price: 6000, category: "Parrot" },
    { id: 6, name: "persion Cat", price: 4500, category: "Cat" },
  ];

  const { name } = useParams();
  const currentProduct = pets.find(pet=> pet.name === name);

  return (
    <div className="text-center">
      <p>{currentProduct.name}</p>
      <p>{currentProduct.id}</p>
      <p>{currentProduct.price}</p>
      <p>{currentProduct.category}</p>
    </div>
  );
}
