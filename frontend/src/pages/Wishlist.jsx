import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Card from "../components/Card.jsx";
import {
  addToCart,
  deleteCartItem,
  updateCartQuantity,
} from "../store/shop/cartSlice";

const Wishlist = ({ wishlistItems = [], onToggleWishlist, isProductInWishlist }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart || {});
  const { user, isAuthenticated } = useSelector((state) => state.auth || {});
  const userId = user?.id || user?._id;

  const items = Array.isArray(cartItems?.items)
    ? cartItems.items
    : Array.isArray(cartItems)
    ? cartItems
    : [];

  const getCartItem = (productId) =>
    items.find((item) => {
      const itemProductId =
        item.productId?._id || item.productId || item.product?._id || item.product?.id;
      return String(itemProductId) === String(productId);
    });

  const handleAddToCart = (product) => {
    if (!isAuthenticated || !userId) {
      navigate("/login");
      return;
    }

    const productId = product._id || product.id;
    if (productId) {
      dispatch(addToCart({ userId, productId, quantity: 1 }));
    }
  };

  const handleIncreaseQuantity = (productId) => {
    const cartItem = getCartItem(productId);
    if (!userId || !cartItem) return;

    dispatch(
      updateCartQuantity({
        userId,
        productId,
        quantity: (cartItem.quantity || 1) + 1,
      })
    );
  };

  const handleDecreaseQuantity = (productId) => {
    const cartItem = getCartItem(productId);
    if (!userId || !cartItem) return;

    if ((cartItem.quantity || 1) <= 1) {
      dispatch(deleteCartItem({ userId, productId }));
    } else {
      dispatch(
        updateCartQuantity({
          userId,
          productId,
          quantity: cartItem.quantity - 1,
        })
      );
    }
  };

  return (
    <section className="min-h-screen bg-[#FDFAF4] px-6 py-16 sm:px-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Your Wishlist</h2>
          <p className="mt-2 text-sm text-slate-500">
            Products you liked are saved here for later.
          </p>
        </div>

        <Link
          to="/shop"
          className="w-fit rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
        >
          Continue shopping
        </Link>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-lg font-semibold text-slate-900">
            Your wishlist is empty.
          </p>
          <p className="mt-3 text-sm text-slate-600">
            Tap the heart on any product card to add it here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {wishlistItems.map((product) => (
            <Card
              key={product._id || product.id}
              product={product}
              onAdd={handleAddToCart}
              isAdded={Boolean(getCartItem(product._id || product.id))}
              quantity={getCartItem(product._id || product.id)?.quantity || 0}
              onIncrease={handleIncreaseQuantity}
              onDecrease={handleDecreaseQuantity}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={isProductInWishlist?.(product._id || product.id) ?? true}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Wishlist;
