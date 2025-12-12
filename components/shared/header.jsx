// import Link from 'next/link'
// import Navigation from './navigation'
// import Logo from './logo'

export default function Header() {
  return (
        <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
   <div className="container mx-auto px-3 sm:px-4 py-3">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0">

            {/* Logo */}
            <div className="text-2xl font-bold cursor-pointer flex items-center space-x-2">
              <div className="bg-white text-blue-600 w-8 h-8 rounded-lg flex items-center justify-center font-black">S</div>
              <div>MyShop</div>
            </div>

            {/* Search Bar - Improved mobile design */}
            <div className="w-full sm:flex-1 sm:max-w-2xl mx-0 sm:mx-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <div className="text-gray-500">🔍</div>
                </div>
                <input 
                  type="text" 
                  className="w-full pl-10 pr-24 py-3 rounded-xl text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                  placeholder="Search for products, brands and more"
                />
                <button className="absolute inset-y-0 right-0 flex items-center px-4 sm:px-6 py-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-medium rounded-r-xl hover:from-yellow-500 hover:to-yellow-600 transition-all duration-200">
                  Search
                </button>
              </div>
            </div>

            {/* User Actions - Better mobile layout */}
            <div className="flex items-center space-x-4 sm:space-x-6 w-full sm:w-auto justify-between sm:justify-normal">
              <div className="flex flex-col items-center cursor-pointer hover:text-yellow-200 group">
                <div className="text-lg">👤</div>
                <div className="text-xs font-medium mt-1 hidden sm:block">Login</div>
              </div>
              <div className="flex flex-col items-center cursor-pointer hover:text-yellow-200 group">
                <div className="text-lg">⋯</div>
                <div className="text-xs font-medium mt-1 hidden sm:block">More</div>
              </div>
              <div className="flex flex-col items-center cursor-pointer hover:text-yellow-200 group relative">
                <div className="text-lg">🛒</div>
                <div className="text-xs font-medium mt-1 hidden sm:block">Cart</div>
                <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  3
                </div>
              </div>
            </div>
          </div>
        </div>
    </header>
  )
}