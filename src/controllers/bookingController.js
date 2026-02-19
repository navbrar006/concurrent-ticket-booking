const { bookSeat } = require("../services/bookingService");
const { v4: uuidv4 } = require("uuid");

const bookSeatController = async (req, res) => {
  try {
    const { seatId } = req.body;

    const userId = uuidv4(); // generate random user id

    const result = await bookSeat(seatId, userId);

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.status(200).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { bookSeatController };
