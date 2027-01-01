import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { User, Package, Heart, ShoppingBag, ShieldCheck } from "lucide-react";
import { setUser } from "../store/auth/authSlice";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [username, setUsername] = useState(user?.username || "");
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await fetch(`${API_URL}/auth/profile`, {
          credentials: "include",
        });
        const data = await res.json();
        if (res.ok && data.user) {
          dispatch(setUser(data.user));
          setUsername(data.user.username || "");
          setPhoneNumber(data.user.phoneNumber || "");
        }
      } catch {
        // ignore
      }
    };
    loadProfile();
  }, [dispatch]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch(`${API_URL}/auth/profile`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, phoneNumber }),
      });
      const data = await res.json();
      if (res.ok && data.user) {
        dispatch(setUser(data.user));
        setMessage({ type: "success", text: "Profile updated successfully." });
      } else {
        setMessage({ type: "error", text: data.message || "Update failed." });
      }
    } catch {
      setMessage({ type: "error", text: "Unable to update profile." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-12 sm:px-10 lg:px-24">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F2E8E5] text-[#C8402A]">
            <User className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My Account</h1>
            <p className="text-sm text-slate-600">{user?.email}</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Link
            to="/orders"
            className="flex items-center gap-3 rounded-2xl border border-[#E4D6D2] bg-white p-5 transition hover:border-[#C8402A]"
          >
            <Package className="h-6 w-6 text-[#C8402A]" />
            <div>
              <p className="font-semibold text-slate-900">My Orders</p>
              <p className="text-xs text-slate-500">Track & view past orders</p>
            </div>
          </Link>
          <Link
            to="/wishlist"
            className="flex items-center gap-3 rounded-2xl border border-[#E4D6D2] bg-white p-5 transition hover:border-[#C8402A]"
          >
            <Heart className="h-6 w-6 text-[#C8402A]" />
            <div>
              <p className="font-semibold text-slate-900">Wishlist</p>
              <p className="text-xs text-slate-500">Saved products</p>
            </div>
          </Link>
          <Link
            to="/cart"
            className="flex items-center gap-3 rounded-2xl border border-[#E4D6D2] bg-white p-5 transition hover:border-[#C8402A]"
          >
            <ShoppingBag className="h-6 w-6 text-[#C8402A]" />
            <div>
              <p className="font-semibold text-slate-900">Shopping Cart</p>
              <p className="text-xs text-slate-500">Review items & checkout</p>
            </div>
          </Link>
        </div>

        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-3xl border border-[#E4D6D2] bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Profile Details</h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              {user?.role || "user"}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full rounded-xl border border-[#E4D6D2] px-4 py-2.5 text-sm outline-none focus:border-[#C8402A]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Phone Number
              </label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                minLength={10}
                maxLength={10}
                required
                className="w-full rounded-xl border border-[#E4D6D2] px-4 py-2.5 text-sm outline-none focus:border-[#C8402A]"
              />
            </div>
          </div>

          {message && (
            <p
              className={`text-sm ${
                message.type === "success" ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {message.text}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-[#12110F] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#C8402A] disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Profile;
