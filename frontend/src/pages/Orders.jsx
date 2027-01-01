import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, CreditCard, MapPin, Package, Truck, XCircle } from "lucide-react";
import { fetchUserOrders } from "../store/shop/orderSlice";
import { formatINR } from "../lib/utils";

const STEPS = ["processing", "shipped", "delivered"];

const Orders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { orders, isLoading } = useSelector((state) => state.orders);

  const userId = user?.id || user?._id;

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserOrders(userId));
    }
  }, [dispatch, userId]);

  if (!isAuthenticated && !userId) {
    return (
      <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Please Sign In</h2>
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

  return (
    <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-12 sm:px-10 lg:px-24">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-slate-900">My Orders</h1>

        {isLoading ? (
          <p className="mt-8 text-sm text-slate-600">Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-[#E4D6D2] bg-white p-10 text-center">
            <Package className="mx-auto h-12 w-12 text-[#C8402A]" />
            <h2 className="mt-4 text-xl font-semibold text-slate-900">No Orders Yet</h2>
            <p className="mt-2 text-sm text-slate-600">
              When you place an order, it will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {orders.map((order) => {
              const currentStep = STEPS.indexOf(order.orderStatus);
              const isCancelled = order.orderStatus === "cancelled";

              return (
                <div
                  key={order._id}
                  className="space-y-5 rounded-3xl border border-[#E4D6D2] bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F2E8E5] pb-4">
                    <div>
                      <p className="text-xs text-slate-500">Order #{order._id}</p>
                      <p className="text-sm font-medium text-slate-700">
                        Placed on {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                          order.paymentStatus === "paid"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {order.paymentMethod} • {order.paymentStatus}
                      </span>
                      <span className="rounded-full bg-[#F2E8E5] px-3 py-1 text-xs font-semibold uppercase text-[#C8402A]">
                        {order.orderStatus}
                      </span>
                      <span className="ml-2 text-base font-bold text-slate-900">
                        {formatINR(order.totalAmount)}
                      </span>
                    </div>
                  </div>

                  {isCancelled ? (
                    <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                      <XCircle className="h-4 w-4" />
                      This order was cancelled.
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#FDFAF4] p-4">
                      {STEPS.map((step, idx) => {
                        const active = idx <= currentStep;
                        const Icon =
                          step === "processing"
                            ? Package
                            : step === "shipped"
                            ? Truck
                            : CheckCircle2;
                        return (
                          <div
                            key={step}
                            className={`flex items-center gap-2 text-xs font-semibold capitalize ${
                              active ? "text-[#C8402A]" : "text-slate-400"
                            }`}
                          >
                            <Icon className="h-4 w-4 shrink-0" />
                            <span>{step}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="space-y-3 divide-y divide-[#F2E8E5]">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between pt-3 text-sm">
                        <div className="flex items-center gap-3">
                          {item.image && (
                            <img
                              src={item.image}
                              alt={item.title}
                              className="h-12 w-12 rounded-xl border border-[#E4D6D2] object-cover"
                            />
                          )}
                          <div>
                            <p className="font-medium text-slate-900">{item.title}</p>
                            <p className="text-xs text-slate-500">
                              Qty: {item.quantity} × {formatINR(item.price)}
                            </p>
                          </div>
                        </div>
                        <span className="font-semibold text-slate-900">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {order.shippingAddress && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F2E8E5] pt-4 text-xs text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#C8402A]" />
                        <span>
                          {order.shippingAddress.fullName}, {order.shippingAddress.address},{" "}
                          {order.shippingAddress.city} - {order.shippingAddress.postalCode} (
                          {order.shippingAddress.phone})
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CreditCard className="h-3.5 w-3.5 text-[#C8402A]" />
                        <span>Payment: {order.paymentMethod}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Orders;
