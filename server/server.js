const app = require("./app");
const connectDB = require("./src/config/database");
const seedProducts = require("./src/seeds/products");

async function startServer() {
  try {
    await connectDB();
    await seedProducts();

    app.listen(process.env.PORT, () => {
      console.log("Server started");
    });
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

startServer();
