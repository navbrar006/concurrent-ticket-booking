const express = require("express");
const { bookSeatController } = require("../controllers/bookingController");

const router = express.Router();

router.post("/", bookSeatController);

module.exports = router;
