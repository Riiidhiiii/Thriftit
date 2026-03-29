'use client';

import { useState, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MasonryGrid from '@/components/MasonryGrid';
import { mockClothingItems } from '@/lib/mockData';

export default function Home() {
  const [items, setItems] = useState(mockClothingItems);
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadMore = useCallback(() => {
    // Simulate loading more items
    setIsLoading(true);
    setTimeout(() => {
      // In a real app, this would fetch more items from an API
      // For now, we'll just duplicate the existing items
      setItems((prevItems) => [...prevItems, ...mockClothingItems]);
      setIsLoading(false);
    }, 800);
  }, []);

  const handleSaveItem = useCallback((itemId: string) => {
    console.log('Item saved:', itemId);
    // In a real app, this would save to the database
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-[rgba(242,174,188,0.08)] to-background">
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Browse Section */}
      <section id="browse" className="py-16 lg:py-20 bg-gradient-to-b from-transparent via-[rgba(196,30,58,0.02)] to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-12 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
              Discover <span className="text-[#ffffff]">Pre-Loved</span> Fashion
            </h2>
            <p className="text-lg text-foreground max-w-2xl mx-auto text-balance">
              Browse our collection of sustainable fashion. Rent for events, buy for keeps, or share your own style.
            </p>
          </div>

          {/* Masonry Grid */}
          <MasonryGrid
            items={items}
            onSaveItem={handleSaveItem}
            onLoadMore={handleLoadMore}
            isLoading={isLoading}
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-foreground mb-12 text-balance">
            Why Choose Thriftit?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-card rounded-2xl p-8 text-center border border-border/50 hover:border-primary/50 transition-colors hover:shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Sustainable</h3>
              <p className="text-muted-foreground">
                Reduce your carbon footprint by shopping pre-loved and renting instead of buying new.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-card rounded-2xl p-8 text-center border border-border/50 hover:border-accent/50 transition-colors hover:shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Affordable</h3>
              <p className="text-muted-foreground">
                Save up to 70% compared to retail prices. Rent items for one-time events affordably.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-card rounded-2xl p-8 text-center border border-border/50 hover:border-primary/50 transition-colors hover:shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Curated</h3>
              <p className="text-muted-foreground">
                Beautiful, aesthetic interface that makes browsing and discovering fashion fun.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-primary/10 via-background to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6 text-balance">
            Ready to start shopping sustainably?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-balance">
            Join Thriftit today and unlock your access to over 10,000 sustainable fashion items.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors">
              Get Started
            </button>
            <button className="px-8 py-3 bg-primary/20 text-primary border border-primary/30 rounded-lg font-semibold hover:bg-primary/30 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border/50 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">Thriftit</h3>
              <p className="text-sm text-muted-foreground">
                Sustainable fashion for everyone. Rent, buy, and share pre-loved clothing.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Browse</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Women</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Men</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Accessories</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-border/50 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © 2024 Thriftit. All rights reserved.
            </p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Twitter
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Instagram
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                TikTok
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
