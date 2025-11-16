import React from "react";

export default function Highlights() {
  const features = [
    {
      title: "Precision Engineering",
      description: "Every drone is built with exacting standards for unmatched accuracy.",
      icon: "🎯",
    },
    {
      title: "Advanced Autonomy",
      description: "AI-powered flight systems enabling fully autonomous operations.",
      icon: "🤖",
    },
    {
      title: "Global Reliability",
      description: "Engineered to perform in any environment with maximum uptime.",
      icon: "🌍",
    },
  ];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-900 px-6 md:px-20 text-center">
      <h1 className="text-5xl md:text-6xl font-bold mb-8 text-orange-500">
        Highlights
      </h1>
      <p className="text-gray-300 text-lg md:text-xl max-w-3xl mb-12">
        VyomGarud stands out with unmatched technology, reliability, and precision in UAV systems.
      </p>

      {/* Feature Bullets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transition transform cursor-pointer"
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-2xl font-bold mb-2 text-orange-500">{feature.title}</h3>
            <p className="text-gray-300">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
