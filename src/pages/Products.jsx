import ProductCard from '../components/ProductCard';
import img4Inch from '../assets/acc-blocks-4.jpg';
import img6Inch from '../assets/aac block 6.jpg';
import img8Inch from '../assets/aac image.jpg';
import img9Inch from '../assets/image 2.jpg';
import joint from '../assets/Joint Morter.jpeg';

function Products() {
  const products = [
    { id: 1, name: "AAC Block 600x200x100 4 INCH", description: "Standard block for inner partition walls.",image:img4Inch },
    { id: 2, name: "AAC Block 600x200x150 6 INCH", description: "Sturdy block for general wall structuring.",image:img6Inch },
    { id: 3, name: "AAC Block 600x200x200 8 INCH", description: "Thick block designed for external boundary walls.", image: img8Inch },
    { id: 4, name: "AAC Block 600x200x250 9 INCH", description: "Extra height block for faster laying.", image: img9Inch },
    { id: 5, name: "AAC Block Joint Mortar", description: "Block Joint Mortar  is a superior water resistant cement based mortar specially formulated for joining blocks.",image:joint },
  ];

  return (
    <div className="flex-1 max-w-7xl mx-auto w-full px-6 pt-32 pb-16 animate-[fadeIn_0.5s_ease-out]">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Our Products</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Premium quality Autoclaved Aerated Concrete blocks designed to make construction faster, easier, and better.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 py-4">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default Products;