import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import {
  fetchCartItems,
  updateCartQuantity,
  deleteCartItem,
} from "../store/shop/cartSlice";
import { formatINR } from "../lib/utils";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cartItems, isLoading } = useSelector((state) => state.cart);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const userId = user?.id || user?._id;

  // Normalize items array whether backend returns { items: [...] } or an array
  const items = Array.isArray(cartItems?.items)
    ? cartItems.items
    : Array.isArray(cartItems)
    ? cartItems
    : [];

  useEffect(() => {
    if (userId) {
      dispatch(fetchCartItems(userId));
    }
  }, [dispatch, userId]);

  const totalQuantity = items.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0
  );

  const totalPrice = items.reduce((sum, item) => {
    const price = Number(item.salePrice || item.price || item.product?.price || 0);
    const quantity = Number(item.quantity) || 0;
    return sum + price * quantity;
  }, 0);

  const handleIncreaseQuantity = (item) => {
    const productId = item.productId || item.product?._id || item.product?.id;
    if (!userId || !productId) return;
    dispatch(
      updateCartQuantity({
        userId,
        productId,
        quantity: (item.quantity || 1) + 1,
      })
    );
  };

  const handleDecreaseQuantity = (item) => {
    const productId = item.productId || item.product?._id || item.product?.id;
    if (!userId || !productId) return;

    if (item.quantity <= 1) {
      dispatch(deleteCartItem({ userId, productId }));
    } else {
      dispatch(
        updateCartQuantity({
          userId,
          productId,
          quantity: item.quantity - 1,
        })
      );
    }
  };

  const handleDeleteItem = (item) => {
    const productId = item.productId || item.product?._id || item.product?.id;
    if (!userId || !productId) return;
    dispatch(deleteCartItem({ userId, productId }));
  };

  if (!isAuthenticated && !userId) {
    return (
      <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-20 sm:px-10 lg:px-24">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#E4D6D2] bg-white p-10 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F2E8E5] text-[#C8402A]">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Please Sign In</h2>
          <p className="mt-3 text-sm text-slate-600">
            Sign in to view your saved cart items, manage quantities, and proceed to checkout.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="inline-flex items-center gap-2 rounded-full bg-[#12110F] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#C8402A]"
            >
              Sign In
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/shop"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Browse Shop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-16 sm:px-10 lg:px-24">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            Your Cart
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review your selected items and proceed to checkout.
          </p>
        </div>

        <Link
          to="/shop"
          className="w-fit rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          Continue shopping
        </Link>
      </div>

      {isLoading && items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center">
          <p className="text-base font-medium text-slate-600">Loading your cart...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F2E8E5] text-[#C8402A]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <p className="text-xl font-semibold text-slate-900">Your cart is empty.</p>
          <p className="mt-2 text-sm text-slate-500">
            Explore our curated collections and add your favorite items.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C8402A] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#8C2D1C]"
          >
            Start Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.6fr_0.8fr]">
          <div className="space-y-4">
            {items.map((item) => {
              const productId = item.productId || item.product?._id || item.product?.id;
              const title = item.title || item.product?.title || "Product";
              const image = item.image || item.product?.images?.[0] || item.product?.image || "";
              const price = Number(item.salePrice || item.price || item.product?.price || 0);
              const quantity = Number(item.quantity) || 1;

              return (
                <div
                  key={productId || title}
                  className="rounded-3xl border border-[#E4D6D2] bg-[#EFE5E2] p-5 shadow-sm transition hover:shadow-md sm:p-6"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-white">
                      {image ? (
                        <img
                          src={image}
                          alt={title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                          No Image
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                            {title}
                          </h2>
                          <p className="mt-1 text-sm font-semibold text-[#C8402A]">
                            {formatINR(price)} each
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteItem(item)}
                          title="Remove item"
                          className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-[#F2E8E5] hover:text-[#C8402A]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-black/5 pt-3">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                            Quantity:
                          </span>
                          <div className="flex items-center overflow-hidden rounded-full border border-black/10 bg-white">
                            <button
                              type="button"
                              onClick={() => handleDecreaseQuantity(item)}
                              disabled={isLoading}
                              className="flex h-8 w-8 items-center justify-center text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
                              aria-label={`Decrease ${title} quantity`}
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-8 px-2 text-center text-sm font-semibold text-slate-900">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleIncreaseQuantity(item)}
                              disabled={isLoading}
                              className="flex h-8 w-8 items-center justify-center text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
                              aria-label={`Increase ${title} quantity`}
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <span className="text-base font-bold text-slate-900">
                          {formatINR(price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="h-fit rounded-3xl border border-[#E4D6D2] bg-[#EFE5E2] p-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-slate-900">Order Summary</h2>
            <div className="mt-6 space-y-3 text-sm text-slate-700">
              <div className="flex items-center justify-between">
                <span>Unique items</span>
                <span className="font-semibold text-slate-900">{items.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Total quantity</span>
                <span className="font-semibold text-slate-900">{totalQuantity}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-emerald-700">Free</span>
              </div>
            </div>

            <div className="mt-6 border-t border-black/10 pt-5">
              <div className="flex items-center justify-between text-lg font-bold text-slate-900">
                <span>Total Price</span>
                <span className="text-[#C8402A]">{formatINR(totalPrice)}</span>
              </div>
              <button
                type="button"
                onClick={() => navigate("/checkout")}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#12110F] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C8402A] focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Cart;
