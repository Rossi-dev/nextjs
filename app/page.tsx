'use client';

import Image from "next/image";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  specs: string[];
}

const products: Product[] = [
  // Cameras
  {
    id: 1,
    name: "Canon EOS R5",
    category: "Cameras",
    price: 3499,
    description: "Professional mirrorless camera with 45MP sensor and 8K video recording",
    image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&h=500&fit=crop",
    specs: ["45MP Full Frame", "8K Video", "In-Body Stabilization", "4K 120fps"]
  },
  {
    id: 2,
    name: "Sony A7 IV",
    category: "Cameras",
    price: 2498,
    description: "Versatile full-frame mirrorless with exceptional autofocus and video",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=500&fit=crop",
    specs: ["61MP Sensor", "Real-time Eye AF", "4K 60fps", "Compact Design"]
  },
  {
    id: 3,
    name: "Nikon Z8",
    category: "Cameras",
    price: 3699,
    description: "Flagship professional camera for photography and cinematography",
    image: "/images/photo (3).jpeg" ,
    specs: ["45.7MP", "8K 60fps", "Weather Sealed", "Dual XQD Slots"]
  },
  {
    id: 4,
    name: "Fujifilm X-T5",
    category: "Cameras",
    price: 1699,
    description: "Premium APS-C mirrorless camera with film simulations and retro design",
    image: "https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=500&h=500&fit=crop",
    specs: ["40.2MP", "Film Simulations", "Compact Body", "6.2K Video"]
  },
  
  // Phones
  {
    id: 5,
    name: "iPhone 16 Pro Max",
    category: "Phones",
    price: 1199,
    description: "Latest Apple flagship with advanced camera system and A18 chip",
    image: "https://images.unsplash.com/photo-1592286927505-1def25115558?w=500&h=500&fit=crop",
    specs: ["6.9\" Display", "A18 Pro Chip", "48MP Main Camera", "Titanium Design"]
  },
  {
    id: 6,
    name: "Samsung Galaxy S24 Ultra",
    category: "Phones",
    price: 1299,
    description: "Flagship Android with S Pen, 200MP camera, and stunning display",
    image: "/images/photo (5).jpeg",
    specs: ["6.8\" AMOLED", "Snapdragon 8 Gen 3", "200MP Camera", "S Pen Included"]
  },
  {
    id: 7,
    name: "Google Pixel 9 Pro",
    category: "Phones",
    price: 999,
    description: "Pure Android experience with exceptional computational photography",
    image: "/images/photo (2).jpeg",
    specs: ["6.3\" Display", "Google Tensor G4", "AI Features", "Night Sight"]
  },
  {
    id: 8,
    name: "OnePlus 12",
    category: "Phones",
    price: 799,
    description: "Fast and smooth Android phone with Hasselblad camera system",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    specs: ["6.7\" AMOLED", "Snapdragon 8 Gen 3", "Hasselblad Camera", "120W Fast Charge"]
  },

  // Laptops
  {
    id: 9,
    name: "MacBook Pro 16\" M4 Max",
    category: "Laptops",
    price: 3499,
    description: "Powerful laptop for professionals with exceptional performance",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
    specs: ["M4 Max Chip", "36GB RAM", "1TB SSD", "16\" Liquid Retina Display"]
  },
  {
    id: 10,
    name: "Dell XPS 15",
    category: "Laptops",
    price: 2299,
    description: "Premium Windows laptop with Intel Core i9 and RTX GPU",
    image: "/images/photo (6).jpeg",
    specs: ["15.6\" 4K Display", "Intel i9", "RTX 4080", "32GB RAM"]
  },
  {
    id: 11,
    name: "Lenovo ThinkPad X1 Carbon",
    category: "Laptops",
    price: 1799,
    description: "Business laptop with excellent keyboard and portability",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop",
    specs: ["14\" FHD Display", "Intel i7", "16GB RAM", "512GB SSD"]
  },
  {
    id: 12,
    name: "ASUS ROG Zephyrus G14",
    category: "Laptops",
    price: 2499,
    description: "Gaming laptop with RTX GPU and ultra-portable design",
    image: "/images/photo (1).jpeg",
    specs: ["14\" QHD Display", "RTX 4090", "Intel i9", "16GB DDR5 RAM"]
  }
];

const categories = ["All", "Cameras", "Phones", "Laptops"];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<number[]>([]);

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const addToCart = (id: number) => {
    setCart([...cart, id]);
    alert("Product added to cart!");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">TechStore</h1>
          <div className="flex items-center gap-4">
            <button className="relative">
              <span className="text-2xl">🛒</span>
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Categories</h2>
          <div className="flex gap-3 flex-wrap">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          {selectedCategory === "All" ? "All Products" : selectedCategory}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div 
              key={product.id} 
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative h-48 bg-gray-200 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={300}
                  height={200}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>

              {/* Product Info */}
              <div className="p-4">
                <p className="text-xs font-semibold text-blue-600 mb-1">
                  {product.category}
                </p>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>

                {/* Specs */}
                <div className="mb-4 space-y-1">
                  {product.specs.slice(0, 2).map((spec, idx) => (
                    <p key={idx} className="text-xs text-gray-500">
                      ✓ {spec}
                    </p>
                  ))}
                </div>

                {/* Price */}
                <p className="text-2xl font-bold text-gray-900 mb-4">
                  ${product.price.toLocaleString()}
                </p>

                {/* Add to Cart Button */}
                <button
                  onClick={() => addToCart(product.id)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">About Us</h4>
              <p className="text-gray-400 text-sm">
                Your trusted source for premium tech products
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white">Returns</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Shop</h4>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Cameras</a></li>
                <li><a href="#" className="hover:text-white">Phones</a></li>
                <li><a href="#" className="hover:text-white">Laptops</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4 text-gray-400">
                <a href="#" className="hover:text-white">Facebook</a>
                <a href="#" className="hover:text-white">Twitter</a>
                <a href="#" className="hover:text-white">Instagram</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 TechStore. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
