import { Search, User, MessageCircle, ShoppingCart } from "lucide-react";


export default function ShopNavigation() {
  return (
    <nav className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

        {/* LEFT SECTION */}
        <div className="flex items-center gap-6">

          {/* Logo */}
          <div className="text-xl font-bold text-lime-500">
            Guppy Haven
          </div>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-5 text-sm font-medium">
            <a href="#" className="hover:text-orange-500">Best-Selling Items</a>
            <a href="#" className="hover:text-orange-500">New Arrival</a>
            <a href="#" className="hover:text-orange-500">Categories</a>
          </div>

        </div>

        {/* CENTER SEARCH */}
        <div className="flex-1 px-8">
          <div className="flex items-center border rounded-full overflow-hidden">
            <input
              type="text"
              placeholder="Guppies, aquarium, etc"
              className="w-full px-4 py-2 outline-none"
            />
            <button className="bg-lime-500 text-white px-4 py-2 rounded-2xl m-1">
              <Search size={18} />
            </button>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-5 text-sm">

          <div className="flex items-center gap-1 cursor-pointer">
            <User size={18} />
            <span>Account</span>
          </div>

          <div className="flex items-center gap-1 cursor-pointer">
            <MessageCircle size={18} />
            <span>Support</span>
          </div>

          <div className="cursor-pointer">
            English
          </div>

          <div className="cursor-pointer">
            <ShoppingCart size={20} />
          </div>

        </div>

      </div>
    </nav>
  );
}