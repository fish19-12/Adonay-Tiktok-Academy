const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  createBusinessInquiry,
  getBusinessInquiries,
  updateBusinessInquiryStatus,
  deleteBusinessInquiry,
} = require("../controllers/businessInquiryController");

const router = express.Router();

router.post("/", createBusinessInquiry);
router.get("/", protect, getBusinessInquiries);
router.patch("/:id/status", protect, updateBusinessInquiryStatus);
router.delete("/:id", protect, deleteBusinessInquiry);

module.exports = router;
