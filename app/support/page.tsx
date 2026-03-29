'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  MessageSquare,
  Mail,
  Phone,
  MapPin,
  Search,
  ChevronRight,
  Send,
} from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setContactForm({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const faqs = [
    {
      category: 'Getting Started',
      items: [
        {
          question: 'How do I create an account?',
          answer:
            'Click "Sign Up" in the top right corner, enter your email, and create a password. You can also sign up with Google or Apple ID.',
        },
        {
          question: 'How do I search for items?',
          answer:
            'Use the search bar in the navigation or browse by category. You can filter by size, price, condition, and listing type.',
        },
        {
          question: 'What payment methods do you accept?',
          answer:
            'We accept all major credit cards, PayPal, Apple Pay, and Google Pay. All transactions are secure and encrypted.',
        },
      ],
    },
    {
      category: 'Renting & Buying',
      items: [
        {
          question: 'How does renting work?',
          answer:
            'Select an item, choose your rental dates, and pay. You will receive the item within 3-5 business days. Return shipping is included.',
        },
        {
          question: 'How long can I rent items for?',
          answer:
            'Most items are available for 4-6 week rental periods. You can check the rental duration for each item on its product page.',
        },
        {
          question: 'What if I damage a rental?',
          answer:
            'Light wear and tear are normal. Normal damage is covered. Significant damage may incur a damage fee, which will be clearly explained in our rental agreement.',
        },
        {
          question: 'Can I buy items instead of renting?',
          answer:
            'Yes! Many items are available for purchase. Owned items are yours to keep permanently with free returns if unsatisfied.',
        },
      ],
    },
    {
      category: 'Selling & Listing',
      items: [
        {
          question: 'How do I list items to rent or sell?',
          answer:
            'Go to your Dashboard, click "List Item", upload photos, add details, and set your price. Items appear live after approval (24-48 hours).',
        },
        {
          question: 'What items can I list?',
          answer:
            'Designer and high-street clothing, shoes, accessories, and jewelry in good condition. No fast fashion or damaged items.',
        },
        {
          question: 'How do I earn credits from my listings?',
          answer:
            'Earn 10% of rental fees or 5% of purchase prices as credits. Premium members earn 2x, Pro members earn 5x.',
        },
        {
          question: 'What commission do you take?',
          answer:
            'We take a 20% commission on rentals and 15% on sales. This includes payment processing, insurance, and customer service.',
        },
      ],
    },
    {
      category: 'Returns & Refunds',
      items: [
        {
          question: 'What is your return policy?',
          answer:
            'For purchases: 14-day full refund if unused and in original condition. For rentals: Follow the return date for a full refund.',
        },
        {
          question: 'How do I return an item?',
          answer:
            'Log into your Dashboard, select the item, and request a return. We will email you a prepaid shipping label. Drop off at any carrier.',
        },
        {
          question: 'How long does a refund take?',
          answer:
            'Refunds are processed within 5-7 business days after we receive and inspect the item.',
        },
      ],
    },
    {
      category: 'Credits & Rewards',
      items: [
        {
          question: 'What are credits?',
          answer:
            'Credits are rewards earned from rentals and purchases. You can use them as discounts on future orders.',
        },
        {
          question: 'Do credits expire?',
          answer:
            'No, credits never expire. They remain in your account until you use them.',
        },
        {
          question: 'Can I transfer credits to another account?',
          answer:
            'No, credits are tied to your account and cannot be transferred or gifted.',
        },
      ],
    },
  ];

  const contactMethods = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: 'Live Chat',
      description: 'Chat with our team in real-time',
      details: 'Available 9 AM - 9 PM EST',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      description: 'Send us an email anytime',
      details: 'support@thriftit.com',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      description: 'Call our support team',
      details: '1-800-THRIFT-IT (1-800-847-4384)',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Office',
      description: 'Visit us in person',
      details: '123 Fashion Ave, New York, NY 10001',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-[#F2DCDB]">
      <Navbar />

      {/* Hero Section */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-card via-card to-[#3D5D91] border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            How Can We <span className="text-[#c41e3a]">Help?</span>
          </h1>
          <p className="text-lg text-foreground mb-8 max-w-2xl">
            Find answers to common questions or get in touch with our support team.
          </p>

          {/* Search */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search support articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-[rgba(196,30,58,0.02)] via-[rgba(196,30,58,0.01)] to-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Get in <span className="text-[#c41e3a]">Touch</span>
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {contactMethods.map((method) => (
              <div
                key={method.title}
                className="bg-card border border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors"
              >
                <div className="text-primary mb-4 flex justify-center">{method.icon}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {method.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {method.description}
                </p>
                <p className="text-sm font-medium text-primary">
                  {method.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-background via-[rgba(196,30,58,0.01)] to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Frequently Asked <span className="text-[#c41e3a]">Questions</span>
          </h2>

          <div className="space-y-8">
            {faqs
              .filter(
                (faq) =>
                  faq.category
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()) ||
                  faq.items.some(
                    (item) =>
                      item.question
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                      item.answer
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase())
                  )
              )
              .map((section) => (
                <div key={section.category}>
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    {section.category}
                  </h3>
                  <div className="space-y-4">
                    {section.items.map((item, idx) => (
                      <details
                        key={`${section.category}-${idx}`}
                        className="group border border-border rounded-lg p-6 cursor-pointer hover:border-primary/50 transition-colors"
                      >
                        <summary className="flex items-center justify-between font-semibold text-foreground">
                          {item.question}
                          <ChevronRight className="w-5 h-5 text-muted-foreground group-open:rotate-90 transition-transform" />
                        </summary>
                        <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                          {item.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-card via-card to-[rgba(196,30,58,0.01)] border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-4 text-center">
            Still Need <span className="text-[#c41e3a]">Help?</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Send us a message and we will get back to you as soon as possible.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, email: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Subject
              </label>
              <input
                type="text"
                required
                value={contactForm.subject}
                onChange={(e) =>
                  setContactForm({ ...contactForm, subject: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="How can we help?"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Message
              </label>
              <textarea
                required
                rows={6}
                value={contactForm.message}
                onChange={(e) =>
                  setContactForm({ ...contactForm, message: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                placeholder="Tell us more..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>

            {submitted && (
              <div className="p-4 bg-primary/10 text-primary rounded-lg text-center">
                Thank you! We will get back to you soon.
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
