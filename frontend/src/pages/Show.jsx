import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import { formatINR } from "../lib/utils";
import { fetchProductDetails } from "../store/shop/productsSlice";
import {
  addToCart,
  updateCartQuantity,
  deleteCartItem,
} from "../store/shop/cartSlice";

const Show = ({ onToggleWishlist, isProductInWishlist }) => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const {
    productDetails: product,
    loading,
    error,
  } = useSelector((state) => state.products || {});

  const { cartItems, isLoading: isCartLoading } = useSelector(
    (state) => state.cart || {}
  );
  const { user, isAuthenticated } = useSelector((state) => state.auth || {});
  const userId = user?.id || user?._id;
  const productId = product?._id || product?.id || id;

  useEffect(() => {
    if (id && id !== "undefined") {
      dispatch(fetchProductDetails(id));
    }
  }, [id, dispatch]);

  useEffect(() => {
    setSelectedImageIndex(0);
  }, [product]);

  // Extract cart items array
  const items = Array.isArray(cartItems?.items)
    ? cartItems.items
    : Array.isArray(cartItems)
    ? cartItems
    : [];

  const currentCartItem = items.find((item) => {
    const itemPid = item.productId?._id || item.productId || item.product?._id || item.product?.id;
    return String(itemPid) === String(id);
  });

  const isAdded = Boolean(currentCartItem);
  const quantity = currentCartItem?.quantity || 0;

  const handleAddToCart = () => {
    if (!isAuthenticated || !userId) {
      navigate("/login");
      return;
    }
    dispatch(
      addToCart({
        userId,
        productId: id,
        quantity: 1,
      })
    );
  };

  const handleIncrease = () => {
    if (!userId || !id) return;
    dispatch(
      updateCartQuantity({
        userId,
        productId: id,
        quantity: quantity + 1,
      })
    );
  };

  const handleDecrease = () => {
    if (!userId || !id) return;
    if (quantity <= 1) {
      dispatch(deleteCartItem({ userId, productId: id }));
    } else {
      dispatch(
        updateCartQuantity({
          userId,
          productId: id,
          quantity: quantity - 1,
        })
      );
    }
  };

  if (loading) {
    return (
      <section className="flex min-h-[calc(100vh-68px)] items-center justify-center bg-[#FDFAF4] px-6 py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[#C8402A]" />
          <p className="text-sm font-medium text-slate-500">Loading product details...</p>
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="flex min-h-[calc(100vh-68px)] items-center justify-center bg-[#FDFAF4] px-6 py-20">
        <div className="max-w-md rounded-3xl border border-[#E4D6D2] bg-white p-10 text-center shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Product Not Found</h2>
          <p className="mt-2 text-sm text-slate-500">
            {error || "The product you are looking for is unavailable or has been removed."}
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#12110F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C8402A]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </Link>
        </div>
      </section>
    );
  }

  const images = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : product.image
    ? [product.image]
    : [];

  const mainImage = images[selectedImageIndex] || images[0] || "";
  const categoryName = product.category?.name || "Collection";
  const ratingValue = product.rating?.rate ?? 4.8;
  const ratingCount = product.rating?.count ?? 120;
  const stockCount = product.stock ?? 25;

  return (
    <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-12 sm:px-10 lg:px-24">
      {/* Breadcrumb / Back button */}
      <div className="mb-8 flex items-center justify-between">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#F2E8E5] hover:text-[#C8402A]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>

        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Cartify / {categoryName}
        </span>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        {/* Left Column: Image Gallery */}
        <div className="space-y-4">
          <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-3xl border border-[#E4D6D2] bg-[#EFE5E2] shadow-sm">
            {mainImage ? (
              <img
                src={mainImage}
                alt={product.title}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            ) : (
              <div className="flex flex-col items-center text-slate-400">
                <ShoppingBag className="h-16 w-16 mb-2 opacity-40" />
                <p className="text-sm">No image available</p>
              </div>
            )}

            {/* Stock Badge */}
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur">
              {stockCount > 0 ? `${stockCount} in stock` : "Out of stock"}
            </span>
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition ${
                    selectedImageIndex === idx
                      ? "border-[#C8402A] ring-2 ring-[#C8402A]/20"
                      : "border-black/10 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.title} view ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Details & Actions */}
        <div className="space-y-6 lg:pl-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#C8402A]">
              {categoryName}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              {product.title}
            </h1>

            <button
              type="button"
              onClick={() => onToggleWishlist?.(product)}
              className={`mt-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                isProductInWishlist?.(productId)
                  ? "border-[#C8402A] bg-[#C8402A] text-white"
                  : "border-black/10 bg-white text-slate-700 hover:border-[#C8402A] hover:text-[#C8402A]"
              }`}
              aria-label={
                isProductInWishlist?.(productId)
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
            >
              <Heart className="h-4 w-4" fill="currentColor" />
              {isProductInWishlist?.(productId)
                ? "Saved to wishlist"
                : "Add to wishlist"}
            </button>

            {/* Rating */}
            <div className="mt-3 flex items-center gap-2">
              <div className="flex items-center text-amber-500">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="ml-1 text-sm font-bold text-slate-800">
                  {ratingValue}
                </span>
              </div>
              <span className="text-xs text-slate-400">
                ({ratingCount} verified reviews)
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="rounded-3xl border border-[#E4D6D2] bg-[#EFE5E2] p-6">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
                {formatINR(product.price)}
              </span>
              <span className="text-xs font-semibold text-emerald-700">
                Taxes and shipping calculated at checkout
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Description
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              {product.description}
            </p>
          </div>

          {/* Cart Actions */}
          <div className="space-y-3 pt-4">
            {isAdded ? (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex h-14 items-center justify-between rounded-full border border-orange-200 bg-orange-50 px-4 sm:w-48">
                  <button
                    type="button"
                    onClick={handleDecrease}
                    disabled={isCartLoading}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-[#8C2D1C] transition hover:bg-orange-100 disabled:opacity-50"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="text-base font-bold text-slate-900">
                    {quantity} in cart
                  </span>
                  <button
                    type="button"
                    onClick={handleIncrease}
                    disabled={isCartLoading}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-[#8C2D1C] transition hover:bg-orange-100 disabled:opacity-50"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <Link
                  to="/cart"
                  className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-[#12110F] px-8 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C8402A]"
                >
                  <Check className="h-4 w-4 text-emerald-400" />
                  View in Cart
                </Link>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isCartLoading || stockCount <= 0}
                className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-[#12110F] px-8 text-base font-semibold text-white shadow-sm transition-all hover:bg-[#C8402A] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <ShoppingBag className="h-5 w-5" />
                {stockCount > 0 ? "Add to Cart" : "Out of Stock"}
              </button>
            )}
          </div>

          {/* Perks / Guarantees */}
          <div className="grid grid-cols-3 gap-4 border-t border-black/10 pt-6">
            <div className="flex flex-col items-center text-center">
              <Truck className="h-5 w-5 text-[#C8402A] mb-1" />
              <span className="text-xs font-semibold text-slate-800">Fast Shipping</span>
              <span className="text-[11px] text-slate-500">2-4 business days</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <ShieldCheck className="h-5 w-5 text-[#C8402A] mb-1" />
              <span className="text-xs font-semibold text-slate-800">100% Genuine</span>
              <span className="text-[11px] text-slate-500">Direct from brands</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <RotateCcw className="h-5 w-5 text-[#C8402A] mb-1" />
              <span className="text-xs font-semibold text-slate-800">Easy Returns</span>
              <span className="text-[11px] text-slate-500">30 days guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Show;