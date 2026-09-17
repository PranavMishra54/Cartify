import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { verifyOTP } from "@/store/auth/authSlice";
import { ShieldCheck, Mail } from "lucide-react";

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
};

const Otp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();
  const { loading, error } = useSelector((state) => state.auth || {});
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const emailFromQuery = params.get("email") || "";

  const [email, setEmail] = useState(emailFromQuery);
  const isEmailLocked = Boolean(emailFromQuery);
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState(
    emailFromQuery ? "" : "Enter your email to verify OTP."
  );

  const onVerify = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email || !otp) {
      setMessage("Email and OTP are required.");
      return;
    }

    try {
      const res = await dispatch(verifyOTP({ email, otp }));
      if (verifyOTP.fulfilled.match(res)) {
        navigate("/login");
      } else {
        const msg = res.payload?.message || "Invalid or expired OTP";
        setMessage(msg);
      }
    } catch {
      setMessage("Failed to verify OTP.");
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF6EE] text-black relative">
      {/* <AnimatedBackground />
      <Navbar /> */}

      <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center px-4 sm:px-6 lg:px-8">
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
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#C1440E] rounded-2xl flex items-center justify-center shadow-lg">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2
              className="text-3xl md:text-4xl font-black text-black mt-2"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Verify your <span className="italic font-semibold text-[#C1440E]">email.</span>
            </h2>
            <p className="mt-2 text-black/50">
              Enter the 6-digit code sent to your email
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl border border-black/10 shadow-sm p-8 relative overflow-hidden"
          >
            <form onSubmit={onVerify} className="space-y-6 relative z-10">
              <div>
                <label className="block text-sm font-medium text-black/70 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-black/30" />
                  </div>
                  <motion.input
                    type="email"
                    value={email}
                    readOnly={isEmailLocked}
                    aria-readonly={isEmailLocked}
                    onChange={(e) => {
                      if (!isEmailLocked) setEmail(e.target.value);
                    }}
                    className={`block w-full pl-10 pr-4 py-2.5 border rounded-full transition-all duration-300 text-sm ${
                      isEmailLocked
                        ? "bg-black/5 text-black/50 border-black/10 cursor-not-allowed"
                        : "bg-white text-black border-black/15 focus:outline-none focus:ring-2 focus:ring-[#C1440E]/40 focus:border-[#C1440E]"
                    }`}
                    placeholder={
                      isEmailLocked
                        ? "Email locked from signup"
                        : "Enter your email"
                    }
                    whileFocus={{ scale: isEmailLocked ? 1 : 1.01 }}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-black/70 mb-1.5">
                  OTP Code
                </label>
                <motion.input
                  type="text"
                  inputMode="numeric"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  className="block w-full text-center tracking-[0.5rem] text-lg pr-3 py-2.5 border border-black/15 rounded-full focus:outline-none focus:ring-2 focus:ring-[#C1440E]/40 focus:border-[#C1440E] transition-all duration-300 text-black"
                  placeholder="●●●●●●"
                  minLength={4}
                  maxLength={6}
                  whileFocus={{ scale: 1.01 }}
                  required
                />
                <p className="mt-2 text-xs text-black/40">
                  Didn't receive the code? Check your spam folder.
                </p>
              </div>

              {error ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              ) : null}

              {message ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                  {message}
                </div>
              ) : null}

              <motion.button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-3 px-4 text-sm font-semibold rounded-full text-white bg-[#C1440E] hover:bg-[#a83a0c] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C1440E] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {loading ? "Verifying..." : "Verify"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Otp;
