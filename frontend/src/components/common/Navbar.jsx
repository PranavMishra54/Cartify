import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Heart, LogOut, Package, ShieldCheck, ShoppingBag, User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "@/store/auth/authSlice";

const navLinks = [
  { label: "Categories", to: "/categories" },
  { label: "Shop", to: "/shop" },
  { label: "Deals", to: "/deals" },
  { label: "About", to: "/about" },
];

const iconButtonClass =
  "relative flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-black hover:bg-[#F2E8E5]";

const CountBadge = ({ count }) =>
  count > 0 ? (
    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FDFAF4] bg-[#C8402A] text-[9px] font-semibold text-white">
      {count}
    </span>
  ) : null;

export default function Navbar({ cartCount, wishlistCount = 0 }) {
  const dispatch = useDispatch();
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, loading, user } = useSelector(
    (state) => state.auth || {}
  );
  const { cartItems } = useSelector((state) => state.cart || {});

  const items = Array.isArray(cartItems?.items)
    ? cartItems.items
    : Array.isArray(cartItems)
      ? cartItems
      : [];

  const dynamicCartCount =
    cartCount !== undefined
      ? cartCount
      : items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

  return (
    <nav className="sticky top-0 z-50 flex h-[68px] items-center justify-between bg-[#F5F0E8] px-8 sm:px-14 lg:px-24">
      <Link
        to="/"
        className="ml-2 sm:ml-4 font-serif text-[26px] font-black tracking-tight text-[#12110F] no-underline transition-opacity hover:opacity-80"
      >
        Cart<span className="text-[#C8402A]">ify</span>
      </Link>

      <ul className="hidden items-center gap-8 md:flex">
        {navLinks.map((link) => (
          <li key={link.label}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                isActive
                  ? "text-sm font-semibold text-[#C8402A]"
                  : "text-sm font-medium text-[#6B6560] hover:text-[#C8402A]"
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3 sm:gap-4">

        <Link
          to="/wishlist"
          aria-label={`Wishlist (${wishlistCount} items)`}
          className={iconButtonClass}
        >
          <Heart className="h-[18px] w-[18px]" />
          <CountBadge count={wishlistCount} />
        </Link>

        <Link
          to="/cart"
          aria-label={`Cart (${dynamicCartCount} items)`}
          className={iconButtonClass}
        >
          <ShoppingBag className="h-[18px] w-[18px]" />
          <CountBadge count={dynamicCartCount} />
        </Link>

        {isAuthenticated ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              title={user?.username ? `Signed in as ${user.username}` : "Account"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#12110F] transition hover:border-[#C8402A] hover:text-[#C8402A]"
            >
              <User className="h-4 w-4" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-[#E4D6D2] bg-white py-2 shadow-lg z-50">
                <Link
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-[#F2E8E5] hover:text-[#C8402A]"
                >
                  <User className="h-4 w-4" />
                  My Account
                </Link>
                <Link
                  to="/orders"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-[#F2E8E5] hover:text-[#C8402A]"
                >
                  <Package className="h-4 w-4" />
                  My Orders
                </Link>
                {user?.role === "admin" && (
                  <Link
                    to="/admin"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-[#C8402A] hover:bg-[#F2E8E5]"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Admin Dashboard
                  </Link>
                )}
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setMenuOpen(false);
                    dispatch(logoutUser());
                  }}
                  className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-60"
                >
                  <LogOut className="h-4 w-4" />
                  {loading ? "..." : "Logout"}
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            className="inline-flex min-w-24 h-10 items-center justify-center rounded-full bg-[#12110F] px-7 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C8402A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12110F] focus-visible:ring-offset-2 active:scale-[0.97]"
          >
            Sign in
          </Link>
        )}
      </div>
    </nav>
  );
}
