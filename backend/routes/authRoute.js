const express = require("express");
const {signup, verifyOTP, login, logout, authMiddleware, getProfile, updateProfile } = require("../controller/auth-controller");
const router = express.Router();



router.post("/signup", signup);

router.post("/verify-otp", verifyOTP);

router.post("/login", login);

router.post("/logout", logout);

router.get("/check-auth", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
});

router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);

module.exports = router;
