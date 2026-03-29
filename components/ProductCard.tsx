'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, Zap } from 'lucide-react';
import { ClothingItem } from '@/lib/types';

interface ProductCardProps {
  item: ClothingItem;
  onSave?: (itemId: string) => void;
  isSaved?: boolean;
}

export default function ProductCard({
  item,
  onSave,
  isSaved = false,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [saved, setSaved] = useState(isSaved);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved(!saved);
    onSave?.(item.id);
  };

  return (
    <Link href={`/product/${item.id}`}>
      <div
        className="group relative bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-primary/8">
          <Image
            src={item.images[0]}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Dark Overlay on Hover */}
          <div className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`} />

          {/* Quick Actions - Show on Hover */}
          {isHovered && (
            <div className="absolute bottom-4 left-4 right-4 flex gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
              {item.listingType !== 'buy' && (
                <button key={`rent-${item.id}`} className="flex-1 bg-primary hover:opacity-80 text-foreground py-2 rounded-sm font-light flex items-center justify-center gap-2 transition-all text-xs">
                  <Zap className="w-3 h-3" />
                  Rent
                </button>
              )}
              {item.listingType !== 'rent' && (
                <button key={`buy-${item.id}`} className="flex-1 bg-accent hover:opacity-80 text-accent-foreground py-2 rounded-sm font-light flex items-center justify-center gap-2 transition-all text-xs">
                  <ShoppingBag className="w-3 h-3" />
                  Buy
                </button>
              )}
            </div>
          )}

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="absolute top-3 right-3 p-2 bg-card/90 hover:bg-card rounded-full shadow-md transition-all duration-200"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                saved
                  ? 'fill-accent text-accent'
                  : 'text-foreground/60 hover:text-accent'
              }`}
            />
          </button>

          {/* Condition Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 bg-primary/60 text-foreground text-xs font-light rounded-sm">
              {item.condition === 'like-new' ? 'Like New' : 'Excellent'}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Brand & Category */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs font-light text-muted-foreground uppercase tracking-wider">
                {item.brand}
              </p>
              <p className="text-xs font-light text-muted-foreground">{item.subcategory}</p>
            </div>
            <span className="text-xs font-light text-muted-foreground">{item.size}</span>
          </div>

          {/* Title */}
          <h3 className="font-light text-foreground mb-4 line-clamp-2 text-base group-hover:text-primary transition-colors">
            {item.title}
          </h3>

          {/* Pricing */}
          <div className="flex gap-3 mb-4">
            {item.rentPrice && (
              <div className="flex-1">
                <p className="text-xs font-light text-muted-foreground mb-1 uppercase tracking-wider">Rent</p>
                <p className="font-light text-primary text-base">${item.rentPrice}</p>
              </div>
            )}
            {item.buyPrice && (
              <div className="flex-1">
                <p className="text-xs font-light text-muted-foreground mb-1 uppercase tracking-wider">Buy</p>
                <p className="font-light text-accent text-base">${item.buyPrice}</p>
              </div>
            )}
          </div>

          {/* Owner Info */}
          <div className="flex items-center gap-2 pt-4 border-t border-border">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex-shrink-0 overflow-hidden">
              <Image
                src={item.owner.avatar}
                alt={item.owner.name}
                width={24}
                height={24}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-light text-foreground truncate">
                {item.owner.name}
              </p>
              <p className="text-xs font-light text-muted-foreground">
                ★ {item.owner.rating.toFixed(1)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
