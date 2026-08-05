const Stripe = require("stripe");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

exports.stripe = stripe;

exports.createCheckoutSession = async (order) => {
  const line_items = order.products.map((item) => {
    return {
      price_data: {
        currency: "usd",
        product_data: {
          name: item.productId.name,
        },
        unit_amount: item.productId.price * 100,
      },
      quantity: item.quantity,
    };
  });

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items,
    metadata: {
      orderId: order._id.toString(),
    },
    success_url: `${process.env.CLIENT_URL}/success`,
    cancel_url: `${process.env.CLIENT_URL}/cancel`,
  });

  return session;
};
