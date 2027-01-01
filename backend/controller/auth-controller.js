const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const emailjs = require("@emailjs/nodejs");

const createOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

const sendOtpEmail = async ({ email, username, otp }) => {
  const requiredEnv = [
    "EMAILJS_SERVICE_ID",
    "EMAILJS_TEMPLATE_ID",
    "EMAILJS_PUBLIC_KEY",
    "EMAILJS_PRIVATE_KEY",
  ];

  const missingEnv = requiredEnv.filter((key) => !process.env[key]);

  if (missingEnv.length) {
    throw new Error(`Missing EmailJS env keys: ${missingEnv.join(", ")}`);
  }

  return emailjs.send(
    process.env.EMAILJS_SERVICE_ID,
    process.env.EMAILJS_TEMPLATE_ID,
    {
      email,
      passcode: otp,
      name: "Cartify",
    },
    {
      publicKey: process.env.EMAILJS_PUBLIC_KEY,
      privateKey: process.env.EMAILJS_PRIVATE_KEY,
    }
  );
};

// signup
const signup = async (req, res) => {
  try {
    const { username, email, phoneNumber, password } = req.body;

    if (!username || !email || !phoneNumber || !password) {
      return res
        .status(400)
        .json({ message: "Please fill in all fields." });
    }

    if (username.trim().length < 3) {
      return res
        .status(400)
        .json({ message: "Username must be at least 3 characters long." });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long." });
    }

    if (!/^\d{10}$/.test(phoneNumber)) {
      return res
        .status(400)
        .json({ message: "Invalid phone number." });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });
    const otp = createOtp();
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    if (existingUser?.isVerified) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists." });
    }

    const passwordFields = User.createPassword(password);
    const user = existingUser || new User({ email: normalizedEmail });

    user.username = username.trim();
    user.phoneNumber = phoneNumber;
    user.password = passwordFields.password;
    user.isVerified = false;
    user.otp = otp;
    user.otpExpiry = otpExpiry;

    await user.save();

    try {
      await sendOtpEmail({
        email: normalizedEmail,
        username: user.username,
        otp,
      });
    } catch (emailError) {
      console.error("OTP email failed:", emailError);
      return res
        .status(502)
        .json({message: "Signup saved, but OTP email could not be sent. Please try again.",});
    }

    return res
      .status(201)
      .json({message: "Signup successful. Please verify your email with the OTP sent.", 
        user: user.toSafeJSON(),
      });

  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists." });
    }

    console.error("Signup failed:", error);
    return res
      .status(500)
      .json({ message: "Signup failed. Please try again." });
  }
};


//verify OTP
const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required." });
    }

    if (!/^[0-9]{4,6}$/.test(String(otp))) {
      return res.status(400).json({ message: "OTP must be a numeric code." });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (user.isVerified) {
      return res.status(409).json({ message: "Email is already verified." });
    }

    if (!user.otp || user.otp !== String(otp) || user.otpExpiry < new Date()) {
      return res.status(401).json({ message: "Invalid or expired OTP." });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    return res.status(200).json({
      message: "OTP verified successfully.",
      user: user.toSafeJSON(),
    });
    
  } catch (error) {
    console.error("OTP verification failed:", error);
    return res.status(500).json({ message: "OTP verification failed." });
  }
};


// login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (!user.isVerified) {
      return res.status(403).json({ message: "Email is not verified." });
    }

    const isMatch=await bcrypt.compare(password, user.password);

    if(!isMatch){
      return res.status(401).json({ message: "Incorrect password." });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        email: user.email,
        username: user.username,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, 
      sameSite: "Lax", 
    });

    return res.status(200).json({
      message: "Login successful.",
      user: user.toSafeJSON(),
    });

  } catch (error) {
    console.error("Login failed:", error);
    return res.status(500).json({ message: "Login failed. Please try again." });
  }
};

//logout
const logout = (req, res) => {
  res.clearCookie("token").json({
    success: true,
    message: "Logged Out Successfully!",
  });
};

//middleware
const authMiddleware = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token)
    return res.status(401).json({
      success: false,
      message: "Unauthorised user!",
    });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decoded;
    next();
  } catch (e) {
    res.status(401).json({
      success: false,
      message: "Unauthorised user!",
    });
  }
};


const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }
    return res.status(200).json({ success: true, user: user.toSafeJSON() });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to load profile." });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { username, phoneNumber } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }
    if (username) user.username = username.trim();
    if (phoneNumber) user.phoneNumber = phoneNumber.trim();
    await user.save();
    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user: user.toSafeJSON(),
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update profile." });
  }
};

const adminMiddleware = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access required.",
    });
  }
  next();
};

module.exports = { signup, login, logout, authMiddleware, adminMiddleware, verifyOTP, getProfile, updateProfile };