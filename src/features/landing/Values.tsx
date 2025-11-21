"use client";

export const Values = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        <div className="p-8 border-l-4 border-orange-500 bg-white shadow-sm rounded-r-xl hover:shadow-md transition-shadow">
          <h3 className="text-2xl font-bold mb-3">Health, made simple</h3>
          <p className="text-gray-600 leading-relaxed">We believe in health that’s simple and joyful. Do you?</p>
        </div>

        <div className="p-8 border-l-4 border-blue-500 bg-white shadow-sm rounded-r-xl hover:shadow-md transition-shadow">
          <h3 className="text-2xl font-bold mb-3">Design with purpose</h3>
          <p className="text-gray-600 leading-relaxed">Our purpose is to design easy-to-use tech that delivers measurable results.</p>
        </div>

        <div className="p-8 border-l-4 border-green-500 bg-white shadow-sm rounded-r-xl hover:shadow-md transition-shadow">
          <h3 className="text-2xl font-bold mb-3">100 Million Strong</h3>
          <p className="text-gray-600 leading-relaxed">Our goal is to reach 100M people with our health solutions – sustainably.</p>
        </div>

      </div>
    </section>
  );
};