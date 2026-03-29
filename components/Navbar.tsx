'use client';

import { useState, useRef, useEffect } from 'react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { ChevronDown, Heart, User, Sun, Moon, Menu, X, HelpCircle, Star } from 'lucide-react';
import { getCategories, getSubcategories } from '@/lib/mockData';

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const categoryTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = getCategories();

  const handleCategoryHover = (category: string) => {
    if (categoryTimeoutRef.current) clearTimeout(categoryTimeoutRef.current);
    setOpenCategory(category);
  };

  const handleCategoryLeave = () => {
    categoryTimeoutRef.current = setTimeout(() => setOpenCategory(null), 150);
  };

  return (
    <nav className="sticky top-0 z-50 glass-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 gap-4">
          {/* Brand Name */}
          <Link href="/" className="flex-shrink-0 font-light text-lg text-foreground hover:text-primary transition-colors tracking-wide">
            THRIFTIT
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {categories.map((category) => (
              <div
                key={category}
                className="relative group"
                onMouseEnter={() => handleCategoryHover(category)}
                onMouseLeave={handleCategoryLeave}
              >
                <button className="px-0 py-2 text-xs font-bold text-foreground hover:text-primary transition-colors flex items-center gap-1 group-hover:opacity-70">
                  {category}
                  <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform" />
                </button>

                {/* Dropdown Menu */}
                <div className="absolute left-0 mt-2 w-40 bg-card border border-border rounded-sm shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 py-3">
                  {getSubcategories(category).map((sub) => (
                    <Link
                      key={sub}
                      href={`/browse?category=${category}&subcategory=${sub}`}
                      className="block px-4 py-2 text-xs font-light text-foreground hover:bg-primary/10 transition-colors"
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {/* Support Link */}
            <Link
              href="/support"
              className="px-0 py-2 text-xs font-bold text-foreground hover:text-primary transition-colors flex items-center gap-1"
            >
              <HelpCircle className="w-3 h-3" />
              Support
            </Link>

            {/* Subscription Link */}
            <Link
              href="/subscription"
              className="px-4 py-2 text-xs font-normal text-accent-foreground bg-accent rounded-sm transition-colors hover:opacity-90 flex items-center gap-1"
            >
              <Star className="w-3 h-3" />
              Subscribe
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 hover:bg-secondary/20 rounded-lg transition-colors"
              aria-label="Toggle theme"
              suppressHydrationWarning
            >
              <div suppressHydrationWarning>
                {mounted && theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-primary" />
                ) : mounted ? (
                  <Moon className="w-5 h-5 text-foreground" />
                ) : (
                  <Moon className="w-5 h-5 text-foreground" />
                )}
              </div>
            </button>

            {/* Desktop Actions */}
            <div className="hidden sm:flex items-center gap-4">
              <Link
                href="/saved"
                className="p-2 hover:opacity-70 transition-opacity relative"
              >
                <Heart className="w-4 h-4 text-foreground" />
              </Link>
              <Link
                href="/dashboard"
                className="p-2 hover:opacity-70 transition-opacity"
              >
                <User className="w-4 h-4 text-foreground" />
              </Link>
              <Link
                href="/signin"
                className="px-4 py-2 bg-accent text-accent-foreground rounded-sm text-xs font-light transition-opacity hover:opacity-80"
              >
                Sign In
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-secondary/20 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border py-4 space-y-2">
            {/* Mobile Categories */}
            {categories.map((category) => (
              <div key={category}>
                <button
                  onClick={() =>
                    setOpenCategory(openCategory === category ? null : category)
                  }
                  className="w-full text-left px-4 py-2 text-foreground hover:bg-secondary/20 rounded-lg flex items-center justify-between"
                >
                  <span className="font-medium">{category}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openCategory === category ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openCategory === category && (
                  <div className="bg-secondary/10 rounded-lg mx-2 mt-2 space-y-1">
                    {getSubcategories(category).map((sub) => (
                      <Link
                        key={sub}
                        href={`/browse?category=${category}&subcategory=${sub}`}
                        className="block px-4 py-2 text-sm text-foreground hover:text-primary transition-colors"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile Actions */}
            <div className="border-t border-border/50 mt-4 pt-4 space-y-2">
              <Link
                href="/saved"
                className="block px-4 py-2 text-foreground hover:bg-secondary/20 rounded-lg"
              >
                Saved Items
              </Link>
              <Link
                href="/dashboard"
                className="block px-4 py-2 text-foreground hover:bg-secondary/20 rounded-lg"
              >
                Dashboard
              </Link>
              <Link
                href="/support"
                className="block px-4 py-2 text-foreground hover:bg-secondary/20 rounded-lg flex items-center gap-2"
              >
                <HelpCircle className="w-4 h-4" />
                Support
              </Link>
              <Link
                href="/subscription"
                className="block px-4 py-2 text-foreground hover:bg-accent/10 hover:text-accent rounded-lg flex items-center gap-2"
              >
                <Star className="w-4 h-4" />
                Subscribe
              </Link>
              <Link
                href="/signin"
                className="block px-4 py-2 bg-accent text-accent-foreground rounded-lg text-center font-medium hover:bg-accent/90 transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
