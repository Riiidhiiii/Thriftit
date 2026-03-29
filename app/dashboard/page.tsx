'use client';

import Image from 'next/image';
import Link from 'next/link';
import { mockCurrentUser } from '@/lib/mockData';
import { Zap, Award, TrendingUp, Settings } from 'lucide-react';

export default function DashboardPage() {
  const user = mockCurrentUser;

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-6 md:p-10 space-y-8">
      {/* Profile Card */}
      <div className="bg-gradient-to-br from-primary/10 via-background to-accent/10 rounded-2xl p-8 border border-primary/20">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Profile Info */}
          <div className="flex gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent overflow-hidden flex-shrink-0">
              <Image
                src={user.avatar}
                alt={user.name}
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-foreground">{user.name}</h2>
              <p className="text-muted-foreground mb-3">{user.email}</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <span className="text-2xl">★</span>
                  <span className="font-bold text-foreground">{user.rating.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">({user.reviews} reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-card rounded-lg p-4 text-center border border-border/50">
              <p className="text-2xl font-bold text-primary mb-1">{user.credits}</p>
              <p className="text-xs text-foreground uppercase tracking-wider">Credits</p>
            </div>
            <div className="bg-card rounded-lg p-4 text-center border border-border/50">
              <p className="text-2xl font-bold text-popover-foreground mb-1">{user.listings.length}</p>
              <p className="text-xs text-foreground uppercase tracking-wider">Listings</p>
            </div>
            <div className="bg-card rounded-lg p-4 text-center border border-border/50">
              <p className="text-2xl font-bold text-popover-foreground mb-1">{user.orders.length}</p>
              <p className="text-xs text-foreground uppercase tracking-wider">Orders</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Credits Card */}
        <div className="bg-card rounded-xl p-6 border border-border/50 hover:border-primary/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Thriftit Credits</h3>
            <Zap className="w-5 h-5 text-accent" />
          </div>
          <p className="text-3xl font-bold text-primary mb-2">{user.credits}</p>
          <p className="text-sm text-muted-foreground mb-4">Available to spend</p>
          <button className="text-sm font-medium text-primary hover:underline">Earn more credits →</button>
        </div>

        {/* Membership Card */}
        <div className="bg-card rounded-xl p-6 border border-border/50 hover:border-accent/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Membership</h3>
            <Award className="w-5 h-5 text-primary" />
          </div>
          <p className="text-lg font-bold text-foreground mb-2">Premium</p>
          <p className="text-sm text-muted-foreground mb-4">1 month remaining</p>
          <button className="text-sm font-medium text-primary hover:underline">Manage subscription →</button>
        </div>

        {/* Ratings Card */}
        <div className="bg-card rounded-xl p-6 border border-border/50 hover:border-primary/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Your Ratings</h3>
            <TrendingUp className="w-5 h-5 text-accent" />
          </div>
          <p className="text-3xl font-bold text-primary mb-2">{user.rating.toFixed(1)}/5.0</p>
          <p className="text-sm text-muted-foreground">Based on {user.reviews} reviews</p>
        </div>
      </div>

      {/* Activity Section */}
      <div className="bg-card rounded-2xl p-8 border border-border/50">
        <h2 className="text-2xl font-bold text-foreground mb-6">Recent Orders</h2>

        {user.orders.length > 0 ? (
          <div className="space-y-4">
            {user.orders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border border-border/50 rounded-lg hover:bg-secondary/5 transition-colors">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">
                      {order.orderType === 'rent' ? 'Rental' : 'Purchase'}
                    </p>
                    <p className="text-sm text-muted-foreground">Order ID: {order.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">${order.total}</p>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    order.status === 'delivered'
                      ? 'bg-primary/20 text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No orders yet</p>
            <Link href="/" className="text-primary hover:underline font-medium">
              Start shopping →
            </Link>
          </div>
        )}
      </div>

      {/* Help Section */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/20">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-2">Need help?</h3>
            <p className="text-foreground">Check our help center or contact support</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-card border border-border rounded-lg font-medium hover:bg-card/80 transition-colors">
              Help Center
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
