"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-3">
            <div className="bg-amber-500 p-2 rounded-lg">
              <svg className="w-8 h-8 text-slate-900" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
              </svg>
            </div>
            <div>
              <div className="text-xl font-bold">Wazir Ahmed International</div>
              <div className="text-xs text-amber-400">L.L.C</div>
            </div>
          </Link>

          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-amber-400 transition-colors font-medium">
              Home
            </Link>
            <Link href="/products" className="hover:text-amber-400 transition-colors font-medium">
              Products
            </Link>
            <Link href="/about" className="hover:text-amber-400 transition-colors font-medium">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-amber-400 transition-colors font-medium">
              Contact
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block py-2 px-4 hover:bg-slate-700 rounded-lg transition-colors">
              Home
            </Link>
            <Link href="/products" className="block py-2 px-4 hover:bg-slate-700 rounded-lg transition-colors">
              Products
            </Link>
            <Link href="/about" className="block py-2 px-4 hover:bg-slate-700 rounded-lg transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="block py-2 px-4 hover:bg-slate-700 rounded-lg transition-colors">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
