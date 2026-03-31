import { Link } from 'react-router-dom';
import { useState } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center whitespace-nowrap">
        <Link to="/" className="text-2xl font-extrabold font-heading text-gradient">
          Indian Traders
        </Link>
        
        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 items-center">
          <li><Link className="text-gray-900 dark:text-gray-100 font-medium hover:text-indigo-500 transition-colors" to="/">Home</Link></li>
          <li><Link className="text-gray-900 dark:text-gray-100 font-medium hover:text-indigo-500 transition-colors" to="/about">About</Link></li>
          <li><Link className="text-gray-900 dark:text-gray-100 font-medium hover:text-indigo-500 transition-colors" to="/products">Products</Link></li>
          <li><Link className="text-gray-900 dark:text-gray-100 font-medium hover:text-indigo-500 transition-colors" to="/contact">Contact</Link></li>
        </ul>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-gray-900 dark:text-gray-100"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <div className="md:hidden mt-4 pb-4">
          <ul className="flex flex-col gap-4 text-center">
            <li><Link onClick={() => setIsOpen(false)} className="block text-gray-900 dark:text-gray-100 font-medium hover:text-indigo-500 transition-colors" to="/">Home</Link></li>
            <li><Link onClick={() => setIsOpen(false)} className="block text-gray-900 dark:text-gray-100 font-medium hover:text-indigo-500 transition-colors" to="/about">About</Link></li>
            <li><Link onClick={() => setIsOpen(false)} className="block text-gray-900 dark:text-gray-100 font-medium hover:text-indigo-500 transition-colors" to="/products">Products</Link></li>
            <li><Link onClick={() => setIsOpen(false)} className="block text-gray-900 dark:text-gray-100 font-medium hover:text-indigo-500 transition-colors" to="/contact">Contact</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;