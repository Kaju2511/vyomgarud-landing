import React from "react";

export default function Capabilities() {
  const products = [
    { name: "Reconnaissance Drones", description: "High-resolution aerial surveillance drones.", icon: "🛰️" },
    { name: "Combat UAVs", description: "Autonomous and remotely operated combat drones.", icon: "⚔️" },
    { name: "Cargo Drones", description: "Heavy-lift drones for essential supply transport.", icon: "📦" },
    { name: "AI Navigation", description: "AI-powered navigation and decision-making.", icon: "🤖" },
  ];

  return (
    <section
      id="capabilities"
      className="min-h-screen flex flex-col items-center justify-center bg-gray-800 px-6 md:px-20 text-center pt-24 md:pt-30 scroll-mt-40"
    >
      <h1 className="text-5xl md:text-6xl font-bold mb-8 text-orange-500">
        Our Capabilities
      </h1>
      <p className="text-gray-300 text-lg md:text-xl max-w-3xl mb-12">
        VyomGarud offers a wide range of UAV solutions designed for modern defense operations.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl w-full">
        {products.map((p, i) => (
          <div key={i} className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-105 transition transform cursor-pointer">
            <div className="text-4xl mb-4">{p.icon}</div>
            <h3 className="text-2xl font-bold mb-2 text-orange-500">{p.name}</h3>
            <p className="text-gray-300">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
