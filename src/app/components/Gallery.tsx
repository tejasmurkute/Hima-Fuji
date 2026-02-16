import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1764183122524-974ccfb709fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHN1c2hpJTIwcGxhdHRlcnxlbnwxfHx8fDE3NzExMzkxNTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Sushi platter',
    },
    {
      url: 'https://images.unsplash.com/photo-1758945185414-d9e08cb60baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGZvb2QlMjB0ZW1wdXJhfGVufDF8fHx8MTc3MTI0NTY0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Japanese tempura',
    },
    {
      url: 'https://images.unsplash.com/photo-1760428627184-1fda79c8d181?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHJlc3RhdXJhbnQlMjBmYW1pbHklMjBkaW5pbmd8ZW58MXx8fHwxNzcxMjQ1NjQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Restaurant interior',
    },
    {
      url: 'https://images.unsplash.com/photo-1730853906105-65b5293d9d77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvciUyMGVsZWdhbnR8ZW58MXx8fHwxNzcxMjM5Mzg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Elegant interior',
    },
    {
      url: 'https://images.unsplash.com/photo-1763647756796-af9230245bf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHN1c2hpJTIwcGxhdHRlcnxlbnwxfHx8fDE3NzExNTUzNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Fresh sushi',
    },
    {
      url: 'https://images.unsplash.com/photo-1635379511574-bc167ca085c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYW1lbiUyMGJvd2wlMjBqYXBhbmVzZXxlbnwxfHx8fDE3NzEyNDgzMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Authentic ramen',
    },
    {
      url: 'https://images.unsplash.com/photo-1762417582924-42cd08b14283?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZW50byUyMGJveCUyMGphcGFuZXNlfGVufDF8fHx8MTc3MTI1MDc2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Bento box',
    },
    {
      url: 'https://images.unsplash.com/photo-1609183480237-ccbb2d7c5772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXJpeWFraSUyMGNoaWNrZW58ZW58MXx8fHwxNzcxMjUwOTk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Teriyaki dish',
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const scrollLeft = scrollRef.current.scrollLeft;
        const itemWidth = scrollRef.current.scrollWidth / images.length;
        const newIndex = Math.round(scrollLeft / itemWidth);
        setActiveIndex(newIndex);
      }
    };

    const scrollElement = scrollRef.current;
    if (scrollElement) {
      scrollElement.addEventListener('scroll', handleScroll);
      return () => scrollElement.removeEventListener('scroll', handleScroll);
    }
  }, [images.length]);

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const itemWidth = scrollRef.current.scrollWidth / images.length;
      scrollRef.current.scrollTo({
        left: itemWidth * index,
        behavior: 'smooth',
      });
    }
  };

  const handlePrevious = () => {
    if (activeIndex > 0) {
      scrollToIndex(activeIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeIndex < images.length - 1) {
      scrollToIndex(activeIndex + 1);
    }
  };

  return (
    <section id="gallery" className="py-16 bg-gradient-to-b from-white to-amber-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="text-amber-600 text-sm tracking-[0.3em] uppercase mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Visual Journey
          </div>
          <h2 
            className="text-5xl md:text-7xl mb-6 text-gray-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Gallery
          </h2>
          <div className="w-24 h-0.5 bg-amber-600 mx-auto mb-8"></div>
          <p 
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Experience the ambiance and artistry of our cuisine
          </p>
        </motion.div>

        {/* Horizontal Scroll Gallery with Navigation Arrows */}
        <div className="relative">
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8"
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[60vw] lg:w-[50vw] aspect-[4/3] overflow-hidden snap-center cursor-pointer rounded-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                <img 
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20">
                  <p 
                    className="text-2xl capitalize"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {image.alt}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Previous Arrow */}
          <motion.button
            onClick={handlePrevious}
            disabled={activeIndex === 0}
            whileHover={{ scale: 1.15, opacity: 0.9 }}
            whileTap={{ scale: 0.95 }}
            className={`absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/20 hover:bg-amber-600/40 text-white rounded-full p-2 shadow-lg backdrop-blur-md transition-all duration-300 ${
              activeIndex === 0 ? 'opacity-20 cursor-not-allowed' : 'opacity-60'
            }`}
            aria-label="Previous image"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </motion.button>

          {/* Next Arrow */}
          <motion.button
            onClick={handleNext}
            disabled={activeIndex === images.length - 1}
            whileHover={{ scale: 1.15, opacity: 0.9 }}
            whileTap={{ scale: 0.95 }}
            className={`absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/20 hover:bg-amber-600/40 text-white rounded-full p-2 shadow-lg backdrop-blur-md transition-all duration-300 ${
              activeIndex === images.length - 1 ? 'opacity-20 cursor-not-allowed' : 'opacity-60'
            }`}
            aria-label="Next image"
          >
            <ChevronRight size={20} strokeWidth={2.5} />
          </motion.button>

          {/* Image Counter */}
          <div 
            className="text-center mt-6 text-gray-500 text-sm"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {activeIndex + 1} / {images.length}
          </div>

          {/* Swipe Hint */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 2, duration: 1 }}
            className="text-center mt-2 text-gray-400 text-sm"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            ← Swipe to explore →
          </motion.div>
        </div>
      </div>
    </section>
  );
}
