import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export function Contact() {
  return (
    <section id="contact" className="py-16 bg-gradient-to-b from-amber-50/30 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="text-amber-600 text-sm tracking-[0.3em] uppercase mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Get In Touch
          </div>
          <h2 
            className="text-5xl md:text-7xl mb-6 text-gray-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Visit Us
          </h2>
          <div className="w-24 h-0.5 bg-amber-600 mx-auto mb-8"></div>
          <p 
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            We look forward to serving you
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            {[
              { icon: MapPin, title: 'Location', content: '61 Lawrence St, York YO10 3BU, \nUnited Kingdom' },
              { icon: Clock, title: 'Opening Hours', content: 'Wednesday: 10:00 AM - 10:00 PM\nThursday: 10:00 AM - 10:00 PM\nFriday: 10:00 AM - 10:00 PM\nSaturday: 10:00 AM - 10:00 PM\nSunday: 10:00 AM - 10:00 PM\nMonday: 10:00 AM - 10:00 PM\nTuesday: Closed' },
              { icon: Phone, title: 'Phone', content: '+44 7769 769052' },
              { icon: Mail, title: 'Email', content: 'eathimafuji@gmail.com' },
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-6 group">
                <div className="bg-amber-600 text-white p-4 rounded-none group-hover:bg-amber-700 transition-colors duration-300 flex-shrink-0">
                  <item.icon size={28} />
                </div>
                <div>
                  <h3 
                    className="text-2xl mb-3 text-gray-900"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {item.title}
                  </h3>
                  <p 
                    className="text-gray-900 whitespace-pre-line leading-relaxed"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {item.content}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-4 rounded-none shadow-2xl border-t-4 border-amber-600 h-full"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2347.567891234567!2d-1.0872!3d53.9583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDU3JzI5LjkiTiAxwrAwNScxMy45Ilc!5e0!3m2!1sen!2suk!4v1234567890123!5m2!1sen!2suk"
              width="100%"
              height="600"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hima-Fuji Restaurant Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
