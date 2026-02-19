const { app, connectRedis } = require("../src/app");

let isConnected = false;

module.exports = async (req, res) => {
  if (!isConnected) {
    await connectRedis();
    isConnected = true;
    console.log("Connected to Redis (Vercel)");
  }

  return app(req, res);
};
