// src/pages/Checkout.js
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart, checkout, user } = useContext(AppContext);
  const navigate = useNavigate();

  const totalAmount = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const handleConfirm = () => {
    checkout(); // This clears cart and saves to user's order history
    alert("Order Placed Successfully! Your items are on the way.");
    navigate("/");
  };

  if (cart.length === 0) {
    return (
      <div className="text-center mt-20">
        No items to checkout.{" "}
        <button
          onClick={() => navigate("/products")}
          className="text-blue-500 underline"
        >
          Shop now
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-8 mt-10 bg-white rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-3xl font-bold mb-6 text-center">Order Summary</h2>

      <div className="border-t border-b py-4 mb-6">
        <h3 className="font-bold text-gray-700 mb-4">Shipping Address:</h3>
        <p className="text-gray-600">{user.username}</p>
        <p className="text-gray-600">{user.address}</p>
        <p className="text-gray-600">{user.phone}</p>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex justify-between text-gray-600">
          <span>Items in Cart:</span>
          <span>{cart.length}</span>
        </div>
        <div className="flex justify-between text-2xl font-black">
          <span>Grand Total:</span>
          <span className="text-green-600">${totalAmount.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={handleConfirm}
        className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition shadow-lg"
      >
        Confirm & Pay
      </button>
    </div>
  );
};

export default Checkout;
