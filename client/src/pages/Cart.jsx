import { useCart } from "../context/CartContext";
import { createOrder } from "../services/orderService";
import { checkout } from "../services/paymentService";

function Cart() {
  const { cart, setCart } = useCart();

  async function order() {
    const items = cart.map((item) => ({
      productId: item._id,
      quantity: item.quantity,
    }));

    const order = await createOrder(items);

    const payment = await checkout(order._id);

    window.location.href = payment.paymentUrl;

    setCart([]);
  }

  return (
    <div>
      {cart.map((item) => (
        <div key={item._id}>
          <h2>{item.name}</h2>

          <p>
            Quantity:
            {item.quantity}
          </p>
        </div>
      ))}
      <button className="btn btn-secondary" onClick={order}>
        Checkout
      </button>
    </div>
  );
}

export default Cart;
