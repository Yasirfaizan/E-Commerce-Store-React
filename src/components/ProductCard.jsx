import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Eye, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { formatUSDtoPKR } from '../utils/currency';

const DISCOUNT_PERCENTAGE = 30;

const calculateDiscountedPrice = (originalPrice) => {
  const discount = (originalPrice * DISCOUNT_PERCENTAGE) / 100;
  return originalPrice - discount;
};

const ProductCard = ({ product }) => {
  const { id, title, price, image, category } = product;
  const { addToCart } = useCart();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const discountedPrice = calculateDiscountedPrice(price);
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="bg-linear-to-br from-white to-gray-50 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group hover:-translate-y-1">
      {/* Product Image */}
      <div className="relative overflow-hidden bg-linear-to-br from-gray-100 to-white">
        {/* Discount Badge */}
        <div className="absolute top-2 left-2 z-10 flex gap-2">
          <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
            <Tag className="w-3 h-3" />
            -{DISCOUNT_PERCENTAGE}%
          </div>
        </div>
        <img
          src={image || 'https://via.placeholder.com/300x300?text=No+Image'}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-all duration-700 ease-out"
        />
        <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (isFavorite(id)) removeFavorite(id); else addFavorite(product);
            }}
            className="bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors"
          >
            <Heart className={`w-4 h-4 ${isFavorite(id) ? 'text-red-500' : 'text-gray-600'}`} />
          </button>
          <button className="bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors">
            <Eye className="w-4 h-4 text-gray-600" />
          </button>
        </div>
        {/* category badge removed to keep card clean (wallpaper & discount badge already present) */}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        
        <div className="flex items-end gap-2 mb-3">
          <span className="text-2xl font-bold text-red-500">
            {formatUSDtoPKR(discountedPrice)}
          </span>
          <span className="text-gray-500 line-through text-sm">
            {formatUSDtoPKR(price)}
          </span>
          <span className="text-green-600 text-sm ml-auto">
            Save {formatUSDtoPKR(price - discountedPrice)}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/product/${id}`)}
            className="flex-1 bg-linear-to-r from-cyan-500 to-violet-600 hover:from-violet-600 hover:to-cyan-500 text-white py-2 px-4 rounded-lg text-center font-medium transition-all duration-500 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
          >
            <Eye className="w-4 h-4" />
            View Details
          </button>
          <button 
            onClick={handleAddToCart}
            className="bg-linear-to-r from-pink-500 to-amber-500 hover:from-amber-500 hover:to-pink-500 text-white py-2 px-4 rounded-lg transition-all duration-500 flex items-center justify-center shadow-lg hover:shadow-xl"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
