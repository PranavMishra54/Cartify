import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Search } from "lucide-react";
import Card from "../components/Card.jsx";
import { fetchProducts } from "../store/shop/productsSlice";
import {
  addToCart,
  updateCartQuantity,
  deleteCartItem,
} from "../store/shop/cartSlice";

const Shop = ({ onToggleWishlist, isProductInWishlist }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { productList, loading, error } = useSelector(
    (state) => state.products || {}
  );
  const { cartItems } = useSelector((state) => state.cart || {});
  const { user, isAuthenticated } = useSelector((state) => state.auth || {});
  const userId = user?.id || user?._id;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const DEFAULT_CATEGORIES = [
    "Fashion",
    "Electronics",
    "Home & Living",
    "Sports & Fitness",
    "Beauty & Care",
    "Accessories",
    "Furniture",
    "Books & Media",
  ];

  const categories = useMemo(() => {
    const names = productList
      .map((p) => p.category?.name)
      .filter(Boolean);
    return ["all", ...Array.from(new Set([...DEFAULT_CATEGORIES, ...names]))];
  }, [productList]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = productList.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.category?.name === selectedCategory;
      const matchesQuery =
        !query ||
        product.title?.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query) ||
        product.category?.name?.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => (a.price || 0) - (b.price || 0));
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => (b.price || 0) - (a.price || 0));
    }
    if (sortBy === "rating") {
      return [...list].sort(
        (a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0)
      );
    }
    return list;
  }, [productList, searchQuery, selectedCategory, sortBy]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const items = Array.isArray(cartItems?.items)
    ? cartItems.items
    : Array.isArray(cartItems)
      ? cartItems
      : [];

  const handleAddToCart = (product) => {
    if (!isAuthenticated || !userId) {
      navigate("/login");
      return;
    }
    const productId = product._id || product.id;
    if (!productId) return;
    dispatch(
      addToCart({
        userId,
        productId,
        quantity: 1,
      })
    );
  };

  const handleIncreaseQuantity = (productId) => {
    if (!userId || !productId) return;
    const currentItem = items.find((item) => {
      const pid = item.productId?._id || item.productId || item.product?._id || item.product?.id;
      return String(pid) === String(productId);
    });
    const quantity = currentItem?.quantity || 1;
    dispatch(
      updateCartQuantity({
        userId,
        productId,
        quantity: quantity + 1,
      })
    );
  };

  const handleDecreaseQuantity = (productId) => {
    if (!userId || !productId) return;
    const currentItem = items.find((item) => {
      const pid = item.productId?._id || item.productId || item.product?._id || item.product?.id;
      return String(pid) === String(productId);
    });
    const quantity = currentItem?.quantity || 1;
    if (quantity <= 1) {
      dispatch(deleteCartItem({ userId, productId }));
    } else {
      dispatch(
        updateCartQuantity({
          userId,
          productId,
          quantity: quantity - 1,
        })
      );
    }
  };

  return (
    <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-16 sm:px-10 lg:px-24">
      <div className="mb-10 flex flex-col gap-2">
        <h1 className="font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
          Latest Products
        </h1>
        <p className="text-sm text-slate-500">
          Discover our full selection of quality lifestyle products.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#E4D6D2] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-[#E4D6D2] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#C8402A]"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-xl border border-[#E4D6D2] bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-[#C8402A]"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "All Categories" : cat}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-[#E4D6D2] bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-[#C8402A]"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[#C8402A]" />
            <p className="text-sm font-medium text-slate-500">Loading products...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-red-600">
          <p className="font-semibold">{error}</p>
        </div>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-slate-600">No products match your search or filter.</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => {
          const productId = product._id || product.id;

          const cartItem = items.find((item) => {
            const pid = item.productId?._id || item.productId || item.product?._id || item.product?.id;
            return String(pid) === String(productId);
          });

          const isAdded = Boolean(cartItem);
          const quantity = cartItem?.quantity || 0;

          return (
            <Card
              key={productId}
              product={product}
              onAdd={handleAddToCart}
              isAdded={isAdded}
              quantity={quantity}
              onIncrease={handleIncreaseQuantity}
              onDecrease={handleDecreaseQuantity}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={isProductInWishlist?.(productId)}
            />
          );
        })}
      </div>
    </section>
  );
};

export default Shop;