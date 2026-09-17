import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/store/auth/authSlice";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [validationError, setValidationError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth || {});

  const handleSubmit = async (e) => {
    e.preventDefault();

    setValidationError(""); 

    console.log("Login attempt.");

    if(!email || !password){
      setValidationError("Email and password are required.");
      return;
    }

    const result= await dispatch(loginUser({ email, password }));

    if(loginUser.fulfilled.match(result)){
      console.log("Login successful.");
      navigate("/");
    } 
    else{
      setValidationError(result.payload?.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FBF6EE] flex flex-col">
      {/* Login card */}
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-9">
            <h1
              className="text-4xl sm:text-[2.75rem] leading-tight text-black font-black"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Welcome <span className="italic font-semibold text-[#C1440E]">back.</span>
            </h1>
            <p className="text-black/50 mt-3 text-[15px]">
              Log in to pick up right where you left off.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white border border-black/10 rounded-3xl shadow-sm p-8 space-y-5"
          >
            <div>
              <label className="block text-sm font-medium text-black/70 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 border border-black/15 rounded-full focus:outline-none focus:ring-2 focus:ring-[#C1440E]/40 focus:border-[#C1440E] text-sm text-black placeholder:text-black/30"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-black/70">
                  Password
                </label>
                <a href="#" className="text-xs text-[#C1440E] hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 border border-black/15 rounded-full focus:outline-none focus:ring-2 focus:ring-[#C1440E]/40 focus:border-[#C1440E] text-sm text-black placeholder:text-black/30 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-black/30 hover:text-black/60"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
            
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

            <button
              type="submit"
              className="w-full bg-[#C1440E] text-white py-3 rounded-full font-semibold text-sm hover:bg-[#a83a0c] transition-colors flex items-center justify-center gap-2"
            >
              Log In
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-sm text-black/50 mt-7">
            New to Cartify?{" "}
            <Link to="/signup" className="font-semibold text-[#C1440E] hover:underline transition-colors">
              Create an account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
