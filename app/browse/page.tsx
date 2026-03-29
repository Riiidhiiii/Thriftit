'use client';

import { useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import MasonryGrid from '@/components/MasonryGrid';
import { mockClothingItems, getCategories, getSubcategories } from '@/lib/mockData';
import { ChevronDown, Sliders, X } from 'lucide-react';

export const dynamic = "force-dynamic";

export default function BrowsePage() {
  const searchParams = useSearchParams();
  const [items, setItems] = useState(mockClothingItems);
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedSubcategory, setSelectedSubcategory] = useState(searchParams.get('subcategory') || '');
  const [selectedCondition, setSelectedCondition] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 500 });
  const [listingType, setListingType] = useState('all');

  const categories = getCategories();

  const handleLoadMore = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setItems((prevItems) => [...prevItems, ...mockClothingItems]);
      setIsLoading(false);
    }, 800);
  }, []);

  const handleSaveItem = useCallback((itemId: string) => {
    console.log('Item saved:', itemId);
  }, []);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSelectedSubcategory('');
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedSubcategory('');
    setSelectedCondition('');
    setPriceRange({ min: 0, max: 500 });
    setListingType('all');
  };

  const activeFiltersCount = [
    selectedCategory,
    selectedSubcategory,
    selectedCondition,
    listingType !== 'all',
  ].filter(Boolean).length;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Browse Collections</h1>
          <p className="text-muted-foreground">
            {items.length} items available
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:block ${showFilters ? 'block' : 'hidden'}`}>
            <div className="bg-card rounded-2xl p-6 border border-border/50 sticky top-24">
              {/* Filters Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-foreground flex items-center gap-2">
                  <Sliders className="w-5 h-5" />
                  Filters
                </h2>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-primary hover:underline font-medium"
                  >
                    Clear ({activeFiltersCount})
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {/* Category Filter */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3 text-sm">Category</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name="category"
                          value={category}
                          checked={selectedCategory === category}
                          onChange={(e) => handleCategoryChange(e.target.value)}
                          className="w-4 h-4 accent-primary cursor-pointer"
                        />
                        <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                          {category}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Subcategory Filter */}
                {selectedCategory && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-3 text-sm">Type</h3>
                    <div className="space-y-2">
                      {getSubcategories(selectedCategory).map((sub) => (
                        <label key={sub} className="flex items-center gap-2 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={selectedSubcategory === sub}
                            onChange={(e) => setSelectedSubcategory(e.target.checked ? sub : '')}
                            className="w-4 h-4 rounded accent-primary cursor-pointer"
                          />
                          <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                            {sub}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Condition Filter */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3 text-sm">Condition</h3>
                  <div className="space-y-2">
                    {['Like New', 'Excellent', 'Good', 'Fair'].map((condition) => (
                      <label key={condition} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedCondition === condition}
                          onChange={(e) => setSelectedCondition(e.target.checked ? condition : '')}
                          className="w-4 h-4 rounded accent-primary cursor-pointer"
                        />
                        <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                          {condition}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3 text-sm">Price Range</h3>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min="0"
                        max="500"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange({ ...priceRange, min: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 bg-input border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                        placeholder="Min"
                      />
                      <input
                        type="number"
                        min="0"
                        max="500"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 bg-input border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                        placeholder="Max"
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                      className="w-full accent-primary"
                    />
                  </div>
                </div>

                {/* Listing Type */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3 text-sm">Type</h3>
                  <select
                    value={listingType}
                    onChange={(e) => setListingType(e.target.value)}
                    className="w-full px-3 py-2 bg-input border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="all">All</option>
                    <option value="rent">For Rent</option>
                    <option value="buy">For Sale</option>
                    <option value="both">Rent & Buy</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Close Button Mobile */}
            <button
              onClick={() => setShowFilters(false)}
              className="lg:hidden mt-4 w-full px-4 py-2 border border-border rounded-lg text-foreground hover:bg-secondary/10 transition-colors"
            >
              Done
            </button>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden mb-6 px-4 py-2 bg-card border border-border rounded-lg text-foreground flex items-center gap-2 hover:border-primary/50 transition-colors"
            >
              <Sliders className="w-4 h-4" />
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>

            {/* Sorting */}
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-border/50">
              <div>
                <p className="text-sm text-muted-foreground">
                  Showing {items.length} items
                </p>
              </div>
              <select className="px-3 py-2 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option>Newest</option>
                <option>Most Saved</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Top Rated</option>
              </select>
            </div>

            {/* Masonry Grid */}
            <MasonryGrid
              items={items}
              onSaveItem={handleSaveItem}
              onLoadMore={handleLoadMore}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
