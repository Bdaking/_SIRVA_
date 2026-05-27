import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserPlus,
  Mail,
  Lock,
  User,
  ArrowRight,
  Loader,
  Eye,
  EyeOff,
} from "lucide-react";

import useUserStore from "../stores/useUserStore";

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { signup, loading } = useUserStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(formData);
  };

  return (
    <div className="min-h-screen bg-[#07070a] flex items-center justify-center px-4 overflow-hidden relative">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#c8a85c]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 blur-3xl rounded-full"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Card */}
        <div className="bg-[#111114]/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#c8a85c]/10 border border-[#c8a85c]/20 flex items-center justify-center mb-4">
              <UserPlus className="h-8 w-8 text-[#c8a85c]" />
            </div>

            <h2 className="text-3xl font-bold text-white tracking-tight">
              Create Account
            </h2>

            <p className="text-gray-400 mt-2 text-sm">
              Join and explore premium collections
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name
              </label>

              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />

                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  placeholder="John Doe"
                  className="w-full bg-[#1a1a1f] border border-white/10 rounded-xl
                  py-3 pl-12 pr-4 text-white placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-[#c8a85c]
                  focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />

                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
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
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      password: e.target.value,
                    })
                  }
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

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  placeholder="••••••••"
                  className="w-full bg-[#1a1a1f] border border-white/10 rounded-xl
                  py-3 pl-12 pr-12 text-white placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-[#c8a85c]
                  focus:border-transparent transition-all duration-200"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition"
                >
                  {showConfirmPassword ? (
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
                  <UserPlus className="h-5 w-5 mr-2" />
                  Create Account
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="mt-8 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#c8a85c] hover:text-[#f0e6c8] font-medium transition"
            >
              Login here
              <ArrowRight className="inline h-4 w-4 ml-1" />
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
