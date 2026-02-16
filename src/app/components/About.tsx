import { Clock, MapPin, Users } from 'lucide-react';
import { motion } from 'motion/react';
import aboutImage from '../../assets/99624d401a5bd540bcba4f8b9bc4a91c05e6ab38.png';

export function About() {
  return (
    <section id="about" className="py-16 bg-gradient-to-b from-white to-amber-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="text-amber-600 text-sm tracking-[0.3em] uppercase mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Our Story
          </div>
          <h2 
            className="text-5xl md:text-7xl mb-6 text-gray-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Welcome to Hima-Fuji
          </h2>
          <div className="w-24 h-0.5 bg-amber-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-amber-200 to-amber-400 opacity-20 blur-2xl"></div>
            <img 
              src={aboutImage}
              alt="Hima-Fuji signature dish"
              className="rounded-none shadow-2xl relative z-10 w-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <p 
              className="text-lg md:text-xl text-gray-700 leading-relaxed"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              At Hima-Fuji, we bring the authentic flavors of Bhutan & Japan to the heart of York. Our restaurant combines traditional Bhutanese & Japanese culinary techniques with the freshest local ingredients to create an unforgettable dining experience.
            </p>
            <p 
              className="text-lg md:text-xl text-gray-700 leading-relaxed"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Whether you're enjoying our carefully Crafted Bhutanese lamb curry, savoring our warm Japnese miso soup, or exploring our diverse menu of Bhutanese & Japanese specialties, every dish is prepared with passion and precision.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-amber-200">
              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-amber-100 group-hover:bg-amber-600 transition-all duration-300">
                  <Users className="text-amber-600 group-hover:text-white transition-colors duration-300" size={28} />
                </div>
                <h3 
                  className="mb-2 text-lg"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Family Friendly
                </h3>
                <p className="text-sm text-gray-600" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  Welcoming atmosphere for all ages
                </p>
              </div>
              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-amber-100 group-hover:bg-amber-600 transition-all duration-300">
                  <Clock className="text-amber-600 group-hover:text-white transition-colors duration-300" size={28} />
                </div>
                <h3 
                  className="mb-2 text-lg"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Open Daily
                </h3>
                <p className="text-sm text-gray-600" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  Lunch & Dinner service
                </p>
              </div>
              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-amber-100 group-hover:bg-amber-600 transition-all duration-300">
                  <MapPin className="text-amber-600 group-hover:text-white transition-colors duration-300" size={28} />
                </div>
                <h3 
                  className="mb-2 text-lg"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  York Location
                </h3>
                <p className="text-sm text-gray-600" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  Easy to find and visit
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
