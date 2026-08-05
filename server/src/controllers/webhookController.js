const Order = require("../models/Order");
const { stripe } = require("../services/paymentService");

exports.stripeWebhook = async (req, res) => {
  const signature = req.headers["stripe-signature"];
  const event = stripe.webhooks.constructEvent(
    req.body,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET,
  );

  const session = event.data.object;
  const orderId = session.metadata.orderId;

  const order = await Order.findById(orderId).populate("products.productId");
  if (order.status === "Paid") {
    return res.sendStatus(200);
  }
  for (const item of order.products) {
    item.productId.stock -= item.quantity;
    await item.productId.save();
  }
  order.status = "Paid";
  await order.save();

  res.sendStatus(200);
};
