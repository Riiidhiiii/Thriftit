'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function SubscriptionPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const plans = [
    {
      name: 'Free',
      price: 0,
      description: 'Perfect for exploring',
      features: [
        'Browse unlimited items',
        'Save up to 10 items',
        'Standard delivery (7-10 days)',
        'No rental capability',
        'Basic support',
      ],
      buttonText: 'Current Plan',
      buttonDisabled: true,
      popular: false,
    },
    {
      name: 'Premium',
      price: billingCycle === 'monthly' ? 9.99 : 89.99,
      period: billingCycle === 'monthly' ? '/month' : '/year',
      savings: billingCycle === 'yearly' ? 'Save 25%' : null,
      description: 'For regular thrifters',
      features: [
        'Browse unlimited items',
        'Save unlimited items',
        'Free delivery on all orders',
        'Rent up to 5 items/month',
        'Earn 2x credits',
        'Priority support',
        'Exclusive member sales',
      ],
      buttonText: 'Subscribe Now',
      buttonDisabled: false,
      popular: true,
    },
    {
      name: 'Pro',
      price: billingCycle === 'monthly' ? 19.99 : 179.99,
      period: billingCycle === 'monthly' ? '/month' : '/year',
      savings: billingCycle === 'yearly' ? 'Save 25%' : null,
      description: 'For fashion enthusiasts',
      features: [
        'Browse unlimited items',
        'Save unlimited items',
        'Free priority delivery (2-3 days)',
        'Rent unlimited items',
        'Earn 5x credits',
        'Dedicated support',
        'Early access to new items',
        'Free dry cleaning for rentals',
        'Free returns & exchanges',
      ],
      buttonText: 'Subscribe Now',
      buttonDisabled: false,
      popular: false,
    },
  ];

  const faqs = [
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. Your subscription will remain active until the end of your current billing cycle.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, Apple Pay, and Google Pay. All payments are secured with industry-standard encryption.',
    },
    {
      question: 'How do credits work?',
      answer: 'Credits are earned each time you complete a rental or purchase. Premium members earn 2x credits, and Pro members earn 5x credits. You can use credits as discounts on future rentals and purchases.',
    },
    {
      question: 'What is the difference between renting and buying?',
      answer: 'Renting allows you to wear items for a temporary period (usually 4-6 weeks), while buying means the item is permanently yours. Rentals are more sustainable and affordable.',
    },
    {
      question: 'Do I get refunds for unused subscription time?',
      answer: 'No refunds are issued for partial subscription months. However, if you have an active subscription, you can downgrade to a lower plan at any time.',
    },
    {
      question: 'Can I upgrade or downgrade my plan?',
      answer: 'Yes, you can change your plan at any time. Changes take effect at the start of your next billing cycle.',
    },
  ];

  return (
    <main className="bg-gradient-to-b from-background via-background to-[#fafaf8]">
      <Navbar />

      {/* Hero Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-card via-card to-[rgba(196,30,58,0.01)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Choose Your Perfect Plan
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Unlock exclusive benefits and earn credits with our premium subscription plans. Start renting and buying sustainable fashion today.
            </p>

            {/* Billing Cycle Toggle */}
            <div className="flex justify-center gap-4 mb-8">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  billingCycle === 'yearly'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                Yearly (Save 25%)
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl border transition-all ${
                  plan.popular
                    ? 'border-primary bg-card shadow-lg transform md:scale-105'
                    : 'border-border bg-card hover:border-primary/50'
                }`}
              >
                {plan.popular && (
                  <div className="bg-[#c41e3a] text-white px-4 py-2 text-center text-sm font-semibold rounded-t-xl">
                    MOST POPULAR
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {plan.description}
                  </p>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-foreground">
                        ${plan.price.toFixed(2)}
                      </span>
                      <span className="text-muted-foreground">{plan.period}</span>
                    </div>
                    {plan.savings && (
                      <p className="text-accent text-sm font-medium mt-2">
                        {plan.savings}
                      </p>
                    )}
                  </div>

                  <button
                    disabled={plan.buttonDisabled}
                    className={`w-full py-3 rounded-lg font-medium transition-all mb-8 ${
                      plan.buttonDisabled
                        ? 'bg-muted text-muted-foreground cursor-not-allowed'
                        : plan.popular
                        ? 'bg-[#c41e3a] text-white hover:bg-[#a01831]'
                        : 'bg-primary text-primary-foreground hover:bg-primary/90'
                    }`}
                  >
                    {plan.buttonText}
                  </button>

                  <div className="space-y-4">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-foreground text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Benefits Section */}
          <div className="bg-secondary/10 rounded-xl p-8 md:p-12 mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Why Choose Premium?
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div key="unlimited-rentals" className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      Unlimited Rentals
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      Rent as many items as you want and discover new styles every week.
                    </p>
                  </div>
                </div>
                <div key="free-delivery" className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      Free Delivery
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      Enjoy free shipping on all your orders, no hidden costs.
                    </p>
                  </div>
                </div>
                <div key="earn-credits" className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      Earn Credits
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      Earn rewards on every rental and purchase to use toward future orders.
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div key="exclusive-access" className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      Exclusive Access
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      Get early access to new items and exclusive member sales.
                    </p>
                  </div>
                </div>
                <div key="priority-support" className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      Priority Support
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      Get faster response times from our dedicated support team.
                    </p>
                  </div>
                </div>
                <div key="free-returns" className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      Free Returns
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      Return or exchange items hassle-free with prepaid labels.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4 max-w-3xl mx-auto">
              {faqs.map((faq, index) => (
                <div key={`faq-${faq.question}`} className="border border-border rounded-lg overflow-hidden">
                  <button
                    onClick={() =>
                      setExpandedFaq(expandedFaq === index ? null : index)
                    }
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary/10 transition-colors"
                  >
                    <h4 className="font-semibold text-foreground text-left">
                      {faq.question}
                    </h4>
                    {expandedFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 py-4 bg-secondary/10 border-t border-border">
                      <p className="text-muted-foreground text-sm">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <p className="text-muted-foreground mb-6">
              Not ready to subscribe?{' '}
              <Link
                href="/browse"
                className="text-primary font-semibold hover:underline"
              >
                Browse free items first
              </Link>
            </p>
            <Link
              href="/signin"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors"
            >
              Sign In to Subscribe
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
