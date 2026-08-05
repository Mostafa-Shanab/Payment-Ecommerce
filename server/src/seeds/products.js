const Product = require("../models/Product");

async function seedProducts() {
  const count = await Product.countDocuments();

  if (count > 0) return;

  await Product.insertMany([
    {
      name: "iPhone 16",

      price: 50000,

      stock: 10,

      image: "iphone.png",

      description: "Apple",
    },

    {
      name: "MacBook Pro",

      price: 95000,

      stock: 6,

      image: "mac.png",

      description: "Apple",
    },

    {
      name: "AirPods",

      price: 8000,

      stock: 20,

      image: "airpods.png",

      description: "Apple",
    },
  ]);

  console.log("Products Seeded");
}

module.exports = seedProducts;
