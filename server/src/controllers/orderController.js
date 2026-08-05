const orderService = require("../services/orderService");

exports.createOrder = async (req, res) => {
  try {
    const order = await orderService.createOrder(req.body.items);

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
};
