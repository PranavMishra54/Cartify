const express = require("express");
const multer = require("multer");
const router = express.Router();
const { authMiddleware, adminMiddleware } = require("../controller/auth-controller");
const {fetchProducts, fetchProductDetails, createProduct, deleteProduct, uploadProductImage} = require("../controller/product-controller.js");

const upload = multer({ storage: multer.memoryStorage() });

router.get("/", fetchProducts);
router.post("/upload-image", authMiddleware, adminMiddleware, upload.single("image"), uploadProductImage);
router.post("/", authMiddleware, adminMiddleware, createProduct);
router.get("/:productId", fetchProductDetails);
router.delete("/:productId", authMiddleware, adminMiddleware, deleteProduct);

module.exports = router;