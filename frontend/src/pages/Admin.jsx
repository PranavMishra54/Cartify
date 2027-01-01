import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Package, Plus, ShoppingBag, Trash2, IndianRupee } from "lucide-react";
import { fetchProducts } from "../store/shop/productsSlice";
import { formatINR } from "../lib/utils";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const Admin = () => {
  const dispatch = useDispatch();
  const { productList } = useSelector((state) => state.products || {});
  const [tab, setTab] = useState("products");
  const [orders, setOrders] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    stock: "10",
    images: "",
    description: "",
  });

  const loadOrders = async () => {
    try {
      const res = await fetch(`${API_URL}/orders/all`, {
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok && data.data) setOrders(data.data);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    dispatch(fetchProducts());
    loadOrders();
  }, [dispatch]);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch(`${API_URL}/products/upload-image`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        setForm((prev) => ({ ...prev, images: data.url }));
      }
    } finally {
      setUploading(false);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({
        title: "",
        price: "",
        category: "",
        stock: "10",
        images: "",
        description: "",
      });
      dispatch(fetchProducts());
    }
  };

  const handleDeleteProduct = async (id) => {
    const res = await fetch(`${API_URL}/products/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) dispatch(fetchProducts());
  };

  const handleStatusChange = async (orderId, orderStatus) => {
    const res = await fetch(`${API_URL}/orders/${orderId}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ orderStatus }),
    });
    if (res.ok) loadOrders();
  };

  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);

  return (
    <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-12 sm:px-10 lg:px-24">
      <div className="mx-auto max-w-6xl space-y-8">
        <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>

        <div className="grid gap-6 sm:grid-cols-3">
          <div className="flex items-center gap-4 rounded-2xl border border-[#E4D6D2] bg-white p-6">
            <ShoppingBag className="h-8 w-8 text-[#C8402A]" />
            <div>
              <p className="text-xs text-slate-500">Total Products</p>
              <p className="text-2xl font-bold text-slate-900">{productList.length}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-[#E4D6D2] bg-white p-6">
            <Package className="h-8 w-8 text-[#C8402A]" />
            <div>
              <p className="text-xs text-slate-500">Total Orders</p>
              <p className="text-2xl font-bold text-slate-900">{orders.length}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-[#E4D6D2] bg-white p-6">
            <IndianRupee className="h-8 w-8 text-[#C8402A]" />
            <div>
              <p className="text-xs text-slate-500">Total Revenue</p>
              <p className="text-2xl font-bold text-slate-900">{formatINR(totalRevenue)}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setTab("products")}
            className={`rounded-full px-6 py-2.5 text-sm font-semibold ${
              tab === "products"
                ? "bg-[#12110F] text-white"
                : "border border-[#E4D6D2] bg-white text-slate-700"
            }`}
          >
            Products
          </button>
          <button
            type="button"
            onClick={() => setTab("orders")}
            className={`rounded-full px-6 py-2.5 text-sm font-semibold ${
              tab === "orders"
                ? "bg-[#12110F] text-white"
                : "border border-[#E4D6D2] bg-white text-slate-700"
            }`}
          >
            Orders
          </button>
        </div>

        {tab === "products" ? (
          <div className="grid gap-8 lg:grid-cols-3">
            <form
              onSubmit={handleAddProduct}
              className="h-fit space-y-4 rounded-3xl border border-[#E4D6D2] bg-white p-6 shadow-sm"
            >
              <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
                <Plus className="h-5 w-5 text-[#C8402A]" />
                Add Product
              </h2>
              <input
                type="text"
                placeholder="Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                className="w-full rounded-xl border border-[#E4D6D2] px-4 py-2.5 text-sm"
              />
              <input
                type="number"
                placeholder="Price (INR)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
                className="w-full rounded-xl border border-[#E4D6D2] px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Category (e.g. Fashion)"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
                className="w-full rounded-xl border border-[#E4D6D2] px-4 py-2.5 text-sm"
              />
              <input
                type="number"
                placeholder="Stock"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full rounded-xl border border-[#E4D6D2] px-4 py-2.5 text-sm"
              />
              <div className="space-y-2">
                <label className="block text-xs font-medium text-slate-600">
                  Product Image (Upload or URL)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full text-xs text-slate-600 file:mr-3 file:rounded-full file:border-0 file:bg-[#F2E8E5] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-[#C8402A]"
                />
                {uploading && (
                  <p className="text-xs text-[#C8402A]">Uploading to Cloudinary...</p>
                )}
                <input
                  type="url"
                  placeholder="Or paste Image URL"
                  value={form.images}
                  onChange={(e) => setForm({ ...form, images: e.target.value })}
                  className="w-full rounded-xl border border-[#E4D6D2] px-4 py-2.5 text-sm"
                />
              </div>
              <textarea
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                rows={3}
                className="w-full rounded-xl border border-[#E4D6D2] px-4 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#12110F] py-3 text-sm font-semibold text-white hover:bg-[#C8402A]"
              >
                Create Product
              </button>
            </form>

            <div className="space-y-3 lg:col-span-2">
              {productList.map((p) => (
                <div
                  key={p._id}
                  className="flex items-center justify-between rounded-2xl border border-[#E4D6D2] bg-white p-4"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{p.title}</p>
                    <p className="text-xs text-slate-500">
                      {p.category?.name} • {formatINR(p.price)} • Stock: {p.stock}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(p._id)}
                    className="rounded-full p-2 text-red-600 hover:bg-red-50"
                    title="Delete Product"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order._id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E4D6D2] bg-white p-5"
              >
                <div>
                  <p className="text-xs text-slate-500">Order #{order._id}</p>
                  <p className="font-semibold text-slate-900">
                    {order.shippingAddress?.fullName} • {formatINR(order.totalAmount)}
                  </p>
                  <p className="text-xs text-slate-600">
                    {order.items?.length || 0} items • {order.paymentMethod} ({order.paymentStatus})
                  </p>
                </div>
                <select
                  value={order.orderStatus}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  className="rounded-xl border border-[#E4D6D2] bg-white px-4 py-2 text-sm font-medium text-slate-800"
                >
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Admin;
