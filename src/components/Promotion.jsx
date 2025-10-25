import { useProducts } from '../hooks/useProducts';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatUSDtoPKR } from '../utils/currency';

const Promotion = () => {
  const { products } = useProducts();
  const DISCOUNT_PERCENTAGE = 30;

  const calculateDiscountedPrice = (originalPrice) => {
    const discount = (originalPrice * DISCOUNT_PERCENTAGE) / 100;
    return originalPrice - discount;
  };

  // Get first 4 products for promotion
  const promotedProducts = products?.slice(0, 4) || [];

  return (
    <div className="bg-linear-to-b from-gray-50 to-white py-16">
      {/* Promotion Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-6">
            <span className="bg-linear-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">30% OFF</span>
            <br />
            <span className="text-4xl text-gray-800">On All Products</span>
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Exclusive discount on our entire collection. Limited time offer!
          </p>
        </div>

        {/* Promoted Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {promotedProducts.map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              className="group bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative">
                <div className="absolute top-2 left-2 z-10">
                  <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    -{DISCOUNT_PERCENTAGE}%
                  </div>
                </div>
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-contain mb-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
                  {product.title}
                </h3>
                <div className="flex items-end gap-2">
                  <span className="text-2xl font-bold text-red-500">
                    {formatUSDtoPKR(calculateDiscountedPrice(product.price))}
                  </span>
                  <span className="text-gray-500 line-through text-sm">
                    {formatUSDtoPKR(product.price)}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="text-sm text-green-600 font-semibold">
                    Save {formatUSDtoPKR(product.price * DISCOUNT_PERCENTAGE / 100)}
                  </span>
                </div>
                <div className="text-blue-600 group-hover:translate-x-1 transition-transform duration-300">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-linear-to-r from-cyan-500 to-violet-600 hover:from-violet-600 hover:to-cyan-500 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            View All Deals
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Promotion;