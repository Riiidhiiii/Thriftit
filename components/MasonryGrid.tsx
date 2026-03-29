'use client';

import { useState, useEffect, useCallback } from 'react';
import ProductCard from './ProductCard';
import { ClothingItem } from '@/lib/types';

interface MasonryGridProps {
  items: ClothingItem[];
  onSaveItem?: (itemId: string) => void;
  onLoadMore?: () => void;
  isLoading?: boolean;
}

export default function MasonryGrid({
  items,
  onSaveItem,
  onLoadMore,
  isLoading = false,
}: MasonryGridProps) {
  const [columns, setColumns] = useState(3);
  const [savedItems, setSavedItems] = useState<Set<string>>(new Set());

  // Determine number of columns based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setColumns(1);
      else if (window.innerWidth < 1024) setColumns(2);
      else if (window.innerWidth < 1536) setColumns(3);
      else setColumns(4);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Infinite scroll detection
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 500
      ) {
        onLoadMore?.();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onLoadMore]);

  const handleSave = useCallback(
    (itemId: string) => {
      setSavedItems((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(itemId)) {
          newSet.delete(itemId);
        } else {
          newSet.add(itemId);
        }
        return newSet;
      });
      onSaveItem?.(itemId);
    },
    [onSaveItem]
  );

  // Distribute items across columns
  const columnItems: ClothingItem[][] = Array.from({ length: columns }, () => []);
  items.forEach((item, index) => {
    columnItems[index % columns].push(item);
  });

  return (
    <div className="w-full">
      {/* Grid Container */}
      <div className="grid gap-4 lg:gap-6" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {columnItems.map((column, colIndex) => (
          <div key={`col-${colIndex}-${column.length}`} className="flex flex-col gap-4 lg:gap-6">
            {column.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onSave={handleSave}
                isSaved={savedItems.has(item.id)}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex justify-center items-center py-12 mt-8">
          <div className="flex gap-2">
            <div key="loader-1" className="w-2 h-2 bg-primary rounded-full animate-bounce" />
            <div key="loader-2" className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
            <div key="loader-3" className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          </div>
        </div>
      )}

      {/* Empty State */}
      {items.length === 0 && !isLoading && (
        <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">🛍️</span>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No items found</h3>
          <p className="text-muted-foreground">Try adjusting your filters or search</p>
        </div>
      )}
    </div>
  );
}
