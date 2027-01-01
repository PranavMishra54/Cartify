const Wishlist = require("../models/Wishlist");

const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.user.id }).populate("products");
    res.status(200).json({
      success: true,
      data: wishlist ? wishlist.products : [],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch wishlist" });
  }
};

const toggleWishlistItem = async (req, res) => {
  try {
    const { productId } = req.body;
    if (!productId) {
      return res.status(400).json({ success: false, message: "Product ID is required" });
    }

    let wishlist = await Wishlist.findOne({ userId: req.user.id });
    if (!wishlist) {
      wishlist = await Wishlist.create({ userId: req.user.id, products: [productId] });
    } else {
      const exists = wishlist.products.some((id) => String(id) === String(productId));
      if (exists) {
        wishlist.products = wishlist.products.filter((id) => String(id) !== String(productId));
      } else {
        wishlist.products.push(productId);
      }
      await wishlist.save();
    }

    await wishlist.populate("products");
    res.status(200).json({
      success: true,
      data: wishlist.products,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update wishlist" });
  }
};

module.exports = { getWishlist, toggleWishlistItem };
