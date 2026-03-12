import { useState } from "react";

export default function ProductModal({ product, close }) {

  const [qty, setQty] = useState(1);
  const [gender, setGender] = useState("male");

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="bg-white max-w-3xl w-full p-6 grid grid-cols-2 gap-6 relative">

        <button
          onClick={close}
          className="absolute top-3 right-3 text-xl"
        >
          ✕
        </button>

        <img
          src={product.image}
          className="w-full object-cover"
        />

        <div>

          <h2 className="text-2xl font-semibold">
            {product.name}
          </h2>

          <p className="text-orange-500 text-xl mt-2">
            {product.price}
          </p>

          <p className="mt-4 text-gray-600">
            {product.description}
          </p>

          <p className="mt-2">
            Stock: {product.stock}
          </p>

          {/* Gender for fish */}
          {product.type === "fish" && (
            <div className="mt-4">

              <label className="block font-semibold">
                Select Gender
              </label>

              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="border p-2 mt-1 w-full"
              >
                <option>Male</option>
                <option>Female</option>
              </select>

            </div>
          )}

          {/* Quantity */}
          <div className="mt-4">

            <label className="block font-semibold">
              Quantity
            </label>

            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="border p-2 w-24"
            />

          </div>

          <button className="mt-6 bg-lime-500 text-white px-6 py-2">
            ADD TO CART
          </button>

        </div>

      </div>

    </div>
  );
}