import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  User,
  Phone,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { signupUser } from "@/store/auth/authSlice";

const motionProps = new Set([
  "initial",
  "animate",
  "transition",
  "whileHover",
  "whileTap",
  "whileFocus",
]);

const createMotionFallback = (Tag) =>
  function MotionFallback({ children, ...props }) {
    const domProps = Object.fromEntries(
      Object.entries(props).filter(([key]) => !motionProps.has(key))
    );

    return <Tag {...domProps}>{children}</Tag>;
  };

const motion = {
  div: createMotionFallback("div"),
  input: createMotionFallback("input"),
  button: createMotionFallback("button"),
  span: createMotionFallback("span"),
};

const SignUp = () => {
  const intialState = {
    username: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  };
  const [formData, setFormData] = useState(intialState);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationError, setValidationError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth || {});

  const handleInputChange = (e) => {
    setValidationError("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setValidationError("");

    // Basic form validation
    if (
      !formData.username ||
      !formData.email ||
      !formData.phoneNumber ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setValidationError("Please fill in all fields!");
      return;
    }

    // Username validation (minimum 3 characters)
    if (formData.username.length < 3) {
      setValidationError("Username must be at least 3 characters long!");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setValidationError("Please enter a valid email address!");
      return;
    }

    // Password validation (minimum 6 characters)
    if (formData.password.length < 6) {
      setValidationError("Password must be at least 6 characters long!");
      return;
    }

    // Validate password confirmation
    if (formData.password !== formData.confirmPassword) {
      setValidationError("Password and confirm password does not match!");
      return;
    }

    // Validate phone number length (exactly 10 digits)
    if (formData.phoneNumber.length !== 10) {
      setValidationError("Invalid phone number!");
      return;
    }

    // Phone number validation (only digits)
    const phoneRegex = /^\d+$/;
    if (!phoneRegex.test(formData.phoneNumber)) {
      setValidationError("Phone number should contain only digits!");
      return;
    }

    try {
      const signupData = {
        username: formData.username,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        password: formData.password,
      };
      const result = await dispatch(signupUser(signupData));

      if (signupUser.fulfilled.match(result)) {
        navigate(`/otp?email=${encodeURIComponent(signupData.email)}`);
      } else if (signupUser.rejected.match(result)) {
        const errorMessage =
          result.payload?.message || "Signup failed. Please try again.";
        setValidationError(errorMessage);
      }
    } catch {
      const errorMessage = "An unexpected error occurred. Please try again.";
      setValidationError(errorMessage);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF6EE] text-black relative">

      {/* Main Signup Section */}
      <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Floating decorative elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-[#C1440E]/10 rounded-full blur-xl animate-float"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-16 h-16 bg-black/5 rounded-full blur-lg animate-float-delayed"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        />
        <motion.div
          className="absolute top-1/2 left-20 w-12 h-12 bg-[#C1440E]/5 rounded-full blur-md animate-bounce-slow"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        />

        <div className="max-w-md w-full space-y-8 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              className="flex justify-center mb-6"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
            </motion.div>

            <h2
              className="text-3xl md:text-4xl font-black text-black mt-2"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Join the <span className="italic font-semibold text-[#C1440E]">joy.</span>
            </h2>
            <p className="mt-2 text-black/50">
              Create an account and start shopping in style
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="text-center"
          >
            <p className="text-sm text-black/60 font-medium">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#C1440E] hover:underline transition-colors"
              >
                Login
              </Link>
            </p>
          </motion.div>

          {/* Signup Form */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl border border-black/10 shadow-sm p-8 relative overflow-hidden mb-10"
          >
            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              {/* Username Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-black/70 mb-1.5"
                >
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-black/30" />
                  </div>
                  <motion.input
                    id="username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    required
                    value={formData.username}
                    onChange={handleInputChange}
                    className="block w-full pl-10 pr-4 py-2.5 border border-black/15 rounded-full focus:outline-none focus:ring-2 focus:ring-[#C1440E]/40 focus:border-[#C1440E] transition-all duration-300 text-sm text-black placeholder:text-black/30"
                    placeholder="Enter your username"
                    whileFocus={{ scale: 1.01 }}
                  />
                </div>
              </motion.div>

              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-black/70 mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-black/30" />
                  </div>
                  <motion.input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="block w-full pl-10 pr-4 py-2.5 border border-black/15 rounded-full focus:outline-none focus:ring-2 focus:ring-[#C1440E]/40 focus:border-[#C1440E] transition-all duration-300 text-sm text-black placeholder:text-black/30"
                    placeholder="Enter your email"
                    whileFocus={{ scale: 1.01 }}
                  />
                </div>
              </motion.div>

              {/* Password Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-black/70 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-black/30" />
                  </div>
                  <motion.input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    className="block w-full pl-10 pr-11 py-2.5 border border-black/15 rounded-full focus:outline-none focus:ring-2 focus:ring-[#C1440E]/40 focus:border-[#C1440E] transition-all duration-300 text-sm text-black placeholder:text-black/30"
                    placeholder="Enter your password"
                    whileFocus={{ scale: 1.01 }}
                  />
                  <motion.button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-black/30 hover:text-black/60" />
                    ) : (
                      <Eye className="h-4 w-4 text-black/30 hover:text-black/60" />
                    )}
                  </motion.button>
                </div>
              </motion.div>

              {/* Confirm Password Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-black/70 mb-1.5"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-black/30" />
                  </div>
                  <motion.input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="block w-full pl-10 pr-11 py-2.5 border border-black/15 rounded-full focus:outline-none focus:ring-2 focus:ring-[#C1440E]/40 focus:border-[#C1440E] transition-all duration-300 text-sm text-black placeholder:text-black/30"
                    placeholder="Confirm your password"
                    whileFocus={{ scale: 1.01 }}
                  />
                  <motion.button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4 text-black/30 hover:text-black/60" />
                    ) : (
                      <Eye className="h-4 w-4 text-black/30 hover:text-black/60" />
                    )}
                  </motion.button>
                </div>
              </motion.div>

              {/* Phone Number Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-black/70 mb-1.5"
                >
                  Phone Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Phone className="h-4 w-4 text-black/30" />
                  </div>
                  <motion.input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className="block w-full pl-10 pr-4 py-2.5 border border-black/15 rounded-full focus:outline-none focus:ring-2 focus:ring-[#C1440E]/40 focus:border-[#C1440E] transition-all duration-300 text-sm text-black placeholder:text-black/30"
                    placeholder="Enter your phone number"
                    whileFocus={{ scale: 1.01 }}
                  />
                </div>
              </motion.div>

              {error ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              ) : null}

              {validationError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {validationError}
                </div>
              ) : null}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-3 px-4 text-sm font-semibold rounded-full text-white bg-[#C1440E] hover:bg-[#a83a0c] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C1440E] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <motion.span
                  className="relative z-10 flex items-center gap-2"
                  animate={loading ? { opacity: [1, 0.5, 1] } : {}}
                  transition={{ duration: 1, repeat: loading ? Infinity : 0 }}
                >
                  {loading ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      Signing up...
                    </>
                  ) : (
                    <>
                      Sign Up
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SignUp;
