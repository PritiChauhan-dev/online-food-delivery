const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth");

const {
    downloadInvoice,
} = require("../controllers/invoiceController");

// Download Invoice
router.get("/:id", authMiddleware, downloadInvoice);

module.exports = router;