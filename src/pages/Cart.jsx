import { useSelector, useDispatch } from "react-redux";
import { removeItem, addItem } from "../features/cartSlice";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_51T1Q084WkcNw9yceovfjZ1btNUgXtnEWIGBkUC8MIFxsRnOO027ZHztFsAt57PHeQ0AqEzyoMPzCnUvmjliM5mra000ELFCfPq");

function Cart() {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce((acc, i) => acc + i.price * i.quantity, 0);

  const handleCheckout = async () => {
  try {
    const res = await fetch("http://localhost:5000/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });

    const data = await res.json();

    if (data.url) {
      window.location.href = data.url;
    }

  } catch (error) {
    console.error("Checkout Error:", error);
  }
};


  return (
    <div className="container">
      <h1>Your Cart</h1>
      {items.map(item => (
        <div key={item.id} className="card">
          <h4>{item.name}</h4>
          <p>Price: ${item.price}</p>
          <p>Quantity: {item.quantity}</p>
          <p>Subtotal: ${item.price * item.quantity}</p>
          <button className="btn-primary" onClick={() => dispatch(addItem(item))}>+</button>
          <button className="btn-danger" onClick={() => dispatch(removeItem(item.id))}>-</button>
        </div>
      ))}
      {items.length > 0 && (
        <button className="btn-success" onClick={handleCheckout}>Checkout</button>
      )}
      <h3>Total: ${total}</h3>
    </div>
  );
}

export default Cart;
