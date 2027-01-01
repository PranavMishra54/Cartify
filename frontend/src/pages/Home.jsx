import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Dumbbell, Home as HomeIcon, Laptop, Shirt } from "lucide-react";
import Trending from "./Trending.jsx";

const categories = [
  {
    icon: Shirt,
    name: "Fashion",
    count: "12,400+ items",
    className: "border-[#C8402A]/15 bg-[#F2E8E5] text-[#12110F]",
  },
  {
    icon: Laptop,
    name: "Electronics",
    count: "8,200+ items",
    className: "border-[#4A6741]/15 bg-[#E8EDE7] text-[#12110F]",
  },
  {
    icon: HomeIcon,
    name: "Home & Living",
    count: "6,800+ items",
    className: "border-[#B8922A]/15 bg-[#FAF3E0] text-[#12110F]",
  },
  {
    icon: Dumbbell,
    name: "Sports",
    count: "4,500+ items",
    className: "border-[#12110F] bg-[#12110F] text-white",
    dark: true,
  },
];

const brands = ["Nike", "Samsung", "Levi's", "Apple", "Uniqlo", "Dyson"];

export default function Home({
  onAddToCart,
  isProductInCart,
  getProductQuantity,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onToggleWishlist,
  isProductInWishlist,
}) {
  const navigate = useNavigate();

  return (
    <main className="overflow-hidden bg-[#FDFAF4] text-[#12110F]">
      <section className="relative min-h-[calc(100vh-68px)] px-6 sm:px-10 lg:px-24">
        <div className="absolute -right-20 -top-28 h-[520px] w-[520px] rounded-full bg-[#F2E8E5] sm:h-[600px] sm:w-[600px]" />

        <div className="relative z-10 flex min-h-[calc(100vh-68px)] max-w-5xl items-center">
          <div>
            <h1 className="font-serif text-5xl font-black leading-none text-[#12110F] sm:text-6xl lg:text-[80px]">
              Shop with{" "}
              <em className="font-serif italic text-[#C8402A]">joy,</em>
              <br />
              live with style.
            </h1>

            <p className="mt-6 max-w-md text-[17px] font-light leading-7 text-[#6B6560]">
              Discover curated collections from thousands of brands. Fast
              delivery, easy returns, and deals you'll actually love.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate("/shop")}
                className="inline-flex items-center gap-3 rounded-full bg-[#C8402A] px-9 py-4 text-[15px] font-semibold text-white hover:bg-[#8C2D1C]"
              >
                Start Shopping
                <ArrowRight className="h-[18px] w-[18px]" />
              </button>

              <button
                type="button"
                onClick={() => navigate("/deals")}
                className="rounded-full border border-black/25 px-8 py-4 text-[15px] font-semibold text-[#12110F] hover:bg-[#F5F0E8]"
              >
                View Deals
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#F5F0E8] px-6 py-9 sm:px-10 lg:px-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B6560]">
            Trusted by
          </span>

          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 md:flex-1">
            {brands.map((brand) => (
              <span
                key={brand}
                className="font-serif text-lg font-bold text-black/25"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-24">
        <SectionHeader eyebrow="Browse" title="Shop by Category" to="/categories" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </section>

      <section className="bg-[#F5F0E8] px-6 py-24 sm:px-10 lg:px-24">
        <SectionHeader eyebrow="Trending Now" title="Editor's Picks" />
        <Trending
          onAddToCart={onAddToCart}
          isProductInCart={isProductInCart}
          getProductQuantity={getProductQuantity}
          onIncreaseQuantity={onIncreaseQuantity}
          onDecreaseQuantity={onDecreaseQuantity}
          onToggleWishlist={onToggleWishlist}
          isProductInWishlist={isProductInWishlist}
        />
      </section>
    </main>
  );
}

function SectionHeader({ eyebrow, title, to = "/shop" }) {
  return (
    <div className="mb-12 flex items-end justify-between gap-6">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#C8402A]">
          {eyebrow}
        </p>
        <h2 className="font-serif text-4xl font-bold leading-tight text-[#12110F] md:text-[46px]">
          {title}
        </h2>
      </div>

      <Link
        to={to}
        className="hidden shrink-0 items-center gap-2 border-b border-black/25 pb-1 text-sm font-medium text-[#6B6560] hover:text-[#C8402A] sm:flex"
      >
        See all
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

function CategoryCard({ category }) {
  const Icon = category.icon;

  return (
    <Link
      to="/shop"
      className={`relative block min-h-44 rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-lg ${category.className}`}
    >
      <Icon className="mb-5 h-10 w-10" />
      <h3 className="mb-1 text-[17px] font-semibold">{category.name}</h3>
      <p className={category.dark ? "text-sm text-white/60" : "text-sm text-[#6B6560]"}>
        {category.count}
      </p>

      <span
        className={`absolute bottom-6 right-6 flex h-8 w-8 items-center justify-center rounded-full ${
          category.dark ? "bg-white/15" : "bg-black/10"
        }`}
      >
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
