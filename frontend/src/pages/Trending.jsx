import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatINR } from "../lib/utils";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const Trending = ({
  onAddToCart,
  isProductInCart,
  getProductQuantity,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onToggleWishlist,
  isProductInWishlist,
}) => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getTrendingProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/products`);

        if (!response.ok) {
          throw new Error("Failed to fetch trending products");
        }

        const data = await response.json();
        setProducts(
          data.slice(0, 3).map((product) => ({
            ...product,
            id: product._id || product.id,
          }))
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getTrendingProducts();
  }, []);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading trending products...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-500">{error}</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <TrendingCard
          key={product.id}
          product={product}
          onAdd={onAddToCart}
          isAdded={isProductInCart?.(product.id)}
          quantity={getProductQuantity?.(product.id) || 0}
          onIncrease={onIncreaseQuantity}
          onDecrease={onDecreaseQuantity}
          onToggleWishlist={onToggleWishlist}
          isWishlisted={isProductInWishlist?.(product.id)}
          onOpen={() => navigate(`/shop/${product.id}`)}
        />
      ))}
    </div>
  );
};

const TrendingCard = ({
  product,
  onAdd,
  isAdded = false,
  quantity = 0,
  onIncrease,
  onDecrease,
  onToggleWishlist,
  isWishlisted = false,
  onOpen,
}) => {
  const handleAction = (event, action) => {
    event.stopPropagation();
    action?.();
  };

  const handleWishlist = (event) => {
    event.stopPropagation();
    onToggleWishlist?.(product);
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen?.();
        }
      }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#E4D6D2] bg-[#EFE5E2] shadow-sm transition-all duration-300 hover:-translate-y-2 hover:bg-[#EADDD9] hover:shadow-xl hover:shadow-orange-100/70 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2"
    >
      <div className="relative h-56 bg-[#E4D6D2]">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <button
          type="button"
          onClick={handleWishlist}
          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border text-lg shadow-sm transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 ${
            isWishlisted
              ? "border-[#C8402A] bg-[#C8402A] text-white"
              : "border-white/80 bg-white/90 text-slate-700 hover:text-[#C8402A]"
          }`}
          aria-label={
            isWishlisted
              ? `Remove ${product.title} from wishlist`
              : `Add ${product.title} to wishlist`
          }
        >
          {isWishlisted ? "♥" : "♡"}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1 text-sm text-slate-500">{product.category?.name}</p>
        <h3 className="line-clamp-2 min-h-14 text-lg font-bold leading-7 text-slate-900">
          {product.title}
        </h3>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <span className="text-xl font-bold text-blue-600">
            {formatINR(product.price)}
          </span>

          {isAdded ? (
            <div className="flex shrink-0 items-center overflow-hidden rounded-lg border border-orange-200 bg-orange-50">
              <button
                onClick={(event) =>
                  handleAction(event, () => onDecrease?.(product.id))
                }
                className="px-3 py-2 text-sm font-bold text-[#8C2D1C] transition hover:bg-orange-100"
                aria-label={`Decrease ${product.title} quantity`}
              >
                -
              </button>
              <span className="min-w-9 px-3 text-center text-sm font-bold text-slate-900">
                {quantity}
              </span>
              <button
                onClick={(event) =>
                  handleAction(event, () => onIncrease?.(product.id))
                }
                className="px-3 py-2 text-sm font-bold text-[#8C2D1C] transition hover:bg-orange-100"
                aria-label={`Increase ${product.title} quantity`}
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={(event) => handleAction(event, () => onAdd?.(product))}
              className="shrink-0 whitespace-nowrap rounded-lg bg-slate-900 px-4 py-2 text-sm text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C8402A] hover:shadow-lg hover:shadow-orange-200 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default Trending;
