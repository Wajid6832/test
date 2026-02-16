import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { clearCart } from "../features/cartSlice";

function Success() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(clearCart());
  }, []);

  return (
    <div className="container">
      <h1>Payment Successful </h1>
    </div>
  );
}

export default Success;
