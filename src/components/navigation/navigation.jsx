import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 px-8 py-4 flex items-center justify-between transition-all duration-300 
      ${
        scrolled
            ? "bg-white shadow-lg"
            : "bg-white shadow-lg"
      }`}
    >
      {/* Logo */}
      <div className={`text-2xl font-bold ${scrolled ? "text-lime-500" : "text-lime-500"}`}>
        Guppy haven
      </div>

      {/* Center Menu */}
      <ul
            className={`hidden md:flex gap-8 items-center px-6 py-2 rounded-full transition-all duration-300
            ${
                scrolled
                ? "bg-white text-gray-700"
                : "bg-white text-gray-700"
            }`}
        >
        <li>
          <a href="#home" className="hover:text-blue-500">Home</a>
        </li>
              
        <li>
          <a href="#about" className="hover:text-blue-500">About</a>
        </li>     

        <li>
          <a href="#store" className="hover:text-blue-500">Our Products</a>
        </li>


        <li>
          <a href="#contact" className="hover:text-blue-500">Contact</a>
        </li>

        <li>
          <a href="#faq" className="hover:text-blue-500">FAQ</a>
        </li>
      </ul>

      {/* Right Buttons */}
      <div className="flex items-center gap-3">
        <Link to="/Shop">
        <button
          className={`px-4 py-2 rounded-lg font-medium transition ${
            scrolled
              ? "bg-white text-black border"
              : "bg-white text-black border"
          }`}
        >
          Shop
        </button>
        </Link>
        

        <button
          className={`px-4 py-2 rounded-lg font-medium transition ${
            scrolled
              ? "bg-black text-white"
              : "bg-black text-white"
          }`}
        >
          Account
        </button>
      </div>
    </nav>
  );
}

export default Navigation;