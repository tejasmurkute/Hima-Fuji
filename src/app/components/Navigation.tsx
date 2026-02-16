import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          
          const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
          const scrolled = (window.scrollY / windowHeight) * 100;
          setScrollProgress(scrolled);
          
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200/30">
        <div 
          className="h-full bg-gradient-to-r from-amber-500 to-amber-700"
          style={{ 
            width: `${scrollProgress}%`,
            transition: 'width 0.1s ease-out'
          }}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <span 
              className={`text-3xl transition-colors duration-300 ${
                isScrolled ? 'text-amber-900' : 'text-white'
              }`}
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Hima-Fuji
            </span>
            <a 
              href="https://maps.app.goo.gl/sGb8AtQcZE5HSRtj8"
              target="_blank"
              rel="noopener noreferrer"
              className={`ml-3 text-xs tracking-widest uppercase transition-colors duration-300 hover:underline ${
                isScrolled ? 'text-gray-600' : 'text-white/80'
              }`}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              York
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-10">
            {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm tracking-wider uppercase transition-all duration-300 relative group ${
                  isScrolled 
                    ? 'text-gray-700 hover:text-amber-900' 
                    : 'text-white hover:text-amber-200'
                }`}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-600 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`transition-colors duration-300 ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200">
          <div className="px-4 pt-4 pb-6 space-y-3">
            {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-amber-50 hover:text-amber-900 rounded-lg transition-all duration-300 tracking-wider uppercase text-sm"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
