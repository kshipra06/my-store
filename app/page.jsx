import React from 'react'
import CategoryCarousel from "../components/category";

const Page = () => {
  const categories = [
    { name: 'Electronics', icon: '📱', color: 'from-blue-500 to-cyan-500' },
    { name: 'Fashion', icon: '👗', color: 'from-pink-500 to-rose-500' },
    { name: 'Home & Kitchen', icon: '🏠', color: 'from-green-500 to-emerald-500' },
    { name: 'Mobiles', icon: '📲', color: 'from-purple-500 to-violet-500' },
    { name: 'Appliances', icon: '🔌', color: 'from-orange-500 to-red-500' },
    { name: 'Travel', icon: '✈️', color: 'from-teal-500 to-blue-500' },
    { name: 'Beauty', icon: '💄', color: 'from-rose-500 to-pink-500' },
    { name: 'Two Wheelers', icon: '🏍️', color: 'from-gray-600 to-gray-800' },
    { name: 'Groceries', icon: '🛒', color: 'from-lime-500 to-green-500' },
    { name: 'Books', icon: '📚', color: 'from-amber-500 to-orange-500' },
    { name: 'Sports', icon: '⚽', color: 'from-red-500 to-orange-500' },
    { name: 'Toys', icon: '🧸', color: 'from-purple-400 to-purple-600' },
        { name: 'Electronics', icon: '📱', color: 'from-blue-500 to-cyan-500' },
    { name: 'Fashion', icon: '👗', color: 'from-pink-500 to-rose-500' },
    { name: 'Home & Kitchen', icon: '🏠', color: 'from-green-500 to-emerald-500' },
    { name: 'Mobiles', icon: '📲', color: 'from-purple-500 to-violet-500' },
    { name: 'Appliances', icon: '🔌', color: 'from-orange-500 to-red-500' },
    { name: 'Travel', icon: '✈️', color: 'from-teal-500 to-blue-500' },
    { name: 'Beauty', icon: '💄', color: 'from-rose-500 to-pink-500' },
    { name: 'Two Wheelers', icon: '🏍️', color: 'from-gray-600 to-gray-800' },
    { name: 'Groceries', icon: '🛒', color: 'from-lime-500 to-green-500' },
    { name: 'Books', icon: '📚', color: 'from-amber-500 to-orange-500' },
    { name: 'Sports', icon: '⚽', color: 'from-red-500 to-orange-500' },
    { name: 'Toys', icon: '🧸', color: 'from-purple-400 to-purple-600' },
  ]

  const deals = [
    { name: 'Smartphone X Pro', desc: 'Flagship camera, 256GB', price: '₹21,999', original: '₹24,999', off: '12%', icon: '📱', color: 'from-blue-100 to-purple-100' },
    { name: 'Premium Cotton T-Shirt', desc: 'Comfort fit, All colors', price: '₹499', original: '₹799', off: '38%', icon: '👕', color: 'from-red-100 to-pink-100' },
    { name: 'Smart Watch Series 5', desc: 'Heart rate, Sleep tracking', price: '₹3,999', original: '₹5,999', off: '33%', icon: '⌚', color: 'from-green-100 to-teal-100' },
    { name: 'Wireless Headphones', desc: 'Noise cancellation, 30hrs', price: '₹1,799', original: '₹2,999', off: '40%', icon: '🎧', color: 'from-yellow-100 to-orange-100' },
    { name: 'Gaming Laptop Pro', desc: 'RTX 4060, 16GB RAM', price: '₹89,999', original: '₹1,09,999', off: '18%', icon: '💻', color: 'from-purple-100 to-indigo-100' },
    { name: 'Running Shoes', desc: 'Lightweight, Cushioned', price: '₹2,499', original: '₹3,999', off: '38%', icon: '👟', color: 'from-pink-100 to-rose-100' },
  ]

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen">

      {/* Categories Section - Enhanced with icons */}
      <div className="bg-white shadow-md py-3">
        <div className="container mx-auto px-3 sm:px-4">
          <CategoryCarousel categories={categories} />
          </div>
        </div>
      

      {/* Main Content */}
      <main className="container mx-auto px-3 sm:px-4 py-6">

        {/* Hero Banner - Improved with animation */}
        <div className="mb-8 group cursor-pointer">
          <div className="bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-2xl h-56 sm:h-64 md:h-80 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
            <div className="text-white text-center relative z-10 px-4">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 animate-pulse">Big Billion Days!</div>
              <div className="text-lg sm:text-xl md:text-2xl mb-4">Up to 70% Off on Everything</div>
              <button className="bg-white text-blue-600 font-bold px-6 sm:px-8 py-3 rounded-xl hover:bg-gray-100 hover:scale-105 transform transition-all duration-200 shadow-lg">
                Shop Now →
              </button>
            </div>
            
            {/* Banner Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {[1, 2, 3, 4].map((dot) => (
                <div 
                  key={dot}
                  className={`w-2 h-2 rounded-full ${dot === 1 ? 'bg-white' : 'bg-white/50'} transition-colors`}
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* Deals of the Day - Enhanced grid */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-gray-800">Deals of the Day</div>
              <div className="text-sm text-gray-500 mt-1">Limited time offers</div>
            </div>
            <button className="flex items-center text-blue-600 font-medium hover:text-blue-700">
              <span className="mr-2">View All</span>
              <span className="text-lg">→</span>
            </button>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {deals.map((deal, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group border border-gray-100 hover:border-blue-200 overflow-hidden"
              >
                <div className="p-3 sm:p-4">
                  <div className={`bg-gradient-to-br ${deal.color} h-32 sm:h-36 rounded-lg mb-3 flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                    <div className="text-5xl">{deal.icon}</div>
                  </div>
                  <div className="font-semibold text-sm sm:text-base truncate">{deal.name}</div>
                  <div className="text-gray-500 text-xs truncate mt-1">{deal.desc}</div>
                  <div className="flex items-center mt-2 sm:mt-3">
                    <div className="text-blue-600 font-bold text-sm sm:text-base">{deal.price}</div>
                    <div className="ml-2 text-gray-500 text-xs line-through">{deal.original}</div>
                    <div className="ml-2 text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded">
                      {deal.off} off
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Fashion Trends - Improved design */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full"></div>
            <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full"></div>
            
            <div className="flex flex-col lg:flex-row items-center justify-between relative z-10">
              <div className="mb-6 lg:mb-0">
                <div className="text-2xl sm:text-3xl font-bold mb-2">Summer Fashion Sale</div>
                <div className="text-lg sm:text-xl mb-6">Up to 60% Off on Top Brands</div>
                <button className="bg-white text-pink-600 font-bold px-8 py-3 rounded-xl hover:bg-gray-100 hover:scale-105 transform transition-all duration-200 shadow-lg">
                  Shop Collection →
                </button>
              </div>
              <div className="text-6xl sm:text-7xl lg:text-8xl flex space-x-4">
                <span className="animate-bounce" style={{animationDelay: '0s'}}>👗</span>
                <span className="animate-bounce" style={{animationDelay: '0.2s'}}>👔</span>
                <span className="animate-bounce" style={{animationDelay: '0.4s'}}>👖</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Categories - New Section */}
        <section className="mb-12">
          <div className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">Featured Categories</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative group cursor-pointer">
              <div className="absolute -right-6 -bottom-6 w-40 h-40 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="text-2xl sm:text-3xl font-bold mb-2">Latest Gadgets</div>
                <div className="text-lg mb-6">Smartphones, Laptops, Tablets & More</div>
                <button className="bg-white text-blue-600 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 hover:scale-105 transform transition-all duration-200">
                  Explore Electronics
                </button>
              </div>
              <div className="absolute right-6 top-6 text-6xl opacity-80">📱💻</div>
            </div>
            
            <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative group cursor-pointer">
              <div className="absolute -left-6 -bottom-6 w-40 h-40 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="text-2xl sm:text-3xl font-bold mb-2">Home Appliances</div>
                <div className="text-lg mb-6">ACs, Refrigerators, Washing Machines</div>
                <button className="bg-white text-green-600 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 hover:scale-105 transform transition-all duration-200">
                  Shop Appliances
                </button>
              </div>
              <div className="absolute right-6 top-6 text-6xl opacity-80">❄️🧺</div>
            </div>
          </div>
        </section>

        {/* Newsletter Section - New */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 sm:p-8 text-center text-white">
            <div className="text-2xl sm:text-3xl font-bold mb-3">Don't Miss Out!</div>
            <div className="text-lg mb-6">Subscribe to get special offers & updates</div>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold px-6 py-3 rounded-xl hover:from-yellow-500 hover:to-yellow-600 transform hover:scale-105 transition-all duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* Footer - Enhanced */}
   

    </div>
  )
}

export default Page