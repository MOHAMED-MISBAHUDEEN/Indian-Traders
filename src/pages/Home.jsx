import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="flex-1 max-w-7xl mx-auto w-full px-6 pt-32 pb-16 animate-[fadeIn_0.5s_ease-out]">
      <div className="min-h-[calc(100vh-200px)] flex flex-col justify-center items-center text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 text-gradient animate-float">
          Premium AAC Blocks
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mb-10">
          Build the future with the best quality construction materials. Lightweight, durable, and structurally superior.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link to="/products" className="btn btn-primary text-lg w-full sm:w-auto">
            View Products
          </Link>
          <Link to="/contact" className="btn btn-outline text-lg w-full sm:w-auto">
            Get a Quote
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;