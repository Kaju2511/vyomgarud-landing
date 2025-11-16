import React from "react";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center bg-gray-900 px-6 md:px-20 text-center pt-24 md:pt-30 scroll-mt-32"
    >
      <h1 className="text-5xl md:text-6xl font-bold mb-6 text-orange-500">
        About VyomGarud
      </h1>

      <p className="text-lg md:text-xl text-gray-300 max-w-3xl mb-6">
        VyomGarud is a cutting-edge UAV company specializing in military-grade drone systems.
        Our mission is to deliver <span className="text-white font-semibold">precision, reliability, and advanced autonomy</span>
        to modern defense operations worldwide.
      </p>

      <p className="text-gray-400 max-w-3xl mb-10">
        From intelligent reconnaissance drones to fully autonomous combat UAVs, 
        we innovate with <span className="text-white font-semibold">AI-powered technology</span> and <span className="text-white font-semibold">state-of-the-art engineering</span> 
        to redefine aerial defense.
      </p>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transition transform">
          <h3 className="text-xl font-bold mb-2 text-orange-500">High Precision</h3>
          <p className="text-gray-300">Cutting-edge sensors and controls for pinpoint accuracy in any mission.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transition transform">
          <h3 className="text-xl font-bold mb-2 text-orange-500">Advanced Autonomy</h3>
          <p className="text-gray-300">AI-powered navigation and decision-making for fully autonomous operations.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transition transform">
          <h3 className="text-xl font-bold mb-2 text-orange-500">Global Reliability</h3>
          <p className="text-gray-300">Engineered for maximum uptime and resilience in all environments.</p>
        </div>
      </div>
    </section>
  );
}
