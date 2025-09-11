import React from 'react';
import { motion } from 'framer-motion';

// Importing local images
import CEOImg from '../assets/CEO.jpeg';
import DesignerImg from '../assets/Designer.jpeg';
import AboutImg from '../assets/about.jpeg';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate=useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4">
          {/* Optional header content */}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16">
        <div className="absolute inset-0 bg-pink-100 opacity-20"></div>
        <div className="container mx-auto px-6 md:px-24 relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl font-bold text-pink-600">Paradise IN Love</h1>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
                Our <span className="text-pink-500">Love Story</span>
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Paradise IN Love was born from a passion for fashion and a desire to make every woman feel beautiful, confident, and loved.
              </p>
              <button onClick={()=>navigate('/shopnow')} className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
                Shop Our Collection
              </button>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80 bg-pink-200 rounded-full overflow-hidden shadow-xl flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-pink-300 opacity-70"></div>
                <div className="absolute inset-4 border-2 border-white rounded-full"></div>
                <img 
                  src={AboutImg} 
                  alt="Product"
                  className="relative z-10 w-48 h-48 md:w-64 md:h-64 object-cover rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <div className="w-20 h-1 bg-pink-500 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition duration-300">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">Passion for Fashion</h3>
              <p className="text-gray-600 text-center">
                We curate the most beautiful dresses that make you feel special for every occasion.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition duration-300">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">Quality Assurance</h3>
              <p className="text-gray-600 text-center">
                Every dress is carefully selected for quality, comfort, and style to ensure your satisfaction.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition duration-300">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">Easy Shopping</h3>
              <p className="text-gray-600 text-center">
                Our app provides a seamless shopping experience with secure payments and fast delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

     
      {/* Meet the Team */}
      <section className="py-20 bg-gradient-to-b from-[#FFF5F7] to-[#FFE4E9]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800">
              Meet Our <span className="text-pink-500">Team</span>
            </h2>
            <div className="mt-3 w-24 h-1 bg-pink-500 mx-auto rounded"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                name: 'Siddharth Tikone',
                role: 'Founder & CEO',
                img: CEOImg,
                desc: 'Fashion enthusiast with 10+ years of experience, dedicated to creating styles that inspire confidence.',
              },
              {
                name: ' Lima Shaikh',
                role: 'Lead Designer',
                img: DesignerImg,
                desc: 'Creative visionary who ensures every design meets our high standards of beauty and comfort.',
              },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 text-center"
              >
                <div className="relative w-40 h-40 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-300 to-pink-500"></div>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="relative z-10 w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{member.name}</h3>
                <p className="text-pink-500 text-lg">{member.role}</p>
                <p className="mt-4 text-gray-600">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
          
        
    </div>
  );
};

export default About;