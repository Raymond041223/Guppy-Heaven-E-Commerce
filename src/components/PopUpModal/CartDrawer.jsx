// src/components/CartDrawer.jsx
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

export default function CartDrawer({ open, close }) {
  const { cartItems, removeFromCart } = useContext(CartContext);
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end">
      <div className="w-96 bg-white p-5 h-full overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">Shopping Cart</h2>

        {cartItems.length === 0 && <p className="text-gray-500">Your cart is empty.</p>}

        {cartItems.map(item => (
          <div key={item.id} className="flex gap-3 mb-4 border-b pb-3">
            <img src={item.image} className="w-16 h-16 object-cover" />
            <div className="flex-1">
              <h3 className="text-sm font-semibold">{item.name}</h3>
              <p className="text-orange-500">₱{item.price}</p>
              <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500 text-xs">
                Remove
              </button>
            </div>
          </div>
        ))}

        <button onClick={close} className="mt-4 w-full bg-lime-500 text-white py-2">
          Close
        </button>
      </div>
    </div>
  );
}