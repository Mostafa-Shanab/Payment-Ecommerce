import { useEffect, useState } from "react";

import { useCart } from "../context/CartContext";

import Cart from "../pages/Cart";

import api from "../services/api";

function App() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    async function loadProducts() {
      const res = await api.get("/products");

      setProducts(res.data);
    }
    loadProducts();
  }, []);

  return (
    <div className="grid grid-cols-2 align-items-center justify-items-center ">
      {products.map((product) => (
        <div className="card bg-base-100 w-96 shadow-sm" key={product._id}>
          <figure>
            <img src={product.image} alt={product.name} />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{product.name}</h2>
            <p>{product.description}</p>
            <p>Price: ${product.price.toFixed(2)}</p>
            <p>Stock: {product.stock}</p>
            <div className="card-actions justify-end">
              <button
                className="btn btn-primary"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}

      <Cart />
    </div>
  );
}

export default App;
