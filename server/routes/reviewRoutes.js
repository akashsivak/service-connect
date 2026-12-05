const express = require("express");

const router = express.Router();

const {createReview,getReviews} = require("../controllers/reviewController");
const authMiddleware = require("../middleware/authMiddleware");


router.post("/:serviceId",authMiddleware,createReview);
router.get("/:serviceId",getReviews);



module.exports = router;

