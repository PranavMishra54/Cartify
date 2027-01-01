const express = require("express");
const { authMiddleware } = require("../controller/auth-controller");
const { getWishlist, toggleWishlistItem } = require("../controller/wishlist-controller");

const router = express.Router();

router.get("/", authMiddleware, getWishlist);
router.post("/toggle", authMiddleware, toggleWishlistItem);

module.exports = router;
