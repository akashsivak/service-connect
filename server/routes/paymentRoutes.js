const express = require("express")
const {createOrder,verifyPayment} = require("../controllers/paymentController");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

router.post("/create-order",authMiddleware,createOrder);
router.post("/verify",authMiddleware,verifyPayment);

module.exports = router;
