'use client';

import Image from 'next/image';
import Link from 'next/link';
import { mockCurrentUser } from '@/lib/mockData';
import { Plus, Trash2 } from 'lucide-react';

export default function SavedPage() {
  const user = mockCurrentUser;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Saved Items</h2>
          <p className="text-muted-foreground">{user.savedBoards.length} boards with your favorite items</p>
        </div>
        <button className="px-4 py-2 bg-accent text-accent-foreground rounded-lg font-medium flex items-center gap-2 hover:bg-accent/90 transition-colors">
          <Plus className="w-4 h-4" />
          New Board
        </button>
      </div>

      {/* Boards Grid */}
      {user.savedBoards.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {user.savedBoards.map((board) => (
            <Link
              key={board.id}
              href={`/dashboard/saved/${board.id}`}
              className="group"
            >
              <div className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all hover:shadow-lg">
                {/* Cover Image */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                  <Image
                    src={board.coverImage || 'https://images.unsplash.com/photo-1595777707802-221b37b3bef4?w=400&h=300&fit=crop'}
                    alt={board.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Item Count Badge */}
                  <div className="absolute top-3 right-3 bg-black/50 px-3 py-1 rounded-full text-white text-sm backdrop-blur-sm">
                    {board.items.length} items
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {board.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {board.description}
                  </p>

                  {/* Item Thumbnails */}
                  <div className="flex gap-2 mb-4">
                    {board.items.slice(0, 3).map((item) => (
                      <div key={item.id} className="w-8 h-8 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                        <Image
                          src={item.images[0]}
                          alt=""
                          width={32}
                          height={32}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                    {board.items.length > 3 && (
                      <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center text-xs font-medium text-foreground">
                        +{board.items.length - 3}
                      </div>
                    )}
                  </div>

                  {/* Created Date */}
                  <p className="text-xs text-muted-foreground">
                    Created {new Date(board.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-card rounded-2xl p-12 text-center border border-border/50">
          <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">❤️</span>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No saved boards yet</h3>
          <p className="text-muted-foreground mb-6">Create boards to organize your favorite items</p>
          <button className="inline-flex px-6 py-2 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors gap-2">
            <Plus className="w-4 h-4" />
            Create Your First Board
          </button>
        </div>
      )}

      {/* All Saved Items Section */}
      <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h3 className="text-xl font-bold text-foreground">All Saved Items</h3>
          <p className="text-sm text-muted-foreground">
            {user.savedBoards.reduce((sum, board) => sum + board.items.length, 0)} items total
          </p>
        </div>

        {user.savedBoards.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
            {user.savedBoards.flatMap((board) =>
              board.items.map((item) => (
                <Link key={item.id} href={`/product/${item.id}`} className="group">
                  <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 mb-3 group-hover:shadow-lg transition-shadow">
                    <Image
                      src={item.images[0]}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <p className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">
                    {item.title}
                  </p>
                  <p className="text-sm text-accent font-bold">
                    {item.buyPrice ? `$${item.buyPrice}` : `Rent $${item.rentPrice}`}
                  </p>
                </Link>
              ))
            )}
          </div>
        ) : (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">No items saved yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
