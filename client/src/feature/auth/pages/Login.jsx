import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import ContinueWithGoogle from "../components/ContinueWithGoogle";
import { useNavigate } from "react-router";

const Login = () => {

    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    
    const { handleLogin }  = useAuth()

    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
        ...prev,
        [name]: value,
        }));
    };

    const handleSubmit = async(e) => {
    e.preventDefault();
    
    const user = await handleLogin({
        email : formData.email,
        password : formData.password
    })

    if (user.role == "buyer") {
                navigate("/");
            } else if (user.role == "seller") {
                navigate("/seller/dashboard");
            }

    }

  return (
    <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center p-4 sm:p-6 lg:p-10">

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

        {/* LEFT: Fashion Branding */}

        <div className="hidden lg:flex flex-col justify-between min-h-[700px] relative overflow-hidden rounded-3xl p-10">

          <div className="absolute inset-0 bg-gradient-to-br from-[#1a160b] via-[#080808] to-black" />

          <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-500/10 blur-[120px]" />

          <div className="relative z-10">

            {/* Brand Logo */}

            <div className="flex items-center gap-4">

              <div className="text-5xl text-[#e8b936]">
                ♧
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-wider">
                  THREAD <span className="text-[#e8b936]">& GOLD</span>
                </h2>

                <p className="text-xs tracking-[5px] text-gray-400 mt-1">
                  FASHION · STYLE · YOU
                </p>
              </div>

            </div>

            {/* Heading */}

            <div className="mt-24">

              <h1 className="text-6xl xl:text-7xl font-bold leading-tight">
                Style begins
                <br />

                <span className="font-serif italic text-[#e8b936]">
                  with you.
                </span>
              </h1>

              <p className="mt-8 max-w-md text-lg text-gray-400 leading-8">
                Your favorite styles, latest collections
                and exclusive fashion finds are waiting
                for you.
              </p>

            </div>

            {/* Features */}

            <div className="mt-16 grid grid-cols-3 gap-4">

              {[
                ["✦", "Latest", "Trends"],
                ["◇", "Premium", "Quality"],
                ["↗", "Easy", "Shopping"],
              ].map(([icon, title, subtitle]) => (

                <div
                  key={title}
                  className="text-center border-r border-[#c9a227]/30 last:border-0"
                >
                  <div className="text-3xl text-[#e8b936]">
                    {icon}
                  </div>

                  <p className="mt-3 text-sm font-medium">
                    {title}
                  </p>

                  <p className="text-sm text-gray-500">
                    {subtitle}
                  </p>

                </div>

              ))}

            </div>

          </div>

          <div className="relative z-10">
            <p className="text-xs tracking-[6px] text-[#c9a227]/60">
              YOUR STYLE. YOUR STORY.
            </p>
          </div>

        </div>

        {/* RIGHT: Login Form */}

        <div className="w-full max-w-xl mx-auto">

          <div className="rounded-3xl border border-[#c9a227]/30 bg-[#101010] p-6 sm:p-9 lg:p-10 shadow-2xl shadow-yellow-900/10">

            {/* Header */}

            <div className="text-center mb-10">

              <div className="lg:hidden mb-5">
                <p className="text-sm font-bold tracking-[4px]">
                  THREAD <span className="text-[#e8b936]">& GOLD</span>
                </p>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold">
                Welcome <span className="text-[#e8b936]">Back</span>
              </h1>

              <p className="text-gray-400 mt-3 text-sm sm:text-base">
                Sign in to discover your style.
              </p>

              <div className="flex items-center gap-4 mt-6">
                <div className="h-px flex-1 bg-[#c9a227]/30" />

                <span className="text-[#e8b936] text-xl">
                  ✧
                </span>

                <div className="h-px flex-1 bg-[#c9a227]/30" />
              </div>

            </div>

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Email */}

              <div>

                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2 text-gray-200"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-white/10 bg-[#181818] px-4 py-4 text-sm text-white placeholder-gray-500 outline-none transition focus:border-[#e8b936] focus:ring-2 focus:ring-[#e8b936]/10"
                />

              </div>

              {/* Password */}

              <div>

                <label
                  htmlFor="password"
                  className="block text-sm font-medium mb-2 text-gray-200"
                >
                  Password
                </label>

                <div className="relative">

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-white/10 bg-[#181818] px-4 py-4 pr-16 text-sm text-white placeholder-gray-500 outline-none transition focus:border-[#e8b936] focus:ring-2 focus:ring-[#e8b936]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#e8b936] hover:text-yellow-300"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              {/* Forgot Password */}

              <div className="flex justify-end">

                <a
                  href="/forgot-password"
                  className="text-sm text-[#e8b936] hover:text-yellow-300 transition"
                >
                  Forgot Password?
                </a>

              </div>

              {/* Submit Button */}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#f5d778] via-[#e8b936] to-[#c58b17] py-4 text-sm font-bold text-black shadow-lg shadow-yellow-900/20 transition hover:-translate-y-0.5 hover:shadow-yellow-700/20 active:translate-y-0"
              >
                Login

                <span className="text-xl">
                  →
                </span>

              </button>

              <ContinueWithGoogle />

            </form>

            {/* Register Link */}

            <div className="mt-9 text-center text-sm text-gray-400">

              Don't have an account?

              <a
                href="/register"
                className="ml-2 font-semibold text-[#e8b936] transition hover:text-yellow-300"
              >
                Create Account
              </a>

            </div>

          </div>

          <p className="text-center text-xs text-gray-600 mt-6">
            © 2026 THREAD & GOLD. Dress your way.
          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;
