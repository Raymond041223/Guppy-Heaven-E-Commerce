import { useState } from "react";
import { HomeProduct } from "../components/productcard/homeproduct";


export const Home = ({ tips, story, features, contactImages }) => {

  const [activeIndex, setActiveIndex] = useState(0);

  const total = HomeProduct.length;

const getIndex = (i) => (i + total) % total;

const visibleCards = [
  HomeProduct[getIndex(activeIndex - 1)], // left
  HomeProduct[getIndex(activeIndex)],     // center
  HomeProduct[getIndex(activeIndex + 1)]  // right
];
    
    return (

<>
            
  {/* home tips section */}

    <section className="grid md:grid-cols-3 gap-6 mb-16 mt-15 px-10">

      {tips.map((tip, index) => (
        <div key={index} className="relative rounded-xl overflow-hidden shadow-lg">

          <img
            src={tip.image}
            className="w-full h-60 object-cover"
          />

           <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-4 text-white">
              <h3 className="font-bold text-lg">{tip.title}</h3>
              <p className="text-sm">{tip.description}</p>
            </div>

        </div>
      ))}

    </section> 


  {/* home story section */}

    <section className="grid md:grid-cols-2 gap-10 items-center m-15">

      <img src={story.image} className="rounded-xl shadow-lg w-full" />

        <div>

          <h2 className="text-3xl font-bold mb-4">
            {story.title}
          </h2>

          <p className="text-gray-600 mb-4">{story.description1}</p>
          <p className="text-gray-600 mb-4">{story.description2}</p>
          <p className="text-gray-600 mb-6">{story.description3}</p>
                        
        </div>

    </section>
        
      {/* home story section */}
            
    <section id="about" className="m-20 px-20 py-16 bg-linear-to-r from-gray-900 via-black-900 to-gray-800 text-white rounded-xl">

      <div className="grid md:grid-cols-2 gap-10 items-center">

      {/* LEFT SIDE */}
        <div>
          <h2 className="text-4xl font-bold mb-6">
              About Our Guppies
          </h2>

          <p className="text-gray-300 mb-4">
            At Guppy Haven, we believe that keeping guppies should be simple,
            enjoyable, and rewarding for every aquarist.
          </p>

          <p className="text-gray-300 mb-6">
            Our guppies are carefully bred for vibrant colors, strong genetics,
            and healthy growth. Whether you're a beginner or an experienced fish
            keeper, our goal is to help you build a beautiful and thriving aquarium.
          </p>

          <button className="bg-white text-black font-semibold px-6 py-3 rounded-lg hover:bg-lime-300 transition">
            Learn More →
          </button>
        </div>

      {/* RIGHT SIDE */}
            
        <div className="space-y-4">
          <div className="space-y-5">
            {features.map((feature, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md p-4 rounded-xl flex items-center gap-4">
                <img
                  src={feature.image}
                  className="w-40 h-20 object-cover rounded-lg"
                />
                  <div>
                    <h3 className="font-bold text-lg">
                      {feature.title}
                    </h3>

                    <p className="text-sm text-gray-300">
                      {feature.description}
                    </p>
                  </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
            
  {/* store section */}
            

    <section id="store" className="mb-20 px-10">
      <div className="p-6 rounded-lg text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">
          Our Guppy Collection
        </h2>
      </div>

        <div className="flex justify-center items-center gap-8">
          {visibleCards.map((product, index) => {
            const isCenter = index === 1;

              return (
                <div key={index} onClick={() => {
                    if (index === 0) setActiveIndex((prev) => prev - 1);
                    if (index === 2) setActiveIndex((prev) => prev + 1);
                }}
                  
                className={`cursor-pointer transition-all duration-500 rounded-xl overflow-hidden shadow-xl
                  ${isCenter
                    ? "scale-110 blur-0 opacity-100 w-72 z-10"
                    : "scale-90 blur-sm opacity-60 w-60"}
                  `}
                >

                  <div className="bg-white p-5">

                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-lg mb-4"
                      />

                      <h3 className="text-xl font-bold text-gray-800">
                        {product.name}
                      </h3>

                      <p className="text-blue-600 font-semibold mb-2">
                        {product.price}
                      </p>

                      <div className="text-sm text-gray-600 space-y-1 mb-4">
                        <p><strong>Type:</strong> {product.type}</p>
                        <p><strong>Size:</strong> {product.size}</p>
                        <p><strong>Lifespan:</strong> {product.lifespan}</p>
                      </div>

                      <div className="flex gap-2">
                        <button className="flex-1 bg-black text-white py-2 rounded-lg hover:bg-gray-800">
                          View
                        </button>
                        <button className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
                          Buy
                        </button>
                      </div>

                  </div>

                </div>
              );
            })}

        </div>

    </section>
        
  {/* Contact section */}
            
    <section id="contact" className="px-20 py-20 mt-30 m-10 bg-linear-to-r from-gray-900 via-gray-800 to-gray-900 text-white rounded-xl">
      <div className="grid md:grid-cols-2 gap-12 items-center">
            
  {/* LEFT SIDE */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-10 relative flex flex-col">
          <h2 className="text-4xl font-semibold mb-4">
            Let’s Talk About Smarter <br />
            <span className="italic text-blue-300">Comfort with Guppy Haven</span>
          </h2>

          <p className="text-gray-300 mb-8 max-w-md">
            Whether you're starting your first guppy tank or expanding your collection,
            our team is ready to help with advice, support, and premium guppy selections.
          </p>

            {/* Contact Buttons */}
              
             <div className="space-y-3 max-w-md mb-12">
                <button className="w-full flex items-center gap-3 bg-white/10 p-3 rounded-lg hover:bg-white/20 transition">
                  guppyhaven@support.com
                </button>
                        
                <button className="w-full flex items-center gap-3 bg-white/10 p-3 rounded-lg hover:bg-white/20 transition">
                  facebook.com/guppyhaven
                </button>
                        
                <button className="w-full flex items-center gap-3 bg-white/10 p-3 rounded-lg hover:bg-white/20 transition">
                  0956 624 6974
                </button>
                        
                <button className="w-full flex items-center gap-3 bg-white/10 p-3 rounded-lg hover:bg-white/20 transition">
                  Pulong Buhangin SMB
                </button>
              </div>

            {/* Large Guppy Image (or your own main contact image) */}
              
                <img
                  src={contactImages[0]?.image}
                  alt={contactImages[0]?.alt || "Guppy Contact"}
                  className="absolute bottom-0 right-0 h-139 w-full rounded-xl opacity-30 shadow-lg"
                />
        
        </div>

            {/* RIGHT SIDE FORM */}
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-10 max-w-lg mx-auto">

      <form className="space-y-6 text-gray-300">

        <div className="grid grid-cols-2 gap-4">
            <input
              type="text" placeholder="First Name" className="p-3 rounded-lg bg-white/10
              border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text" placeholder="Last Name" className="p-3 rounded-lg bg-white/10
              border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
        </div>

            <input
              type="email" placeholder="Email Address" className="w-full p-3 rounded-lg bg-white/10 border
              border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="tel" placeholder="Phone Number" className="w-full p-3 rounded-lg bg-white/10 border border-white/20
              focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

              <select className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400">
                <option className="text-black">General Inquiry</option>
                <option className="text-black">Order Question</option>
                <option className="text-black">Guppy Care Advice</option>
                <option className="text-black">Partnership</option>
              </select>

                <textarea
                  rows="4"
                  placeholder="Your Message"
                  className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                  <div className="flex items-center gap-2 text-sm">
                    <input type="checkbox" id="agree" className="accent-blue-400" />
                    <label htmlFor="agree">I agree to be contacted regarding this inquiry.</label>
                  </div>

                  <button
                    type="submit"
                    className="bg-gray-200 text-black px-6 py-3 rounded-full hover:bg-blue-500 transition"
                  > Send Message
                  </button>
            </form>
          </div>
        </div>
    </section>

        {/* FAQ section */}

    <section id="faq" className="px-20 py-20 bg-gray-300 mt-10 m-10 rounded-xl">

      <div className="grid md:grid-cols-2 gap-16 max-w-7xl mx-auto">

        {/* LEFT SIDE */}
        <div>

          <h2 className="text-4xl font-bold mb-10">
            Frequently Asked Questions
          </h2>

            <div className="space-y-4">

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg">Live chat support</h3>
                <p className="text-gray-500 text-sm">
                  Need help with guppy care or orders? Our support team is ready to assist.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg">Visit help center</h3>
                <p className="text-gray-500 text-sm">
                  Explore guides about aquarium setup, feeding, and guppy breeding.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-lg">Talk to a guppy expert</h3>
                <p className="text-gray-500 text-sm">
                  Get advice from experienced guppy breeders.
                </p>
              </div>

            </div>

        </div>

        {/* RIGHT SIDE ACCORDION */}
          <div className="space-y-10 mt-8">

            <details className="border-b pb-4 group">
              <summary className="cursor-pointer font-semibold text-lg flex justify-between">
                How do I order guppies?
                <span className="group-open:rotate-180 transition">⌄</span>
              </summary>
              <p className="text-gray-600 mt-3 text-sm">
                Browse our guppy collection, select the guppies you like,
                add them to your cart, and proceed to checkout.
              </p>
            </details>

            <details className="border-b pb-4 group">
              <summary className="cursor-pointer font-semibold text-lg flex justify-between">
                Do you ship live guppies?
                <span className="group-open:rotate-180 transition">⌄</span>
              </summary>
              <p className="text-gray-600 mt-3 text-sm">
                Yes, our guppies are safely packed in oxygen bags with protective insulation
                to ensure they arrive healthy.
              </p>
            </details>

            <details className="border-b pb-4 group">
              <summary className="cursor-pointer font-semibold text-lg flex justify-between">
                How should I acclimate my guppies?
                <span className="group-open:rotate-180 transition">⌄</span>
              </summary>
              <p className="text-gray-600 mt-3 text-sm">
                Float the bag in your aquarium for 15–20 minutes to match temperature,
                then slowly introduce aquarium water before releasing them.
              </p>
            </details>

            <details className="border-b pb-4 group">
              <summary className="cursor-pointer font-semibold text-lg flex justify-between">
                What do guppies eat?
                <span className="group-open:rotate-180 transition">⌄</span>
              </summary>
              <p className="text-gray-600 mt-3 text-sm">
                Guppies thrive on high-quality flakes, micro pellets, and occasional
                live or frozen foods like brine shrimp.
              </p>
            </details>

            <details className="border-b pb-4 group">
              <summary className="cursor-pointer font-semibold text-lg flex justify-between">
                What is your refund policy?
                <span className="group-open:rotate-180 transition">⌄</span>
              </summary>
              <p className="text-gray-600 mt-3 text-sm">
                If there is an issue with your order, contact us within 24 hours
                with photos and we will assist you with a replacement or refund.
              </p>
            </details>

          </div>

      </div>

    </section>
  
</>
   
  );
};