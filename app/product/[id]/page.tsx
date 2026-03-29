'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { mockClothingItems, mockCurrentUser } from '@/lib/mockData';
import { Heart, Share2, ShoppingBag, Zap, Clock, CheckCircle2, TrendingUp, MapPin } from 'lucide-react';

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const item = mockClothingItems.find((i) => i.id === id) || mockClothingItems[0];
  const [selectedImage, setSelectedImage] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="#" className="hover:text-primary transition-colors">
            {item.category}
          </Link>
          <span>/</span>
          <span className="text-foreground">{item.title}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 group">
              <Image
                src={item.images[selectedImage] || item.images[0]}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                priority
              />
              {/* Image Counter */}
              <div className="absolute top-4 right-4 bg-black/50 px-3 py-1 rounded-full text-white text-sm backdrop-blur-sm">
                1 / {item.images.length}
              </div>
            </div>

            {/* Thumbnail */}
            {item.images.length > 1 && (
              <div className="flex gap-3">
                {item.images.map((image, idx) => (
                  <button
                    key={image}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === idx
                        ? 'border-primary ring-2 ring-primary/50'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${item.title} ${idx + 1}`}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="flex flex-col space-y-8">
            {/* Header Info */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    {item.brand}
                  </p>
                  <h1 className="text-3xl lg:text-4xl font-bold text-foreground">{item.title}</h1>
                </div>
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className="p-3 hover:bg-secondary/20 rounded-full transition-colors flex-shrink-0"
                >
                  <Heart
                    className={`w-6 h-6 transition-colors ${
                      isSaved
                        ? 'fill-accent text-accent'
                        : 'text-foreground/60 hover:text-accent'
                    }`}
                  />
                </button>
              </div>

              {/* Condition & Size */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 bg-primary/20 text-primary-foreground text-sm font-semibold rounded-full">
                  {item.condition === 'like-new' ? 'Like New' : item.condition}
                </span>
                <span className="px-3 py-1 bg-secondary/20 text-secondary-foreground text-sm font-medium rounded-full">
                  Size {item.size}
                </span>
                <span className="px-3 py-1 bg-muted text-muted-foreground text-sm font-medium rounded-full">
                  {item.material}
                </span>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6 border border-primary/20">
              <div className="grid grid-cols-2 gap-6">
                {item.rentPrice && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Rent Per Day</p>
                    <div className="space-y-1">
                      <p className="text-2xl font-bold text-primary">${item.rentPrice}</p>
                      <p className="text-xs text-muted-foreground">3-day minimum</p>
                    </div>
                  </div>
                )}
                {item.buyPrice && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Buy Now</p>
                    <div className="space-y-1">
                      <p className="text-2xl font-bold text-accent">${item.buyPrice}</p>
                      <p className="text-xs text-muted-foreground">One-time purchase</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {item.listingType !== 'buy' && (
                  <button className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors group">
                    <Clock className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Rent
                  </button>
                )}
                {item.listingType !== 'rent' && (
                  <button className="px-6 py-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors group">
                    <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Buy
                  </button>
                )}
              </div>
              <button className="w-full px-6 py-3 border border-border/50 text-foreground hover:border-primary hover:bg-primary/5 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors">
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>

            {/* Seller Info */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <p className="text-sm text-muted-foreground mb-4 uppercase tracking-wider">Sold By</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent overflow-hidden flex-shrink-0">
                  <Image
                    src={item.owner.avatar}
                    alt={item.owner.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{item.owner.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    ★ {item.owner.rating.toFixed(1)} ({item.owner.reviews} reviews)
                  </p>
                </div>
                <button className="px-4 py-2 bg-primary/20 text-primary hover:bg-primary/30 rounded-lg text-sm font-medium transition-colors">
                  Contact
                </button>
              </div>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground text-sm">Verified Item</p>
                  <p className="text-xs text-muted-foreground">Quality checked</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground text-sm">Trending</p>
                  <p className="text-xs text-muted-foreground">234 saves</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Info Section */}
        <div className="mt-16 border-t border-border/50 pt-12">
          <div className="flex gap-4 border-b border-border/50 mb-8">
            <button
              onClick={() => setActiveTab('details')}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === 'details'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Details
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === 'reviews'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Reviews ({item.owner.reviews})
            </button>
          </div>

          {activeTab === 'details' && (
            <div className="grid md:grid-cols-2 gap-12">
              {/* Details List */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Description
                  </h3>
                  <p className="text-foreground leading-relaxed">{item.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Brand</p>
                    <p className="text-foreground font-semibold">{item.brand}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Size</p>
                    <p className="text-foreground font-semibold">{item.size}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Color</p>
                    <p className="text-foreground font-semibold">{item.color}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Material</p>
                    <p className="text-foreground font-semibold">{item.material}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Condition</p>
                    <p className="text-foreground font-semibold capitalize">{item.condition}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Listed</p>
                    <p className="text-foreground font-semibold">{item.createdAt}</p>
                  </div>
                </div>
              </div>

              {/* Rental Info */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/20">
                <h3 className="text-lg font-bold text-foreground mb-6">Rental Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">3-Day Minimum</p>
                      <p className="text-sm text-muted-foreground">Rental period starts from 3 days</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Shipping Included</p>
                      <p className="text-sm text-muted-foreground">Free delivery on rentals</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Easy Returns</p>
                      <p className="text-sm text-muted-foreground">30-day return policy on purchases</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-6 border border-border/50">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent" />
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">Great condition!</p>
                    <p className="text-sm text-muted-foreground">★★★★★ • 2 days ago</p>
                  </div>
                </div>
                <p className="text-foreground">This item arrived in perfect condition. Very happy with the purchase!</p>
              </div>
            </div>
          )}
        </div>

        {/* Related Items */}
        <div className="mt-20">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8">Similar Items</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockClothingItems.slice(0, 4).map((relatedItem) => (
              <Link key={relatedItem.id} href={`/product/${relatedItem.id}`}>
                <div className="group cursor-pointer">
                  <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 mb-3">
                    <Image
                      src={relatedItem.images[0]}
                      alt={relatedItem.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {relatedItem.title}
                  </p>
                  <p className="text-sm text-muted-foreground">${relatedItem.buyPrice}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
