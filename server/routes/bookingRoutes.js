const express = require("express");
const { createBooking,getBookings, getBookingsById,setFinalPrice, completeBooking } = require("../controllers/BookingContoller");
const authMiddleware = require("../middleware/authMiddleware")

const router = express.Router();

router.post("/",authMiddleware,createBooking)
router.get("/",authMiddleware,getBookings);
router.get("/:id",authMiddleware,getBookingsById);
router.patch("/:id/final-price",authMiddleware,setFinalPrice);
router.patch("/:id/complete",authMiddleware,completeBooking);

module.exports = router;