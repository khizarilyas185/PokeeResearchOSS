"use client";

import { useState } from "react";

const products = [
  {
    category: "Engine Parts",
    items: [
      { name: "Engine Block", price: "150 OMR", condition: "Good" },
      { name: "Cylinder Head", price: "120 OMR", condition: "Excellent" },
      { name: "Pistons Set", price: "80 OMR", condition: "Good" },
      { name: "Crankshaft", price: "200 OMR", condition: "Very Good" },
      { name: "Camshaft", price: "90 OMR", condition: "Good" },
      { name: "Oil Pump", price: "45 OMR", condition: "Excellent" },
    ],
  },
  {
    category: "Body Parts",
    items: [
      { name: "Front Bumper", price: "100 OMR", condition: "Good" },
      { name: "Rear Bumper", price: "95 OMR", condition: "Good" },
      { name: "Hood", price: "130 OMR", condition: "Very Good" },
      { name: "Front Fender", price: "70 OMR", condition: "Good" },
      { name: "Door Panel", price: "85 OMR", condition: "Excellent" },
      { name: "Trunk Lid", price: "110 OMR", condition: "Good" },
    ],
  },
  {
    category: "Electrical Parts",
    items: [
      { name: "Alternator", price: "75 OMR", condition: "Good" },
      { name: "Starter Motor", price: "65 OMR", condition: "Very Good" },
      { name: "Battery", price: "40 OMR", condition: "Good" },
      { name: "Headlight Assembly", price: "90 OMR", condition: "Excellent" },
      { name: "Tail Light", price: "55 OMR", condition: "Good" },
      { name: "Wiring Harness", price: "50 OMR", condition: "Good" },
    ],
  },
  {
    category: "Transmission",
    items: [
      { name: "Gearbox", price: "350 OMR", condition: "Good" },
      { name: "Clutch Kit", price: "85 OMR", condition: "Very Good" },
      { name: "Flywheel", price: "70 OMR", condition: "Good" },
      { name: "Drive Shaft", price: "120 OMR", condition: "Excellent" },
      { name: "CV Joint", price: "45 OMR", condition: "Good" },
      { name: "Transmission Mount", price: "30 OMR", condition: "Good" },
    ],
  },
  {
    category: "Suspension",
    items: [
      { name: "Shock Absorber", price: "60 OMR", condition: "Good" },
      { name: "Coil Spring", price: "50 OMR", condition: "Very Good" },
      { name: "Control Arm", price: "55 OMR", condition: "Good" },
      { name: "Ball Joint", price: "35 OMR", condition: "Excellent" },
      { name: "Sway Bar", price: "45 OMR", condition: "Good" },
      { name: "Strut Assembly", price: "95 OMR", condition: "Very Good" },
    ],
  },
  {
    category: "Braking System",
    items: [
      { name: "Brake Caliper", price: "70 OMR", condition: "Good" },
      { name: "Brake Disc", price: "40 OMR", condition: "Very Good" },
      { name: "Brake Pads Set", price: "25 OMR", condition: "Good" },
      { name: "Master Cylinder", price: "65 OMR", condition: "Excellent" },
      { name: "Brake Booster", price: "80 OMR", condition: "Good" },
      { name: "ABS Module", price: "150 OMR", condition: "Very Good" },
    ],
  },
  {
    category: "Cooling System",
    items: [
      { name: "Radiator", price: "110 OMR", condition: "Good" },
      { name: "Water Pump", price: "55 OMR", condition: "Very Good" },
      { name: "Thermostat", price: "20 OMR", condition: "Excellent" },
      { name: "Cooling Fan", price: "65 OMR", condition: "Good" },
      { name: "Radiator Hose", price: "15 OMR", condition: "Good" },
      { name: "Expansion Tank", price: "30 OMR", condition: "Very Good" },
    ],
  },
  {
    category: "Interior Parts",
    items: [
      { name: "Dashboard", price: "180 OMR", condition: "Good" },
      { name: "Steering Wheel", price: "75 OMR", condition: "Very Good" },
      { name: "Seat (Front)", price: "120 OMR", condition: "Good" },
      { name: "Seat (Rear)", price: "100 OMR", condition: "Good" },
      { name: "Center Console", price: "60 OMR", condition: "Excellent" },
      { name: "Door Trim", price: "45 OMR", condition: "Good" },
    ],
  },
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", ...products.map((p) => p.category)];

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.items.some((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return matchesCategory && (searchQuery === "" || matchesSearch);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-gray-300">
            Browse our extensive collection of quality used car spare parts
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for parts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent shadow-sm"
            />
            <svg
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-amber-500 text-white shadow-md"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="space-y-12">
          {filteredProducts.map((productCategory, categoryIndex) => {
            const filteredItems = productCategory.items.filter((item) =>
              searchQuery === "" || item.name.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (filteredItems.length === 0) return null;

            return (
              <div key={categoryIndex}>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                  <span className="bg-amber-500 w-2 h-8 rounded-full mr-3"></span>
                  {productCategory.category}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredItems.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 overflow-hidden border border-slate-200"
                    >
                      <div className="bg-gradient-to-br from-slate-100 to-slate-200 h-48 flex items-center justify-center">
                        <svg
                          className="w-24 h-24 text-slate-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.name}</h3>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-2xl font-bold text-amber-600">{item.price}</span>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              item.condition === "Excellent"
                                ? "bg-green-100 text-green-800"
                                : item.condition === "Very Good"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {item.condition}
                          </span>
                        </div>
                        <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-lg transition-colors">
                          Inquire Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <svg
              className="w-24 h-24 text-gray-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
