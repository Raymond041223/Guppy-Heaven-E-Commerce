// src/components/AuthModal.jsx
export default function AuthModal({ open, close }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 w-96 rounded">
        <h2 className="text-lg font-semibold mb-4">Login to Guppy Haven</h2>
        <input type="email" placeholder="Email" className="border w-full p-2 mb-3" />
        <input type="password" placeholder="Password" className="border w-full p-2 mb-3" />
        <button className="w-full bg-lime-500 text-white py-2 mb-2">Login</button>
        <button className="w-full border py-2">Sign Up</button>
        <button onClick={close} className="text-sm mt-3 text-gray-500">Close</button>
      </div>
    </div>
  );
}