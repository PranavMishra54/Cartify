import { Link } from "react-router-dom";

const FOOTER_LINKS = {
  Shop: [
    { label: "All Products", to: "/shop" },
    { label: "Categories", to: "/categories" },
    { label: "Flash Deals", to: "/deals" },
  ],
  Account: [
    { label: "My Account", to: "/profile" },
    { label: "My Orders", to: "/orders" },
    { label: "Wishlist", to: "/wishlist" },
    { label: "Shopping Cart", to: "/cart" },
  ],
  Company: [
    { label: "About Us", to: "/about" },
    { label: "Sign In", to: "/login" },
    { label: "Create Account", to: "/signup" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#12110F] px-[5%] py-14 text-white">
      <div className="mb-12 grid gap-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="mb-4 inline-block font-serif text-3xl font-black tracking-tight">
            Cart<span className="text-[#C8402A]">ify</span>
          </Link>
          <p className="max-w-[260px] text-sm leading-7 text-white/50">
            Your one-stop shop for everything you love. Quality products, unbeatable prices, delivered fast.
          </p>
        </div>

        {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
              {heading}
            </h4>
            <ul className="flex list-none flex-col gap-3">
              {links.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/60 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-8">
        <p className="text-sm text-white/35">© {new Date().getFullYear()} Cartify. All rights reserved.</p>
      </div>
    </footer>
  );
}
