import headerImage from "../../assets/images/HomeHeader.png";
import { Link } from "react-router-dom";


function Header() {
  return (
    <header id="home" className="relative w-full h-screen pt-20">

      <img
        src={headerImage}
        alt="Guppy Store"
        className="absolute top-0 left-0 w-full h-full object-cover scale-90"
        />
      <div className="absolute inset-0 bg-black/20 h-199"></div>

      <div className="relative z-10 flex h-full items-center justify-center text-center text-white px-4">

        <div>
          <h1 className="text-5xl font-bold mb-4">
            Welcome to Guppy Haven
          </h1>

          <p className="text-xl mb-8">
            Your one-stop shop for vibrant and healthy guppies!
          </p>
          <Link to="/Shop">
          <a
            href="#"
            className="inline-block bg-blue-500 text-white py-3 px-6 rounded-xl hover:bg-orange-600 transition"
          >
            Shop Now
          </a>
          </Link>
          
        </div>

      </div>
    </header>
  );
}

export default Header;