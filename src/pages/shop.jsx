import { useState } from "react";
import ProductModal from "../components/PopUpModal/PopUpModal";

export default function Shop({
  newArrivals,
  trending,
  featured,
  categories
}) {

  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      {/* ============================= */}
      {/* NEW ARRIVALS */}
      {/* ============================= */}

      <h2 className="text-2xl font-semibold mb-6 text-gray-700">
        WHAT'S NEW?
      </h2>

      <div className="grid grid-cols-4 gap-6 mb-12">

        {newArrivals.map((item) => (

          <div
            key={item.id}
            className="border bg-white p-3 shadow-sm hover:shadow-md transition group"
          >

            {/* PRODUCT IMAGE */}
            <div className="relative overflow-hidden">

              {item.tag && (
                <span className="absolute top-0 left-0 bg-green-500 text-white text-xs px-2 py-1 z-10">
                  {item.tag}
                </span>
              )}

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {/* ZOOM / VIEW */}
              <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 group-hover:opacity-100 transition">

                <button
                  onClick={() => setSelectedProduct(item)}
                  className="border text-white px-3 py-1 text-sm"
                >
                  ZOOM
                </button>

                <button
                  onClick={() => setSelectedProduct(item)}
                  className="border text-white px-3 py-1 text-sm"
                >
                  VIEW
                </button>

              </div>

            </div>

            {/* PRODUCT INFO */}
            <h3 className="mt-3 text-gray-700">
              {item.name}
            </h3>

            <div className="flex justify-between items-center mt-2">

              <span className="text-orange-500 font-semibold">
                {item.price}
              </span>

              <button className="border px-3 py-1 text-sm hover:bg-lime-500 hover:text-white">
                ADD TO CART
              </button>

            </div>

          </div>

        ))}

      </div>



      {/* ============================= */}
      {/* CATEGORY + TRENDING */}
      {/* ============================= */}

      <div className="grid grid-cols-4 gap-10 mb-16">

        {/* CATEGORY SIDEBAR */}
        <div className="border p-4">

          <h3 className="font-semibold mb-4">
            CATEGORIES
          </h3>

          <ul className="space-y-3 text-gray-600">

            {categories.map((cat, index) => (

              <li
                key={index}
                className="cursor-pointer hover:text-lime-500"
              >
                › {cat}
              </li>

            ))}

          </ul>

        </div>


        {/* TRENDING PRODUCTS */}
        <div className="col-span-3">

          <h2 className="text-2xl font-semibold mb-6 text-gray-700">
            TRENDING
          </h2>

          <div className="grid grid-cols-3 gap-6">

            {trending.map((item) => (

              <div
                key={item.id}
                className="border bg-white p-3 shadow-sm hover:shadow-md transition group"
              >

                {/* IMAGE */}
                <div className="relative overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-52 object-cover group-hover:scale-105 transition"
                  />

                  {/* ZOOM / VIEW */}
                  <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 group-hover:opacity-100 transition">

                    <button
                      onClick={() => setSelectedProduct(item)}
                      className="border text-white px-3 py-1 text-sm"
                    >
                      ZOOM
                    </button>

                    <button
                      onClick={() => setSelectedProduct(item)}
                      className="border text-white px-3 py-1 text-sm"
                    >
                      VIEW
                    </button>

                  </div>

                </div>

                {/* PRODUCT INFO */}
                <h3 className="mt-3 text-gray-700">
                  {item.name}
                </h3>

                <div className="flex justify-between items-center mt-2">

                  <span className="text-orange-500 font-semibold">
                    {item.price}
                  </span>

                  <button className="border px-3 py-1 text-sm hover:bg-lime-500 hover:text-white">
                    ADD TO CART
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>



      {/* ============================= */}
      {/* FEATURED PRODUCTS */}
      {/* ============================= */}

      <h2 className="text-2xl font-semibold mb-6 text-gray-700">
        FEATURED PRODUCTS
      </h2>

      <div className="grid grid-cols-4 gap-6">

        {featured.map((item) => (

          <div
            key={item.id}
            className="border bg-white p-3 shadow-sm hover:shadow-md transition group"
          >

            {/* IMAGE */}
            <div className="relative overflow-hidden">

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover group-hover:scale-105 transition"
              />

              {/* ZOOM / VIEW */}
              <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 group-hover:opacity-100 transition">

                <button
                  onClick={() => setSelectedProduct(item)}
                  className="border text-white px-3 py-1 text-sm"
                >
                  ZOOM
                </button>

                <button
                  onClick={() => setSelectedProduct(item)}
                  className="border text-white px-3 py-1 text-sm"
                >
                  VIEW
                </button>

              </div>

            </div>

            {/* PRODUCT INFO */}
            <h3 className="mt-3 text-gray-700">
              {item.name}
            </h3>

            <div className="flex justify-between items-center mt-2">

              <span className="text-orange-500 font-semibold">
                {item.price}
              </span>

              <button className="border px-3 py-1 text-sm hover:bg-lime-500 hover:text-white">
                ADD TO CART
              </button>

            </div>

          </div>

        ))}

      </div>



      {/* ============================= */}
      {/* PRODUCT MODAL */}
      {/* ============================= */}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          close={() => setSelectedProduct(null)}
        />
      )}

    </section>
  );
}