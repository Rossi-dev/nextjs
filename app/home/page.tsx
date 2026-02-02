'use client';

import Image from "next/image";
import { useState, useEffect } from "react";

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-slate-900 to-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-black to-transparent">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent">
              TechStore
            </h1>
          </div>
        </nav>
  
        <section className="relative min-h-screen flex items-center justify-center pt-20">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 w-full">
            {[
              { src: "/images/photo (1).jpeg", imgAlt: "Camera Icon",  title: "Professional Cameras", desc: "Latest mirrorless and DSLR cameras for creators" },
              { src: "/images/photo (2).jpeg", imgAlt: "Phone Icon", title: "Premium Phones", desc: "Flagship devices with cutting-edge technology" },
              { src: "public/images/photo (1).jpeg", imgAlt: "Laptop Icon", title: "Power Laptops", desc: "High-performance machines for work & gaming" }
            ].map((feature, idx) => (
              <div
                key={idx}
                className={`group p-8 rounded-2xl bg-gradient-to-br from-slate-800 to-black border border-blue-500/30 hover:border-pink-400/60 transition-all duration-300 hover:scale-105 transform ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="mb-4 group-hover:scale-110 transition-transform flex justify-center">
                  <Image src={feature.src} alt={feature.imgAlt} width={64} height={64} className="rounded-full bg-black/20" />
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-pink-400 transition-colors">{feature.title}</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{feature.desc}</p>
              </div>
            ))}
          </div>
  
          {/* Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className={`transform transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Welcome to the Future of Tech
            </h2>
          </div>

          <div className={`transform transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Discover cutting-edge cameras, powerful phones, and premium laptops. All in one place.
            </p>
          </div>

          <div className={`transform transition-all duration-1000 delay-500 flex gap-4 justify-center flex-wrap ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <a href="/" className="group relative px-8 py-4 text-lg font-bold overflow-hidden rounded-full bg-gradient-to-r from-blue-500 to-pink-600 hover:scale-110 transition-transform">
              <span className="relative z-10">Explore Shop</span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </a>
            <button className="px-8 py-4 text-lg font-bold border-2 border-blue-400 rounded-full hover:bg-blue-400 hover:text-black transition-all">
              Learn More
            </button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 right-10 animate-float">
          <div className="w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg transform rotate-45 opacity-10"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Why Choose Us
          </h2>

<div className="grid md:grid-cols-3 gap-8">
  {[
    { src: "/images/photo (1).jpeg", alt: "Camera Icon", title: "Professional Cameras", desc: "Latest mirrorless and DSLR cameras for creators" },
    { src: "/images/photo (2).jpeg", alt: "Phone Icon", title: "Premium Phones", desc: "Flagship devices with cutting-edge technology" },
    { src: "public/images/photo (1).jpeg", alt: "Laptop Icon", title: "Power Laptops", desc: "High-performance machines for work & gaming" }
  ].map((feature, idx) => (
    <div
      key={idx}
      className={`group p-8 rounded-2xl bg-gradient-to-br from-slate-800 to-black border border-blue-500/30 hover:border-pink-400/60 transition-all duration-300 hover:scale-105 transform ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      style={{ transitionDelay: `${idx * 150}ms` }}
    >
      <div className="mb-4 group-hover:scale-110 transition-transform flex justify-center">
        <Image src={feature.src} alt={feature.alt} width={64} height={64} className="rounded-full" />
      </div>
      <h3 className="text-2xl font-bold mb-3 group-hover:text-pink-400 transition-colors">{feature.title}</h3>
      <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="relative py-24 px-4 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
            Featured Products
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Canon EOS R5", price: "$3,499", color: "from-blue-500 to-blue-700" },
              { name: "iPhone 16 Pro Max", price: "$1,199", color: "from-pink-500 to-pink-700" },
              { name: "MacBook Pro 16", price: "$3,499", color: "from-blue-600 to-pink-600" }
            ].map((product, idx) => (
              <div
                key={idx}
                className={`group relative overflow-hidden rounded-2xl aspect-square cursor-pointer transform transition-all duration-500 hover:scale-105 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ transitionDelay: `${idx * 200}ms` }}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${product.color}`}></div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                  <div className="mb-4 group-hover:scale-125 transition-transform flex justify-center">
                    <Image src={idx === 0 ? "/images/photo (3).jpeg" : idx === 1 ? "public/images/photo (1).jpeg" : "public/images/photo (1).jpeg"} alt={product.name + ' image'} width={64} height={64} className="rounded-full" />
                  </div>
                  <h3 className="text-2xl font-bold text-center mb-2">{product.name}</h3>
                  <p className="text-lg font-semibold opacity-90">{product.price}</p>
                  <button className="mt-4 px-6 py-2 bg-white text-black font-bold rounded-full opacity-0 group-hover:opacity-100 transform transition-all translate-y-4 group-hover:translate-y-0">
                    View
                  </button>
                </div>

                {/* Animated Border */}
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 transition-colors"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Products" },
              { number: "50K+", label: "Customers" },
              { number: "99%", label: "Satisfaction" },
              { number: "24/7", label: "Support" }
            ].map((stat, idx) => (
              <div
                key={idx}
                className={`text-center transform transition-all duration-700 ${
                  isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <h3 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </h3>
                <p className="text-gray-400 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-pink-500/10"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl font-bold mb-6">Ready to Upgrade?</h2>
          <p className="text-xl text-gray-300 mb-8">Browse our latest collection and find your perfect tech match</p>
          <a href="/" className="inline-block group relative px-10 py-4 text-lg font-bold overflow-hidden rounded-full bg-gradient-to-r from-blue-500 via-pink-500 to-blue-500 hover:scale-110 transition-transform">
            <span className="relative z-10">Start Shopping Now</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-blue-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 py-12 px-4 bg-gradient-to-t from-black to-transparent">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2026 TechStore. All rights reserved. Built with love and code.</p>
        </div>
      </footer>

      {/* Custom Animations */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}
