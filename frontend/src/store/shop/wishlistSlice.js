import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "cartify-wishlist";

const loadWishlist = () => {
  if (typeof window === "undefined") return [];

  try {
    const storedItems = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(storedItems) ? storedItems : [];
  } catch {
    return [];
  }
};

const getProductId = (product) => product?._id || product?.id;

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: loadWishlist(),
  },
  reducers: {
    toggleWishlist: (state, action) => {
      const product = action.payload;
      const productId = getProductId(product);
      if (!productId) return;

      const existingIndex = state.items.findIndex(
        (item) => String(getProductId(item)) === String(productId)
      );

      if (existingIndex >= 0) {
        state.items.splice(existingIndex, 1);
      } else {
        state.items.push({ ...product, id: productId, _id: productId });
      }
    },
  },
});

export const { toggleWishlist } = wishlistSlice.actions;
export { STORAGE_KEY };
export default wishlistSlice.reducer;
