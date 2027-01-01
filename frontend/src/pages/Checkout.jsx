import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { CheckCircle2, CreditCard, MapPin, ShoppingBag, Truck } from "lucide-react";
import { createOrder } from "../store/shop/orderSlice";
import { fetchCartItems } from "../store/shop/cartSlice";
import { formatINR } from "../lib/utils";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cartItems } = useSelector((state) => state.cart);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { isLoading, error } = useSelector((state) => state.orders);

  const userId = user?.id || user?._id;
  const items = Array.isArray(cartItems?.items)
    ? cartItems.items
    : Array.isArray(cartItems)
    ? cartItems
    : [];

  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || "",
    address: "",
    city: "",
    postalCode: "",
    phone: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentError, setPaymentError] = useState(null);

  const totalAmount = items.reduce((sum, item) => {
    const price = Number(item.salePrice || item.price || item.product?.price || 0);
    const quantity = Number(item.quantity) || 0;
    return sum + price * quantity;
  }, 0);

  const handleChange = (e) => {
    setShippingAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userId || items.length === 0) return;
    setPaymentError(null);

    const formattedItems = items.map((item) => ({
      productId: item.productId || item.product?._id || item.product?.id,
      title: item.title || item.product?.title || "Product",
      image: item.image || item.product?.image || "",
      price: Number(item.salePrice || item.price || item.product?.price || 0),
      quantity: Number(item.quantity) || 1,
    }));

    if (paymentMethod === "COD") {
      const result = await dispatch(
        createOrder({
          userId,
          items: formattedItems,
          shippingAddress,
          paymentMethod,
          totalAmount,
        })
      );

      if (createOrder.fulfilled.match(result)) {
        dispatch(fetchCartItems(userId));
        setOrderPlaced(true);
      }
      return;
    }

    try {
      const { data: orderRes } = await axios.post(
        `${API_URL}/orders/create-razorpay-order`,
        { amount: totalAmount },
        { withCredentials: true }
      );

      if (!orderRes.success) {
        setPaymentError("Failed to initialize payment.");
        return;
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderRes.data.amount,
        currency: orderRes.data.currency,
        name: "Cartify",
        description: "Order Payment",
        order_id: orderRes.data.id,
        handler: async (response) => {
          try {
            const verifyRes = await axios.post(
              `${API_URL}/orders/verify-payment`,
              {
                ...response,
                userId,
                items: formattedItems,
                shippingAddress,
                paymentMethod,
                totalAmount,
              },
              { withCredentials: true }
            );
            if (verifyRes.data.success) {
              dispatch(fetchCartItems(userId));
              setOrderPlaced(true);
            }
          } catch (err) {
            setPaymentError(
              err.response?.data?.message || "Payment verification failed."
            );
          }
        },
        prefill: {
          name: shippingAddress.fullName,
          email: user?.email || "",
          contact: shippingAddress.phone,
        },
        theme: { color: "#C8402A" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setPaymentError(
        err.response?.data?.message || "Failed to start Razorpay checkout."
      );
    }
  };

  if (!isAuthenticated && !userId) {
    return (
      <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Please Sign In</h2>
        <p className="mt-2 text-sm text-slate-600">Sign in to complete your checkout.</p>
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="mt-6 rounded-full bg-[#12110F] px-8 py-3 text-sm font-semibold text-white hover:bg-[#C8402A]"
        >
          Sign In
        </button>
      </section>
    );
  }

  if (orderPlaced) {
    return (
      <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-20">
        <div className="mx-auto max-w-lg rounded-3xl border border-[#E4D6D2] bg-white p-10 text-center shadow-sm">
          <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-600" />
          <h2 className="mt-4 text-2xl font-bold text-slate-900">Order Placed!</h2>
          <p className="mt-2 text-sm text-slate-600">
            Thank you for shopping with Cartify. Your order is now being processed.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate("/orders")}
              className="rounded-full bg-[#12110F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C8402A]"
            >
              View Orders
            </button>
            <button
              type="button"
              onClick={() => navigate("/shop")}
              className="rounded-full border border-[#E4D6D2] px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-[#F2E8E5]"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-20 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-[#C8402A]" />
        <h2 className="mt-4 text-2xl font-bold text-slate-900">Your Cart is Empty</h2>
        <button
          type="button"
          onClick={() => navigate("/shop")}
          className="mt-6 rounded-full bg-[#12110F] px-8 py-3 text-sm font-semibold text-white hover:bg-[#C8402A]"
        >
          Browse Products
        </button>
      </section>
    );
  }

  return (
    <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-12 sm:px-10 lg:px-24">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-slate-900">Checkout</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl border border-[#E4D6D2] bg-white p-6 shadow-sm lg:col-span-2"
          >
            <div className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              <MapPin className="h-5 w-5 text-[#C8402A]" />
              <h2>Shipping Address</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={shippingAddress.fullName}
                onChange={handleChange}
                required
                className="rounded-xl border border-[#E4D6D2] px-4 py-3 text-sm outline-none focus:border-[#C8402A]"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={shippingAddress.phone}
                onChange={handleChange}
                required
                className="rounded-xl border border-[#E4D6D2] px-4 py-3 text-sm outline-none focus:border-[#C8402A]"
              />
              <input
                type="text"
                name="address"
                placeholder="Street Address"
                value={shippingAddress.address}
                onChange={handleChange}
                required
                className="rounded-xl border border-[#E4D6D2] px-4 py-3 text-sm outline-none focus:border-[#C8402A] sm:col-span-2"
              />
              <input
                type="text"
                name="city"
                placeholder="City"
                value={shippingAddress.city}
                onChange={handleChange}
                required
                className="rounded-xl border border-[#E4D6D2] px-4 py-3 text-sm outline-none focus:border-[#C8402A]"
              />
              <input
                type="text"
                name="postalCode"
                placeholder="Postal Code"
                value={shippingAddress.postalCode}
                onChange={handleChange}
                required
                className="rounded-xl border border-[#E4D6D2] px-4 py-3 text-sm outline-none focus:border-[#C8402A]"
              />
            </div>

            <div className="pt-2">
              <div className="mb-3 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <CreditCard className="h-5 w-5 text-[#C8402A]" />
                <h2>Payment Method</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { id: "COD", label: "Cash on Delivery", icon: Truck },
                  { id: "UPI", label: "UPI", icon: CreditCard },
                  { id: "CARD", label: "Card", icon: CreditCard },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaymentMethod(id)}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${
                      paymentMethod === id
                        ? "border-[#C8402A] bg-[#F2E8E5] text-[#C8402A]"
                        : "border-[#E4D6D2] text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {(error || paymentError) && (
              <p className="text-sm text-red-600">{paymentError || error}</p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full bg-[#12110F] py-3.5 text-sm font-semibold text-white transition hover:bg-[#C8402A] disabled:opacity-50"
            >
              {isLoading ? "Placing Order..." : `Place Order • ${formatINR(totalAmount)}`}
            </button>
          </form>

          <div className="h-fit rounded-3xl border border-[#E4D6D2] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Order Summary</h2>
            <div className="mt-4 space-y-3 divide-y divide-[#F2E8E5]">
              {items.map((item, idx) => {
                const price = Number(item.salePrice || item.price || item.product?.price || 0);
                return (
                  <div key={item.productId || idx} className="flex justify-between pt-3 text-sm">
                    <span className="text-slate-700">
                      {item.title || item.product?.title || "Item"} × {item.quantity}
                    </span>
                    <span className="font-medium text-slate-900">
                      {formatINR(price * (item.quantity || 1))}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 flex justify-between border-t border-[#E4D6D2] pt-4 text-base font-bold text-slate-900">
              <span>Total</span>
              <span>{formatINR(totalAmount)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
