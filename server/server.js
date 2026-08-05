const app = require("./app");
const connectDB = require("./src/config/database");

async function startServer() {
  try {
    await connectDB();

    app.listen(process.env.PORT, () => {
      console.log("Server started");
    });
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

startServer();
