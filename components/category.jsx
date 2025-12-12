'use client';
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// ... your component code

const CategoryCarousel = ({categories}) => {
  const [showLeftButton, setShowLeftButton] = useState(false);
  const [showRightButton, setShowRightButton] = useState(true);
  const scrollContainerRef = useRef(null);

  const checkScrollPosition = () => {
    if (!scrollContainerRef.current) return;
    
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    
    // Show/hide left button
    setShowLeftButton(scrollLeft > 0);
    
    // Show/hide right button
    const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 1; // -1 for rounding errors
    setShowRightButton(!isAtEnd);
  };

  useEffect(() => {
    checkScrollPosition();
    // Add resize listener
    window.addEventListener('resize', checkScrollPosition);
    return () => window.removeEventListener('resize', checkScrollPosition);
  }, []);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -200,
        behavior: 'smooth'
      });
      setTimeout(checkScrollPosition, 300); // Check after scroll
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 200,
        behavior: 'smooth'
      });
      setTimeout(checkScrollPosition, 300); // Check after scroll
    }
  };

  return (
    <div className="relative">
      {/* Left Navigation Button */}
      {showLeftButton && (
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow-lg p-1.5 sm:p-2 hover:bg-gray-50 transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5 text-gray-700" />
        </button>
      )}

      {/* Scroll Container */}
      <div
        ref={scrollContainerRef}
        onScroll={checkScrollPosition}
        className="flex overflow-x-auto scroll-smooth space-x-6 sm:space-x-8 py-2 px-2 scrollbar-hide"
      >
        {categories.map((category, index) => (
          <div 
            key={index}
            className="flex flex-col items-center cursor-pointer group flex-shrink-0"
          >
            <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center text-2xl mb-2 group-hover:scale-110 transition-transform duration-200 shadow-md`}>
              {category.icon}
            </div>
            <div className="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors text-center whitespace-nowrap">
              {category.name}
            </div>
          </div>
        ))}
      </div>

      {/* Right Navigation Button */}
      {showRightButton && (
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow-lg p-1.5 sm:p-2 hover:bg-gray-50 transition-colors"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5 text-gray-700" />
        </button>
      )}
    </div>
  );
};

export default CategoryCarousel