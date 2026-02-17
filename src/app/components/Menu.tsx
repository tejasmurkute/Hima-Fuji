import { motion } from 'motion/react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import startersImage from '../../assets/4e4514eddf904d31e5e56f8c53cc74831ba7811c.png';
import mainsImage from '../../assets/e43a747efbf0503150638c4f5eaf5efed74d6457.png';
import sidesImage from '../../assets/6aab7c7a963028c79a44506d601e76d29a3abbe1.png';
import drinksImage from '../../assets/8b9903e9bbaf98f97db302a6c6967299f55062b3.png';
import soupsImage from '../../assets/a304215880e80e5d893a40ba7df37b5bceeaf560.png';

export function Menu() {
  const [activeCategory, setActiveCategory] = useState('starters');

  const categories = [
    { id: 'starters', name: 'Starters', image: startersImage },
    { id: 'mains', name: 'Main Courses', image: mainsImage },
    { id: 'soups', name: 'Soups', image: soupsImage },
    { id: 'sides', name: 'Sides', image: sidesImage },
    { id: 'drinks', name: 'Hot Drinks', image: drinksImage },
  ];

  const menuData = {
    starters: [
      { name: 'Vegetable Gyoza', desc: 'Grilled Japanese dumplings, five pieces', price: '£4.99' },
      { name: 'Chicken Gyoza', desc: 'Grilled Japanese dumplings, five pieces', price: '£5.99' },
      { name: 'Pork Gyoza', desc: 'Grilled Japanese dumplings, five pieces', price: '£4.99' },
      { name: 'Prawn Gyoza', desc: 'Grilled Japanese dumplings, five pieces', price: '£6.99' },
      { name: 'Steamed Chicken Momo', desc: 'Traditional Bhutanese dumplings, five pieces', price: '£6.99' },
      { name: 'Steamed Lamb Momo', desc: 'Traditional Bhutanese dumplings, five pieces', price: '£6.99' },
      { name: 'Japanese Seaweed Salad', desc: 'Fresh and nutritious', price: '£4.99' },
      { name: 'Edamame', desc: 'Steamed soybeans with sea salt', price: '£3.99' },
      { name: 'Chicken Wings', desc: 'Deep fried, five pieces', price: '£7.99' },
      { name: 'Takoyaki', desc: 'Octopus balls with savory sauce', price: '£6.99' },
      { name: 'Ama\'s Breakfast', desc: 'Masala omelette with masala, daal or chana served with parathas and hot tea', price: '£9.99' },
      { name: 'Paneer Pakora', desc: 'Crispy fried cottage cheese fritters', price: '£6.99' },
      { name: 'Samosa', desc: 'Classic Indian pastry', price: '£6.99' },
      { name: 'Aloo Chaat', desc: 'Spiced potato snack', price: '£6.99' },
    ],
    mains: [
      { name: 'Japanese Chicken Katsu Curry', desc: 'Choose rice or udon noodles (£1 extra to add tomago egg)', price: '£9.99' },
      { name: 'Japanese Pork Katsu Curry', desc: 'Choose rice or udon noodles (£1 extra to add tomago egg)', price: '£9.99' },
      { name: 'Japanese King Prawn Katsu Curry', desc: 'Choose rice or udon noodles (£1 extra to add tomago egg)', price: '£10.99' },
      { name: 'Unagi Don', desc: 'Steamed rice, grilled unagi fillets', price: '£12.99' },
      { name: 'Bhutanese Siku Paa', desc: 'Air dried pork with chillies, garlic, ginger and onions', price: '£11.99' },
      { name: 'Bhutanese Shakam Paa', desc: 'Air dried beef with chillies, garlic, ginger and onions', price: '£11.99' },
      { name: 'Bhutanese Beef Bathup', desc: 'Air dried beef with hand made noodles, ginger, garlic, onions, chillies, tomato and spring onion', price: '£10.99' },
      { name: 'Bhutanese Chicken Curry', desc: 'Chicken with spices, onions, ginger, garlic, tomato and yoghurt', price: '£10.99' },
      { name: 'Bhutanese Lamb Curry', desc: 'Lamb with ginger, garlic, tomato and spices', price: '£12.99' },
      { name: 'Butter Chicken (Murgh Makhani)', desc: 'Tender chicken cooked in a rich creamy tomato, butter sauce and mildly spiced', price: '£12.95' },
      { name: 'Chicken Biryani', desc: 'Fragrant basmati rice cooked with tender marinated chicken, aromatic spices and herbs', price: '£14.49' },
      { name: 'Chapati with Dham Aloo', desc: 'Soft whole wheat chapati served with tender baby potatoes simmered in a rich spiced gravy', price: '£9.99' },
    ],
    soups: [
      { name: 'Japanese Miso Soup', desc: 'Traditional fermented soybean soup', price: '£2.99' },
      { name: 'Bhutanese Jaju (Spinach Soup)', desc: 'Spinach with chillies, garlic, tomato, onions and milk', price: '£2.99' },
    ],
    sides: [
      { name: 'Boiled Rice', desc: 'Perfectly steamed rice', price: '£2.99' },
      { name: 'Red Rice', desc: 'Nutty Bhutanese red rice', price: '£2.99' },
      { name: 'Egg Fried Rice', desc: 'Classic Asian style', price: '£4.99' },
      { name: 'French Fries', desc: 'Crispy golden fries', price: '£2.99' },
      { name: 'Alu Paratha', desc: 'Potato-stuffed flatbread', price: '£2.99' },
      { name: 'Bhutanese Ezsay', desc: 'Traditional Bhutanese chili sauce', price: '£2.99' },
      { name: 'Aloo Paratha', desc: 'Soft flaky paratha filled with spiced mashed potatoes and cooked with butter', price: '£2.90' },
      { name: 'Chana Masala', desc: 'Chickpeas simmered in a tangy spiced tomato and onion gravy', price: '£2.90' },
      { name: 'Masala Dosa', desc: 'Crispy dosa filled with spicy sprouts lentils, topped with tangy curry and fresh coriander', price: '£4.50' },
    ],
    drinks: [
      { name: 'Bhutanese Milk Tea', desc: 'Creamy traditional tea', price: '£2.99' },
      { name: 'Masala Tea', desc: 'Spiced Indian chai', price: '£3.99' },
      { name: 'Bhutanese Salt Butter Tea', desc: 'Unique Himalayan specialty', price: '£3.99' },
      { name: 'Lemon Honey Tea', desc: 'Refreshing and soothing', price: '£2.99' },
      { name: 'Japanese Green Tea', desc: 'Premium quality green tea', price: '£2.99' },
    ],
  };

  return (
    <section id="menu" className="py-16 bg-gradient-to-b from-amber-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="text-amber-600 text-sm tracking-[0.3em] uppercase mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Culinary Excellence
          </div>
          <h2 
            className="text-5xl md:text-7xl mb-6 text-gray-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Our Menu
          </h2>
          <div className="w-24 h-0.5 bg-amber-600 mx-auto mb-8"></div>
          <p 
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Discover our carefully curated selection of authentic Bhutanese and Japanese dishes
          </p>
        </motion.div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setActiveCategory(category.id)}
              className={`relative overflow-hidden rounded-lg h-32 transition-all duration-300 ${
                activeCategory === category.id 
                  ? 'ring-4 ring-amber-600 shadow-xl scale-105' 
                  : 'hover:shadow-lg hover:scale-102'
              }`}
            >
              <ImageWithFallback 
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 transition-all duration-300 ${
                activeCategory === category.id 
                  ? 'bg-gradient-to-t from-amber-900/90 to-amber-900/50' 
                  : 'bg-gradient-to-t from-black/70 to-black/30'
              }`}></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span 
                  className="text-white text-sm md:text-base tracking-wider uppercase text-center px-2"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {category.name}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {menuData[activeCategory as keyof typeof menuData].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-amber-600 hover:border-amber-800 group"
            >
              <div className="flex justify-between items-start mb-3">
                <h4 
                  className="text-lg text-gray-900 group-hover:text-amber-900 transition-colors flex-1 pr-4"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {item.name}
                </h4>
                <span 
                  className="text-xl text-amber-700 flex-shrink-0"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {item.price}
                </span>
              </div>
              <p 
                className="text-sm text-gray-600 leading-relaxed"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Service Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 flex flex-col sm:flex-row gap-6 justify-center"
        >
          <motion.a
            href="https://wa.me/447769769052?text=Hi%2C%20I%E2%80%99d%20like%20to%20place%20a%20takeaway%20order%20for%20pickup.%20Please%20let%20me%20know%20if%20you%E2%80%99re%20accepting%20orders%20right%20now."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl tracking-wider uppercase text-sm text-center"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Order Takeaway via WhatsApp
          </motion.a>
          <motion.a
            href="https://docs.google.com/forms/d/e/1FAIpQLSeWWYd80FnUElx_XgBcFRInVI9zrLGC4grB_p5p9FLcwcccxg/viewform"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-800 hover:bg-gray-900 text-white px-10 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl tracking-wider uppercase text-sm text-center"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Reserve for Dine-In
          </motion.a>
        </motion.div>

        {/* Allergy Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 text-center text-sm text-gray-600 max-w-3xl mx-auto bg-amber-50/50 p-6 rounded-lg"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          <p className="mb-2">🌰 <strong>Allergy Information:</strong> Do you have any allergies? Please feel free to ask our staff which items are suitable before you order.</p>
          <p>Please note - we cannot guarantee our dishes are nut free, due to nuts being present in our preparation areas.</p>
        </motion.div>
      </div>
    </section>
  );
}
