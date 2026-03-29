'use client';

import Image from 'next/image';
import { mockCurrentUser, mockClothingItems } from '@/lib/mockData';
import { CheckCircle2, Clock, Truck, Box } from 'lucide-react';

export default function OrdersPage() {
  const user = mockCurrentUser;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'confirmed':
        return <CheckCircle2 className="w-5 h-5 text-blue-500" />;
      case 'shipped':
        return <Truck className="w-5 h-5 text-primary" />;
      case 'delivered':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'returned':
        return <Box className="w-5 h-5 text-foreground" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400';
      case 'confirmed':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-400';
      case 'shipped':
        return 'bg-primary/10 text-primary';
      case 'delivered':
        return 'bg-green-500/10 text-green-700 dark:text-green-400';
      case 'returned':
        return 'bg-muted';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Orders</h2>
        <p className="text-foreground">Track and manage your purchases and rentals</p>
      </div>

      {/* Tabs/Filters */}
      <div className="flex gap-2 border-b border-border/50">
        <button className="px-4 py-2 border-b-2 border-primary text-primary font-medium">
          All Orders
        </button>
        <button className="px-4 py-2 border-b-2 border-transparent text-foreground hover:text-foreground font-medium transition-colors">
          Active
        </button>
        <button className="px-4 py-2 border-b-2 border-transparent text-foreground hover:text-foreground font-medium transition-colors">
          Completed
        </button>
      </div>

      {/* Orders List */}
      {user.orders.length > 0 ? (
        <div className="space-y-4">
          {user.orders.map((order) => {
            const item = mockClothingItems.find((i) => i.id === order.itemId);
            return (
              <div
                key={order.id}
                className="bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/50 transition-colors"
              >
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Product Image */}
                  <div className="w-full lg:w-32 h-40 lg:h-32 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 flex-shrink-0">
                    {item && (
                      <Image
                        src={item.images[0]}
                        alt={item.title}
                        width={128}
                        height={128}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  {/* Order Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {item?.title || 'Item'}
                          </h3>
                          <p className="text-sm text-foreground">
                            Order ID: {order.id}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-accent">
                            ${order.total}
                          </p>
                          <p className="text-xs text-foreground">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      {/* Order Info */}
                      <div className="grid sm:grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-foreground uppercase tracking-wider mb-1">
                            Type
                          </p>
                          <p className="font-medium text-foreground capitalize">
                            {order.orderType}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-foreground uppercase tracking-wider mb-1">
                            Delivery
                          </p>
                          <p className="font-medium text-foreground">
                            {order.deliveryDate
                              ? new Date(order.deliveryDate).toLocaleDateString()
                              : 'Pending'}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-foreground uppercase tracking-wider mb-1">
                            Return
                          </p>
                          <p className="font-medium text-foreground">
                            {order.returnDate
                              ? new Date(order.returnDate).toLocaleDateString()
                              : 'N/A'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Status */}
                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(order.status)}
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status.charAt(0).toUpperCase() +
                            order.status.slice(1)}
                        </span>
                      </div>
                      <button className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
                        View Details →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-card rounded-2xl p-12 text-center border border-border/50">
          <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📦</span>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No orders yet
          </h3>
          <p className="text-foreground">
            Start shopping to see your orders here
          </p>
        </div>
      )}

      {/* Timeline Info */}
      <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-border shadow-md">
        <h3 className="font-semibold text-foreground mb-4">Order Timeline</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
              <Clock className="w-4 h-4 text-yellow-600" />
            </div>
            <div>
              <p className="font-medium text-foreground text-sm">Pending</p>
              <p className="text-xs text-foreground">
                Order placed, awaiting confirmation
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-foreground text-sm">Confirmed</p>
              <p className="text-xs text-foreground">
                Order confirmed and being prepared
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Truck className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground text-sm">Shipped</p>
              <p className="text-xs text-foreground">
                Order is on its way to you
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-foreground text-sm">Delivered</p>
              <p className="text-xs text-foreground">
                Order has been delivered
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
