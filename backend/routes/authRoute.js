const express = require("express");
const {signup, verifyOTP, login, logout } = require("../controller/auth-controller");
const router = express.Router();



router.post("/signup", signup);

router.post("/verify-otp", verifyOTP);

router.post("/login", login);

router.post("/logout", logout);

module.exports = router;
