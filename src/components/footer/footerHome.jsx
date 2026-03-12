import { FaFacebookF, FaTwitter, FaGithub, FaInstagram } from "react-icons/fa";

function FooterHome() {
  return (
    <footer className="bg-black text-gray-300 py-12 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand / Description */}
        <div>
          <h2 className="text-lime-500 text-xl font-semibold mb-4">Guppy Haven</h2>
          <p className="text-sm leading-relaxed mb-4">
            Join our journey and be the first to explore exclusive drops,
            styling tips, and travel inspiration.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a href="https://facebook.com" className="w-8 h-8 border border-gray-500 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition">
              <FaFacebookF size={14} />
            </a>
            <a href="https://twitter.com" className="w-8 h-8 border border-gray-500 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition">
              <FaTwitter size={14} />
            </a>
            <a href="https://instagram.com" className="w-8 h-8 border border-gray-500 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition">
              <FaInstagram size={14} />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-white font-semibold mb-4">Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="hover:text-white">Home</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#store" className="hover:text-white">Our Product</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
            <li><a href="#FAQ" className="hover:text-white">FAQs</a></li>
          </ul>
        </div>

        {/* Explore */}
        <div>
          <h3 className="text-white font-semibold mb-4">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Sustainability</a></li>
            <li><a href="#" className="hover:text-white">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white">Terms & Privacy</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li>0956 624 6974</li>
            <li>guppyhaven@support.com</li>
            <li>Pulong Buhangin SMB</li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between text-sm text-gray-400">
        <p>© 2026 Guppy Store - All rights reserved</p>
        <div className="flex gap-4 mt-3 md:mt-0">
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Cookies</a>
        </div>
      </div>
    </footer>
  );
}

export default FooterHome;