import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, MapPin, Mail, Lock, ArrowRight, Loader2, User, Home } from "lucide-react";

import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { useAuth } from "../context/useAuth";

export function SignInPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"guest" | "host">("guest");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const ok = await login(email, password, role);
    setLoading(false);
    if (ok) navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]" style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}>
      <Navbar />
      <main className="flex-1 bg-white pt-[96px]">
        <div className="mx-auto flex min-h-[calc(100vh-160px)] w-full max-w-6xl items-center justify-center px-4 py-16">
          <div className="w-full max-w-md rounded-[2rem] border border-gray-200 bg-white p-10 shadow-[0_25px_80px_rgba(15,23,42,0.12)]">
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-bold text-[#191e25]">Welcome back</h1>
              <p className="text-gray-500 text-sm">
                Sign in to access your dashboard and continue exploring.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-8">
              {[
                { label: "Google", icon: "🇬" },
                { label: "Facebook", icon: "🇫" },
              ].map((s) => (
                <button
                  key={s.label}
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white py-3 text-sm font-medium text-gray-700 transition hover:border-[#ff5a3c] hover:text-[#ff5a3c] hover:bg-orange-50/50"
                >
                  <span>{s.icon}</span>
                  {s.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 my-8">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs uppercase tracking-[0.3em] text-gray-400">or</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("guest")}
                  className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                    role === "guest"
                      ? "border-[#ff5a3c] bg-[#fff1ef] text-[#ff5a3c]"
                      : "border-gray-200 text-gray-600 hover:border-[#ff5a3c] hover:text-[#ff5a3c]"
                  }`}
                >
                  <User size={18} />
                  Guest
                </button>
                <button
                  type="button"
                  onClick={() => setRole("host")}
                  className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                    role === "host"
                      ? "border-[#ff5a3c] bg-[#fff1ef] text-[#ff5a3c]"
                      : "border-gray-200 text-gray-600 hover:border-[#ff5a3c] hover:text-[#ff5a3c]"
                  }`}
                >
                  <Home size={18} />
                  Host
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                    Email
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-2xl border border-gray-200 bg-white px-10 py-3 text-sm text-gray-700 outline-none transition focus:border-[#ff5a3c] focus:ring-2 focus:ring-[#ff5a3c]/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                      Password
                    </label>
                    <a href="#" className="text-sm text-[#ff5a3c] hover:underline">
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-2xl border border-gray-200 bg-white px-10 py-3 text-sm text-gray-700 outline-none transition focus:border-[#ff5a3c] focus:ring-2 focus:ring-[#ff5a3c]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    id="remember"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-[#ff5a3c] focus:ring-[#ff5a3c]"
                  />
                  <label htmlFor="remember" className="text-sm text-gray-600">
                    Keep me signed in
                  </label>
                </div>

                {error && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ff5a3c] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e04e33] disabled:opacity-60"
                >
                  {loading ? <Loader2 size={18} className="animate-spin" /> : "Sign In"}
                  {!loading && <ArrowRight size={16} />}
                </button>
              </form>

              <p className="text-center text-sm text-gray-600">
                Don't have an account?{' '}
                <Link to="/signup" className="font-semibold text-[#ff5a3c] hover:underline">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}