"use client";

import { useState, useEffect } from "react";
import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect authenticated users
  useEffect(() => {
    if (session) {
      router.replace("/home");
    }
  }, [session, router]);

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.ok) {
        router.replace("/home");
      } else {
        setError("Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Session loading
  if (status === "loading" || session) {
    return (
      <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center">
        <p className="text-purple-400 animate-pulse">Loading...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#080808] text-white flex items-center justify-center p-5">
      <div className="w-full max-w-6xl min-h-[162.5] grid md:grid-cols-2 rounded-3xl overflow-hidden border border-white/10 bg-[#111111] shadow-2xl">
        {/* Left Section */}
        <section className="hidden md:flex flex-col justify-between p-12 bg-linear-to-br from-[#171717] to-black">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Ansaf<span className="text-purple-500">.</span>
            </h2>
          </div>

          <div>
            <p className="text-purple-400 text-sm tracking-widest uppercase mb-5">
              Welcome to my portfolio
            </p>

            <h1 className="text-5xl font-bold leading-tight mb-6">
              Building Ideas.
              <br />
              Creating
              <br />
              <span className="text-purple-500">Experiences.</span>
            </h1>

            <p className="text-gray-400 max-w-sm leading-relaxed">
              Explore my projects, discover my skills and follow my journey as a
              developer.
            </p>
          </div>

          <p className="text-gray-600 text-sm">
            © 2026 Ansaf. All rights reserved.
          </p>
        </section>

        {/* Right Section */}
        <section className="flex flex-col justify-center p-8 sm:p-14">
          <div className="max-w-md w-full mx-auto">
            <p className="text-purple-400 text-sm font-medium mb-3">
              ADMIN ACCESS
            </p>

            <h2 className="text-4xl font-bold mb-3">Welcome back!</h2>

            <p className="text-gray-400 mb-10">
              Please enter your details to sign in.
            </p>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-purple-500 transition"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-4 pr-20 outline-none focus:border-purple-500 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-purple-400">
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2 text-gray-400">
                  <input type="checkbox" className="accent-purple-500" />
                  Remember me
                </label>

                <a
                  href="/forgot-password"
                  className="text-purple-400 hover:text-purple-300">
                  Forgot password?
                </a>
              </div>

              {/* Error Message */}
              {error && <p className="text-red-400 text-sm">{error}</p>}

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed py-4 rounded-xl font-semibold transition duration-300 shadow-lg shadow-purple-900/20">
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
