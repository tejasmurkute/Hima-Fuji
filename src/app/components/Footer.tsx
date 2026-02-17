import { Facebook, Instagram, MessageCircle } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    { Icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61584827776017', label: 'Facebook' },
    { Icon: Instagram, href: 'https://www.instagram.com/eathimafuji/', label: 'Instagram' },
    { Icon: MessageCircle, href: 'https://wa.me/447769769052?text=Hi%20I%20would%20like%20a%20takeaway', label: 'WhatsApp' },
  ];

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 
              className="text-4xl mb-6 text-amber-400"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Hima-Fuji
            </h3>
            <p 
              className="text-gray-400 leading-relaxed"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Experience authentic Bhutanese & Japanese cuisine in the heart of York. Every dish tells a story of tradition and excellence.
            </p>
          </div>

          <div>
            <h4 
              className="text-xl mb-6 tracking-wider uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Opening Hours
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li 
                className="flex justify-between items-center"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>Monday</span>
                <span className="text-amber-400">10am - 10pm</span>
              </li>
              <li 
                className="flex justify-between items-center"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>Tuesday</span>
                <span className="text-amber-400">Closed</span>
              </li>
              <li 
                className="flex justify-between items-center"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>Wednesday</span>
                <span className="text-amber-400">10am - 10pm</span>
              </li>
              <li 
                className="flex justify-between items-center"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>Thursday</span>
                <span className="text-amber-400">10am - 10pm</span>
              </li>
              <li 
                className="flex justify-between items-center"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>Friday</span>
                <span className="text-amber-400">10am - 10pm</span>
              </li>
              <li 
                className="flex justify-between items-center"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>Saturday</span>
                <span className="text-amber-400">10am - 10pm</span>
              </li>
              <li 
                className="flex justify-between items-center"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>Sunday</span>
                <span className="text-amber-400">10am - 10pm</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 
              className="text-xl mb-6 tracking-wider uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Connect With Us
            </h4>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="bg-gray-800 hover:bg-amber-600 p-4 rounded-none transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.Icon size={22} />
                </a>
              ))}
            </div>
            <p 
              className="text-gray-400 text-sm leading-relaxed mb-6"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Follow us for the latest updates and special offers
            </p>
            <div className="pt-6 border-t border-gray-800">
              <p 
                className="text-amber-400 text-sm"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                📞 +44 7769 769052
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-10 text-center">
          <p 
            className="text-gray-500 text-sm tracking-wider"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            &copy; 2026 Hima-Fuji Restaurant. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
