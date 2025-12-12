
export default function Footer() {

  return (
      <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-white pt-10 pb-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="font-bold text-xl mb-6 flex items-center">
                <div className="bg-white text-blue-600 w-8 h-8 rounded-lg flex items-center justify-center font-black mr-2">S</div>
                MyShop
              </div>
              <div className="text-gray-400 text-sm mb-6">
                India's leading online shopping destination for latest fashion, electronics, home essentials and more.
              </div>
              <div className="flex space-x-4">
                {['📘', '🐦', '📷', '▶️'].map((icon, i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center cursor-pointer hover:bg-gray-600">
                    {icon}
                  </div>
                ))}
              </div>
            </div>
            
            {['ABOUT', 'HELP', 'POLICY', 'CONTACT'].map((section, i) => (
              <div key={i}>
                <div className="font-bold text-lg mb-6 border-l-4 border-yellow-400 pl-3">{section}</div>
                <div className="space-y-3 text-gray-400 text-sm">
                  {['Contact Us', 'About Us', 'Careers', 'Stories'].map((item, j) => (
                    <div key={j} className="cursor-pointer hover:text-white hover:pl-2 transition-all">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-700 mt-10 pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <div className="text-gray-400 text-sm mb-4 sm:mb-0">
                © 2025 MyShop.com. All rights reserved.
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="text-gray-400 text-sm cursor-pointer hover:text-white">Privacy Policy</div>
                <div className="text-gray-400 text-sm cursor-pointer hover:text-white">Terms of Service</div>
                <div className="text-gray-400 text-sm cursor-pointer hover:text-white">Cookie Policy</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
  )
}