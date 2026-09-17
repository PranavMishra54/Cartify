import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Card from "../components/Card.jsx";
import { fetchProducts } from "../store/shop/productsSlice";
import {
  addToCart,
  updateCartQuantity,
  deleteCartItem,
} from "../store/shop/cartSlice";

const Shop = ({ onToggleWishlist, isProductInWishlist }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { productList, loading, error } = useSelector(
    (state) => state.products || {}
  );
  const { cartItems } = useSelector((state) => state.cart || {});
  const { user, isAuthenticated } = useSelector((state) => state.auth || {});
  const userId = user?.id || user?._id;

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const items = Array.isArray(cartItems?.items)
    ? cartItems.items
    : Array.isArray(cartItems)
    ? cartItems
    : [];

  const handleAddToCart = (product) => {
    if (!isAuthenticated || !userId) {
      navigate("/login");
      return;
    }
    const productId = product._id || product.id;
    if (!productId) return;
    dispatch(
      addToCart({
        userId,
        productId,
        quantity: 1,
      })
    );
  };

  const handleIncreaseQuantity = (productId) => {
    if (!userId || !productId) return;
    const currentItem = items.find((item) => {
      const pid = item.productId?._id || item.productId || item.product?._id || item.product?.id;
      return String(pid) === String(productId);
    });
    const quantity = currentItem?.quantity || 1;
    dispatch(
      updateCartQuantity({
        userId,
        productId,
        quantity: quantity + 1,
      })
    );
  };

  const handleDecreaseQuantity = (productId) => {
    if (!userId || !productId) return;
    const currentItem = items.find((item) => {
      const pid = item.productId?._id || item.productId || item.product?._id || item.product?.id;
      return String(pid) === String(productId);
    });
    const quantity = currentItem?.quantity || 1;
    if (quantity <= 1) {
      dispatch(deleteCartItem({ userId, productId }));
    } else {
      dispatch(
        updateCartQuantity({
          userId,
          productId,
          quantity: quantity - 1,
        })
      );
    }
  };

  return (
    <section className="min-h-[calc(100vh-68px)] bg-[#FDFAF4] px-6 py-16 sm:px-10 lg:px-24">
      <div className="mb-10 flex flex-col gap-2">
        <h1 className="font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
          Latest Products
        </h1>
        <p className="text-sm text-slate-500">
          Discover our full selection of quality lifestyle products.
        </p>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-[#C8402A]" />
            <p className="text-sm font-medium text-slate-500">Loading products...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-red-600">
          <p className="font-semibold">{error}</p>
        </div>
      )}

      {!loading && !error && productList.length === 0 && (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-slate-600">No products available at this time.</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
        {productList.map((product) => {
          const productId = product._id || product.id;

          const cartItem = items.find((item) => {
            const pid = item.productId?._id || item.productId || item.product?._id || item.product?.id;
            return String(pid) === String(productId);
          });

          const isAdded = Boolean(cartItem);
          const quantity = cartItem?.quantity || 0;

          return (
            <Card
              key={productId}
              product={product}
              onAdd={handleAddToCart}
              isAdded={isAdded}
              quantity={quantity}
              onIncrease={handleIncreaseQuantity}
              onDecrease={handleDecreaseQuantity}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={isProductInWishlist?.(productId)}
            />
          );
        })}
      </div>
    </section>
  );
};

export default Shop;