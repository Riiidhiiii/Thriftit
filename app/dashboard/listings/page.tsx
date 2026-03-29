'use client';

import Image from 'next/image';
import Link from 'next/link';
import { mockCurrentUser } from '@/lib/mockData';
import { Plus, Edit2, Trash2, Eye, TrendingUp } from 'lucide-react';

export default function ListingsPage() {
  const user = mockCurrentUser;

  return (
    <div className="space-y-8">
      {/* Header with Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">My Listings</h2>
          <p className="text-muted-foreground">Manage your shared and for-sale items</p>
        </div>
        <Link
          href="/upload"
          className="px-4 py-2 bg-accent text-accent-foreground rounded-lg font-medium flex items-center gap-2 hover:bg-accent/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Item
        </Link>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-card rounded-lg p-4 border border-border/50">
          <p className="text-sm text-muted-foreground mb-1">Total Listings</p>
          <p className="text-2xl font-bold text-foreground">{user.listings.length}</p>
        </div>
        <div className="bg-card rounded-lg p-4 border border-border/50">
          <p className="text-sm text-muted-foreground mb-1">Active for Rent</p>
          <p className="text-2xl font-bold text-primary">
            {user.listings.filter((item) => item.listingType !== 'buy').length}
          </p>
        </div>
        <div className="bg-card rounded-lg p-4 border border-border/50">
          <p className="text-sm text-muted-foreground mb-1">For Sale</p>
          <p className="text-2xl font-bold text-accent">
            {user.listings.filter((item) => item.listingType !== 'rent').length}
          </p>
        </div>
      </div>

      {/* Listings Table */}
      {user.listings.length > 0 ? (
        <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50 bg-secondary/5">
                  <th className="text-left px-6 py-4 font-semibold text-foreground">Item</th>
                  <th className="text-left px-6 py-4 font-semibold text-foreground">Type</th>
                  <th className="text-left px-6 py-4 font-semibold text-foreground">Price</th>
                  <th className="text-left px-6 py-4 font-semibold text-foreground">Views</th>
                  <th className="text-left px-6 py-4 font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {user.listings.map((item, idx) => (
                  <tr key={item.id} className={`border-b border-border/50 hover:bg-secondary/5 transition-colors ${
                    idx % 2 === 0 ? '' : 'bg-muted/10'
                  }`}>
                    {/* Item */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                          <Image
                            src={item.images[0]}
                            alt={item.title}
                            width={40}
                            height={40}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{item.title}</p>
                          <p className="text-xs text-muted-foreground">{item.category}</p>
                        </div>
                      </div>
                    </td>

                    {/* Type */}
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.listingType === 'both'
                          ? 'bg-primary/20 text-primary-foreground'
                          : item.listingType === 'rent'
                          ? 'bg-accent/20 text-accent-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {item.listingType === 'both' ? 'Rent & Buy' : item.listingType === 'rent' ? 'Rent' : 'Buy'}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        {item.rentPrice && <p className="text-sm text-primary font-medium">${item.rentPrice}/day</p>}
                        {item.buyPrice && <p className="text-sm text-accent font-medium">${item.buyPrice}</p>}
                      </div>
                    </td>

                    {/* Views */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-muted-foreground" />
                        <span className="text-foreground">{item.savedCount}</span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-secondary/20 rounded-lg transition-colors" title="Edit">
                          <Edit2 className="w-4 h-4 text-foreground" />
                        </button>
                        <button className="p-2 hover:bg-secondary/20 rounded-lg transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-card rounded-2xl p-12 text-center border border-border/50">
          <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🛍️</span>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No listings yet</h3>
          <p className="text-muted-foreground mb-6">Start sharing your items to earn credits</p>
          <Link
            href="/upload"
            className="inline-flex px-6 py-2 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors gap-2"
          >
            <Plus className="w-4 h-4" />
            Create First Listing
          </Link>
        </div>
      )}

      {/* Tips */}
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6 border border-primary/20">
        <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-accent" />
          Tips for Better Sales
        </h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>✓ Use high-quality photos with good lighting</li>
          <li>✓ Write detailed descriptions and condition notes</li>
          <li>✓ Price competitively compared to similar items</li>
          <li>✓ Respond quickly to buyer inquiries</li>
        </ul>
      </div>
    </div>
  );
}
