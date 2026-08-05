const Order = require("../models/Order");
const paymentService = require("../services/paymentService");

exports.checkout = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId).populate("products.productId");

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    if (order.status === "Paid") {
      return res.status(400).json({
        message: "Order already paid",
      });
    }

    const session = await paymentService.createCheckoutSession(order);

    order.paymentSessionId = session.id;
    await order.save();

    return res.json({
      paymentUrl: session.url,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
