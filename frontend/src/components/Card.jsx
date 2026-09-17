import { useNavigate } from 'react-router-dom'
import { formatINR } from '../lib/utils'

const Card = ({
  product,
  onAdd,
  isAdded = false,
  quantity = 0,
  onIncrease,
  onDecrease,
  onToggleWishlist,
  isWishlisted = false,
  hideDescription = false,
}) => {
  const navigate = useNavigate();
  const productId = product._id || product.id;
  const productWithId = { ...product, id: productId, _id: productId };

  const openDetails = () => {
    if (productId) {
      navigate(`/shop/${productId}`);
    }
  };

  const handleAdd = (event) => {
    event.stopPropagation();
    onAdd?.(productWithId);
  };

  const handleIncrease = (event) => {
    event.stopPropagation();
    onIncrease?.(productId);
  };

  const handleDecrease = (event) => {
    event.stopPropagation();
    onDecrease?.(productId);
  };

  const handleWishlist = (event) => {
    event.stopPropagation();
    onToggleWishlist?.(productWithId);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDetails();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={openDetails}
      onKeyDown={handleKeyDown}
      className="flex h-full cursor-pointer flex-col bg-[#EFE5E2] border border-[#E4D6D2] rounded-3xl overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:bg-[#EADDD9] hover:shadow-xl hover:shadow-orange-100/70 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2"
    >
      <div className="relative h-56 bg-[#E4D6D2]">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="w-full h-full object-cover"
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
        <p className="text-sm text-slate-500 mb-1">
          {product.category?.name}
        </p>

        <h3 className="text-lg font-bold text-slate-900 line-clamp-2">
          {product.title}
        </h3>

        {!hideDescription && (
          <p className="text-sm text-slate-600 mt-2 line-clamp-2">
            {product.description}
          </p>
        )}

        <div
          className={`mt-auto flex gap-3 pt-5 ${
            hideDescription
              ? "flex-col items-start"
              : "flex-wrap items-center justify-between"
          }`}
        >
          <span className="text-xl font-bold text-blue-600">
            {formatINR(product.price)}
          </span>

          <div className={`${hideDescription ? "w-full" : "flex shrink-0 items-center gap-2"}`}>
            {isAdded ? (
              <div
                className={`flex items-center overflow-hidden rounded-lg border border-orange-200 bg-orange-50 ${
                  hideDescription ? "w-full justify-between" : ""
                }`}
              >
                <button
                  onClick={handleDecrease}
                  className="px-3 py-2 text-sm font-bold text-[#8C2D1C] transition hover:bg-orange-100"
                  aria-label={`Decrease ${product.title} quantity`}
                >
                  -
                </button>
                <span className="min-w-9 px-3 text-center text-sm font-bold text-slate-900">
                  {quantity}
                </span>
                <button
                  onClick={handleIncrease}
                  className="px-3 py-2 text-sm font-bold text-[#8C2D1C] transition hover:bg-orange-100"
                  aria-label={`Increase ${product.title} quantity`}
                >
                  +
                </button>
              </div>
            ) : (
              <button
                onClick={handleAdd}
                className={`whitespace-nowrap bg-slate-900 text-white px-4 py-2 rounded-lg text-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C8402A] hover:shadow-lg hover:shadow-orange-200 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 ${
                  hideDescription ? "w-full" : ""
                }`}
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
