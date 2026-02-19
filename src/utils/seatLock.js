const redisClient = require("../config/redis");

const lockSeat = async (seatId, userId) => {
  const key = `seat:${seatId}`;

  // SETNX = Set if not exists
  const isLocked = await redisClient.set(key, userId, {
    NX: true,
    EX: 10, // lock expires in 10 seconds
  });

  return isLocked; // returns "OK" if success
};

const unlockSeat = async (seatId) => {
  const key = `seat:${seatId}`;
  await redisClient.del(key);
};

module.exports = { lockSeat, unlockSeat };
