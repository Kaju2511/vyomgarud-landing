import React from 'react';

const products = [
  { title: 'Recon Drone', description: 'High-speed aerial surveillance drone.' },
  { title: 'Cargo UAV', description: 'Autonomous cargo delivery system.' },
  { title: 'Defense Drone', description: 'Military-grade UAV with advanced sensors.' },
  { title: 'Mapping Drone', description: 'High-precision terrain mapping UAV.' },
];

const Products = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Capabilities</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, idx) => (
          <div key={idx} className="bg-gray-800 p-6 rounded-lg hover:scale-105 transition transform duration-300">
            <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
            <p className="text-gray-300">{product.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
