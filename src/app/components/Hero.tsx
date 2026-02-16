import { motion } from 'motion/react';
import heroImage from '../../assets/60aa2ee0fe76848f44f903f30cde62db605f7401.png';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover scale-105"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundPosition: 'center 30%',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="mb-4 text-amber-400 text-sm tracking-[0.3em] uppercase" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Authentic Bhutanese & Japanese Restaurant
          </div>
          <h1 
            className="text-7xl md:text-8xl lg:text-9xl mb-6 tracking-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Hima-Fuji
          </h1>
          <div className="w-24 h-0.5 bg-amber-400 mx-auto mb-8"></div>
          <p 
            className="text-xl md:text-2xl mb-4 text-gray-200 tracking-wide"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Where Tradition Meets Perfection
          </p>
          <p 
            className="text-base md:text-lg mb-12 text-gray-300 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Experience the art of Bhutanese & Japanese culinary excellence in the heart of York
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('menu')}
              className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded-none transition-all duration-300 shadow-xl hover:shadow-2xl tracking-wider uppercase text-sm border border-amber-500"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Explore Menu
            </motion.button>
            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSeWWYd80FnUElx_XgBcFRInVI9zrLGC4grB_p5p9FLcwcccxg/viewform"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent hover:bg-white/10 text-white px-10 py-4 rounded-none transition-all duration-300 border-2 border-white tracking-wider uppercase text-sm backdrop-blur-sm inline-block text-center"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Reserve Now
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
