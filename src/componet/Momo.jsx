import { useState } from "react";

export default function Momo({ name, price, oldPrice, image, discount }) {
  const [count, setCount] = useState(1);

  return (
    <div className="w-full max-w-sm mx-auto ">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid-cols-1 ">

        <div className="relative">
          <img 
            src={image}
            alt="momo"
            className="w-full h-64 object-cover"
          />

          <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            {discount}
          </span>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-800">{name}</h3>
          <p className="text-gray-600 mt-1">Steamed • Veg • Spicy 🌶️</p>

          <div className="mt-3">
            <span className="text-3xl font-bold text-orange-500">${price}</span>
            <span className="text-lg text-gray-400 line-through ml-2">${oldPrice}</span>
          </div>

          {/* Counter */}
          <div className="flex items-center justify-between mt-6 bg-gray-100 rounded-full px-4 py-3">
            
            <button 
              onClick={() => setCount(Math.max(1, count - 1))}
              className="w-10 h-10 rounded-full bg-white shadow-md hover:shadow-lg transition text-xl"
            >
              -
            </button>

            <span className="text-xl font-semibold">{count}</span>

            <button 
              onClick={() => setCount(count + 1)}
              className="w-10 h-10 rounded-full bg-orange-500 text-white shadow-md hover:bg-orange-600 transition text-xl"
            >
              +
            </button>

          </div>

          <button className="w-full mt-6 bg-orange-500 text-white font-bold py-4 rounded-full hover:bg-orange-600 transition shadow-lg">
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}
