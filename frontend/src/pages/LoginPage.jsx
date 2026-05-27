import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LogIn,
  Mail,
  Lock,
  ArrowRight,
  Loader,
  Eye,
  EyeOff,
} from "lucide-react";

import useUserStore from "../stores/useUserStore";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login, loading } = useUserStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="min-h-screen bg-[#07070a] flex items-center justify-center px-4 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#c8a85c]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 blur-3xl rounded-full"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Card */}
        <div className="bg-[#111114]/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#c8a85c]/10 border border-[#c8a85c]/20 flex items-center justify-center mb-4">
              <LogIn className="h-8 w-8 text-[#c8a85c]" />
            </div>

            <h2 className="text-3xl font-bold text-white tracking-tight">
              Welcome Back
            </h2>

            <p className="text-gray-400 mt-2 text-sm">
              Login to continue your journey
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />

                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-[#1a1a1f] border border-white/10 rounded-xl
                  py-3 pl-12 pr-4 text-white placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-[#c8a85c]
                  focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#1a1a1f] border border-white/10 rounded-xl
                  py-3 pl-12 pr-12 text-white placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-[#c8a85c]
                  focus:border-transparent transition-all duration-200"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#c8a85c] hover:bg-[#d8b56a]
              text-black font-semibold py-3 rounded-xl
              transition-all duration-200 shadow-lg shadow-[#c8a85c]/20
              disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader className="h-5 w-5 animate-spin mr-2" />
                  Loading...
                </>
              ) : (
                <>
                  <LogIn className="h-5 w-5 mr-2" />
                  Login
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="mt-8 text-center text-sm text-gray-400">
            Not a member?{" "}
            <Link
              to="/signup"
              className="text-[#c8a85c] hover:text-[#f0e6c8] font-medium transition"
            >
              Sign up now
              <ArrowRight className="inline h-4 w-4 ml-1" />
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
