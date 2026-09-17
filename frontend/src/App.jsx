import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Navbar from './components/common/Navbar.jsx'
import Footer from './components/common/Footer.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/auth/Login'
import SignUp from './pages/auth/SignUp'
import Otp from './pages/auth/Otp'
import Shop from './pages/Shop.jsx'
import About from './pages/About.jsx'
import Show from './pages/Show.jsx'
import Cart from './pages/Cart.jsx'
import Wishlist from './pages/Wishlist.jsx'
import Categories from './pages/Categories.jsx'
import Deals from './pages/Deals.jsx'
import { fetchCartItems } from './store/shop/cartSlice'
import { STORAGE_KEY, toggleWishlist } from './store/shop/wishlistSlice'

function App() {
  const dispatch = useDispatch()
  const { user, isAuthenticated } = useSelector((state) => state.auth || {})
  const wishlistItems = useSelector((state) => state.wishlist?.items || [])
  const userId = user?.id || user?._id

  useEffect(() => {
    if (isAuthenticated && userId) {
      dispatch(fetchCartItems(userId))
    }
  }, [dispatch, isAuthenticated, userId])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistItems))
  }, [wishlistItems])

  const handleToggleWishlist = (product) => {
    dispatch(toggleWishlist(product))
  }

  const isProductInWishlist = (productId) =>
    wishlistItems.some((product) =>
      String(product._id || product.id) === String(productId)
    )

  return (
    <div>
      <Navbar wishlistCount={wishlistItems.length} />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              onToggleWishlist={handleToggleWishlist}
              isProductInWishlist={isProductInWishlist}
            />
          }
        />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="otp" element={<Otp />} />
        <Route
          path="shop"
          element={
            <Shop
              onToggleWishlist={handleToggleWishlist}
              isProductInWishlist={isProductInWishlist}
            />
          }
        />
        <Route
          path="shop/:id"
          element={
            <Show
              onToggleWishlist={handleToggleWishlist}
              isProductInWishlist={isProductInWishlist}
            />
          }
        />
        <Route path="cart" element={<Cart />} />
        <Route
          path="wishlist"
          element={
            <Wishlist
              wishlistItems={wishlistItems}
              onToggleWishlist={handleToggleWishlist}
              isProductInWishlist={isProductInWishlist}
            />
          }
        />
        <Route path="about" element={<About />} />
        <Route path="categories" element={<Categories />} />
        <Route path="deals" element={<Deals />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
