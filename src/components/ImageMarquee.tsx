import lysa1 from '../assets/lysa1.jpeg';
import lysa2 from '../assets/lysa2.jpeg';
import lysa3 from '../assets/lysa3.jpeg';
import lysa4 from '../assets/lysa4.jpeg';
import lysa5 from '../assets/lysa5.jpeg';
import lysa6 from '../assets/lysa6.jpeg';
import lysa7 from '../assets/lysa7.jpeg';
import bg from '../assets/anhnen4.jpg';

const images = [lysa1, lysa2, lysa3, lysa4, lysa5, lysa6, lysa7];

export default function ImageMarquee() {
  return (
    <section className="relative py-14 overflow-hidden">

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bg})` }}
      ></div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      {/* Gold glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.08),transparent_60%)]"></div>

      <div className="relative overflow-hidden">
        <div
          className="flex gap-6 w-max hover:[animation-play-state:paused]"
          style={{
            animation: 'marqueeScroll 28s linear infinite',
          }}
        >
          {[...images, ...images].map((image, index) => (
            <div
              key={index}
              className="w-[260px] h-[170px] md:w-[320px] md:h-[210px] rounded-2xl overflow-hidden border border-yellow-500/20 bg-black/40 shrink-0 shadow-[0_0_20px_rgba(250,204,21,0.08)]"
            >
              <img
                src={image}
                alt={`food-${index}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}