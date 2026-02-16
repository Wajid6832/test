import { useDispatch } from "react-redux";
import { addItem } from "../features/cartSlice";

const products = [
  { id: 1, name: "Shoes", price: 100 },
  { id: 2, name: "Watch", price: 200 },
];

function Home() {
  const dispatch = useDispatch();

  return (
    <div className="container">
      <h1>Products</h1>

      {products.map(product => (
        <div className="card" key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ${product.price}</p>
          <button
            className="btn-primary"
            onClick={() => dispatch(addItem(product))}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
export default Home;
