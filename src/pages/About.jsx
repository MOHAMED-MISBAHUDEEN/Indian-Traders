function About() {
  return (
    <div className="flex-1 max-w-7xl mx-auto w-full px-6 pt-32 pb-16 animate-[fadeIn_0.5s_ease-out]">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">About Indian Traders</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Your trusted partner in modern construction materials.
        </p>
      </div>

      <div className="max-w-4xl mx-auto text-lg leading-relaxed">
        <div className="glass p-8 md:p-10 rounded-2xl mb-8">
          <h2 className="text-2xl font-bold text-indigo-500 mb-4">Our Mission</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-8">
            At Indian Traders, we are committed to revolutionizing the construction industry by providing top-quality Autoclaved Aerated Concrete (AAC) blocks. Our mission is to promote sustainable, efficient, and cost-effective building practices across the country.
          </p>

          <h2 className="text-2xl font-bold text-indigo-500 mb-4">Why Choose AAC?</h2>
          <p className="text-gray-700 dark:text-gray-300">
            AAC blocks are lightweight, offer superior thermal insulation, and significantly reduce construction time. By choosing our premium blocks, you're not just building walls; you're building a sustainable future with lower energy costs and superior structural integrity.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;