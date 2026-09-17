const express = require("express");
const router = express.Router();
const {fetchProducts, fetchProductDetails} = require("../controller/product-controller.js");

router.get("/", fetchProducts);

router.get("/:productId", fetchProductDetails);

module.exports = router;