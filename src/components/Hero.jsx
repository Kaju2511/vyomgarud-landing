import React from "react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-6 md:px-20 pt-24 md:pt-32 scroll-mt-32"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-black/70"></div>
        <img
          src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1400&q=80"
          alt="bg"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 text-left">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">VyomGarud</h1>
          <p className="text-xl md:text-2xl text-gray-300 mt-4">
            Precision UAV Systems <br className="hidden md:block" /> for Modern Defense
          </p>

          <button className="mt-6 px-6 py-3 bg-orange-500 text-black font-semibold rounded-lg hover:brightness-105 transition">
            Explore Our Drones
          </button>
        </div>

        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src="https://pngimg.com/uploads/drone/drone_PNG66.png"
            alt="drone"
            className="w-[260px] md:w-[420px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)] transform md:-translate-y-6"
          />
        </div>
      </div>
    </section>
  );
}
