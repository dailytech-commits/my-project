import bg from '../assets/anhnen3.jpg';

export default function AboutSection() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative max-w-6xl mx-auto text-center">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
          BECOME
          <span className="block text-yellow-400 mt-2">
            OUR MODEL
          </span>
        </h2>

        {/* Divider luxury */}
        <div className="w-24 h-[2px] bg-gradient-to-r from-yellow-300 to-yellow-500 mx-auto mb-8"></div>

        {/* Description */}
        <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
If you are a woman who is at least 5 feet 3 inches tall and believe you have what it takes to be a model, 
email us a headshot and a full-length photo along with all of your requirements.        </p>

        {/* 3 highlight */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="p-6 border border-yellow-500/20 rounded-xl bg-black/40 backdrop-blur-sm hover:border-yellow-400/40 transition">
            <h3 className="text-xl font-semibold text-yellow-300 mb-2">
              ELEGANT
            </h3>
            <p className="text-gray-400 text-sm">
              Gracefully designed spaces that inspire comfort and style.
            </p>
          </div>

          <div className="p-6 border border-yellow-500/20 rounded-xl bg-black/40 backdrop-blur-sm hover:border-yellow-400/40 transition">
            <h3 className="text-xl font-semibold text-yellow-300 mb-2">
              PREMIUM
            </h3>
            <p className="text-gray-400 text-sm">
            Exceptional quality and service crafted for your perfect stay            </p>
          </div>

          <div className="p-6 border border-yellow-500/20 rounded-xl bg-black/40 backdrop-blur-sm hover:border-yellow-400/40 transition">
            <h3 className="text-xl font-semibold text-yellow-300 mb-2">
              EXCLUSIVE
            </h3>
            <p className="text-gray-400 text-sm">
              Private experiences tailored for those who expect more
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}