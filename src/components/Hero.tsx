import { useState } from 'react';
import heroBg from '../assets/anhnen.jpg';

export default function Hero() {
  const [email, setEmail] = useState('');

  return (
    <section
      id="home"
      className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      ></div>

      {/* Dark luxury overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Gold glow overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.12),transparent_60%)]"></div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">

          <h1 className="text-5xl md:text-6xl font-bold tracking-wide drop-shadow-[0_0_25px_rgba(250,204,21,0.25)]">
  <span className="text-white">Singapore </span>
  <span className="text-yellow-300">Food</span>
</h1>

          <p className="mt-8 text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl mx-auto">
        
            Singaporean food is a vibrant mix of flavors shaped by its multicultural
            roots, especially Chinese, Malay, Indian, and Peranakan influences. It’s
            known for its bold tastes, rich spices, and perfect balance of sweet, salty,
            sour, and spicy. From street food at hawker centres to modern dining,
            dishes like Hainanese Chicken Rice, Laksa, and Chilli Crab showcase the
            country’s unique culinary identity. Singapore’s food culture is not just
            about eating—it’s a key part of daily life and social connection. 🍜🔥
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-10 text-center">
            <div>
              <div className="text-3xl font-bold text-yellow-300">100+</div>
              <div className="text-gray-300">Foods</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-300">50+</div>
              <div className="text-gray-300">Locations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-300">5000+</div>
              <div className="text-gray-300">Satisfied Clients</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}