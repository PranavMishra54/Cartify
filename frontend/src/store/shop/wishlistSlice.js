import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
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

export const fetchWishlist = createAsyncThunk(
  "wishlist/fetchWishlist",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API_URL}/wishlist`, { withCredentials: true });
      return res.data.data || [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch wishlist");
    }
  }
);

export const syncToggleWishlist = createAsyncThunk(
  "wishlist/syncToggleWishlist",
  async (product, { rejectWithValue }) => {
    try {
      const productId = getProductId(product);
      const res = await axios.post(
        `${API_URL}/wishlist/toggle`,
        { productId },
        { withCredentials: true }
      );
      return res.data.data || [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to update wishlist");
    }
  }
);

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
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(syncToggleWishlist.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export const { toggleWishlist } = wishlistSlice.actions;
export { STORAGE_KEY };
export default wishlistSlice.reducer;
