'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { Mail, Lock, Github } from 'lucide-react';

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-transparent">
      <Navbar />

      <div className="max-w-md mx-auto px-4 py-16 sm:py-24">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
          <p className="font-bold text-foreground">Sign in to your Thriftit account</p>
        </div>

        {/* Form */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2 bg-white/20 backdrop-blur-md border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-border accent-primary"
              />
              <span className="text-sm text-foreground">Remember me</span>
            </label>
            <Link href="#" className="text-sm text-primary hover:underline">
              Forgot password?
            </Link>
          </div>

          {/* Sign In Button */}
          <button className="w-full px-4 py-2 bg-primary text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors">
            Sign In
          </button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-transparent text-foreground backdrop-blur-sm">
                Or continue with
              </span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button className="px-4 py-2 border border-border rounded-lg hover:bg-secondary/10 transition-colors flex items-center justify-center gap-2">
              <Github className="w-4 h-4" />
              <span className="text-sm font-medium">GitHub</span>
            </button>
            <button className="px-4 py-2 border border-border rounded-lg hover:bg-secondary/10 transition-colors flex items-center justify-center gap-2">
              <span className="text-lg">𝒈</span>
              <span className="text-sm font-medium">Google</span>
            </button>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-foreground">
            Don't have an account?{' '}
            <Link href="/signup" className="text-primary hover:underline font-medium">
              Sign up
            </Link>
          </p>
        </div>

        {/* Footer Note */}
        <div className="mt-12 p-4 bg-secondary/5 rounded-lg border border-border/50">
          <p className="text-xs text-foreground text-center">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </main>
  );
}
