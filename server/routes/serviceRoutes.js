const express = require("express");

const {getServices,getServiceById,createService} = require("../controllers/serviceController");

const authMiddleware = require("../middleware/authMiddleware")

const router = express.Router();
router.get("/",getServices);
router.get("/:id",getServiceById);
router.post("/",authMiddleware,createService)


module.exports = router;