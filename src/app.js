require("dotenv").config();
const express = require("express");
const bookingRoutes = require("./routes/bookingRoutes");
const { connectRedis } = require("./config/redis");

const app = express();

app.use(express.json());
app.use("/api/book", bookingRoutes);

// Export app (important for Vercel)
module.exports = { app, connectRedis };

// Only run server locally
if (require.main === module) {
  const PORT = process.env.PORT || 5000;

  (async () => {
    await connectRedis();
    app.listen(PORT, () => {
      console.log(`Server running locally on port ${PORT}`);
    });
  })();
}
