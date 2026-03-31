function ProductCard({ product }) {
  return (
    <div className="glass p-6 rounded-2xl flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-[var(--shadow-lg)] dark:hover:shadow-2xl">
      <div className="w-full h-48 bg-gradient-to-br from-indigo-500/10 to-fuchsia-400/10 rounded-xl mb-6 flex items-center justify-center text-indigo-500 font-bold overflow-hidden">
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          product.name.split(' ').slice(0, 2).join(' ')
        )}
      </div>

      <div className="flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">{product.name}</h3>
        {product.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{product.description}</p>
        )}

        {/*<div className="mt-auto">
          <p className="text-2xl font-extrabold text-indigo-500 mb-6">₹{product.price}</p>
          <button className="btn btn-primary w-full">Buy Now</button>
        </div>*/}
      </div>
    </div>
  );
}

export default ProductCard;