const Product = require("../models/Product");
const Order = require("../models/Order");

exports.createOrder = async (items) => {
  if (!items || items.length === 0) {
    throw new Error("Cart is empty");
  }

  const products = await Promise.all(
    items.map((item) => Product.findById(item.productId)),
  );

  let total = 0;
  const orderProducts = [];

  for (let i = 0; i < items.length; i++) {
    const product = products[i];
    const item = items[i];

    if (!product) throw new Error("Product not found");

    if (item.quantity <= 0) throw new Error("Invalid quantity");

    if (product.stock < item.quantity)
      throw new Error(`${product.name} out of stock`);

    total += product.price * item.quantity;

    orderProducts.push({
      productId: product._id,
      quantity: item.quantity,
    });
  }

  const order = await Order.create({
    products: orderProducts,
    total,
    status: "Pending",
  });

  return order;
};
