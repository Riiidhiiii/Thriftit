'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    
    <section className="parallax-section relative w-full min-h-screen bg-[url('/background.png')] bg-contain bg-center bg-no-repeat flex items-center justify-center overflow-hidden py-30 lg:py-40">
      {/* Geometric shapes with parallax */}
      <div 
        className="parallax-element absolute top-10 left-5 w-32 h-32 opacity-20"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <div className="w-full h-full bg-accent rounded-full mix-blend-multiply" />
      </div>

      <div 
        className="parallax-element absolute top-1/4 right-10 w-40 h-40 opacity-15"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <div className="w-full h-full bg-primary rounded-lg transform rotate-45 mix-blend-multiply" />
      </div>

      <div 
        className="parallax-element absolute bottom-20 left-1/4 w-24 h-24 opacity-20"
        style={{ transform: `translateY(${scrollY * 0.4}px)` }}
      >
        <div className="w-full h-full bg-accent rounded-full mix-blend-multiply" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
        {/* Large THRIFTIT text */}
        
       

        {/* CTA Buttons */}
        
      </div>
    </section>
  );
}
