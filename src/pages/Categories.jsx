import { Link } from 'react-router-dom';
import { useCategories } from '../hooks/useProducts';
import { ArrowRight, Sparkles, Clock, Zap, TrendingUp } from 'lucide-react';

// Category card backgrounds and icons
const CATEGORY_STYLES = {
  "men's clothing": {
    bg: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    gradient: 'from-blue-600 to-indigo-600',
    icon: '👔'
  },
  "women's clothing": {
    bg: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    gradient: 'from-pink-600 to-rose-600',
    icon: '👗'
  },
  'electronics': {
    bg: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&q=80',
    gradient: 'from-cyan-600 to-blue-600',
    icon: '🔌'
  },
  'jewelery': {
    bg: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    gradient: 'from-amber-600 to-yellow-600',
    icon: '💍'
  }
};

const ADDITIONAL_CATEGORIES = [
  {
    id: 'special-1',
    name: 'Premium Collection',
    icon: <Sparkles className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    description: 'Explore our exclusive premium products',
    gradient: 'from-violet-600 to-purple-600'
  },
  {
    id: 'special-2',
    name: 'Seasonal Specials',
    icon: <Clock className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    description: 'Limited time seasonal offers and collections',
    gradient: 'from-emerald-600 to-teal-600'
  },
  {
    id: 'special-3',
    name: 'New Arrivals',
    icon: <Zap className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80',
    description: 'Check out our latest products',
    gradient: 'from-orange-600 to-red-600'
  },
  {
    id: 'special-4',
    name: 'Trending Now',
    icon: <TrendingUp className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
    description: 'Most popular items this season',
    gradient: 'from-sky-600 to-blue-600'
  }
];

const Categories = () => {
  const { categories, loading, error } = useCategories();
  
  // Merge API categories with additional ones
  const allCategories = Array.isArray(categories) 
    ? [...categories, ...ADDITIONAL_CATEGORIES]
    : ADDITIONAL_CATEGORIES;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="text-center">
          <div className="text-red-600 text-lg font-semibold mb-4">
            Error loading categories
          </div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Product Categories
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse products by category to find exactly what you're looking for
          </p>
        </div>

        {allCategories.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allCategories.map((category, index) => {
              const placeholder = 'https://via.placeholder.com/800x600?text=Category+Wallpaper';

              // category may be a string (from API) or an object (our additional items)
              const isString = typeof category === 'string' || category instanceof String;
              const name = isString ? category : category?.name || `Category ${index + 1}`;
              const id = isString ? name.replace(/\s+/g, '-').toLowerCase() : category?.id ?? `category-${index}`;

              // choose image: prefer category.image (if object), then CATEGORY_STYLES mapping, then placeholder
              let imageSrc = placeholder;
              if (!isString && category?.image) {
                if (typeof category.image === 'string') imageSrc = category.image;
                else if (Array.isArray(category.image) && category.image[0]) imageSrc = category.image[0];
                else if (category.image.url) imageSrc = category.image.url;
              } else {
                const style = CATEGORY_STYLES[String(name).toLowerCase()] || {};
                if (style.bg) imageSrc = style.bg;
              }

              const description = !isString && category?.description ? category.description : `Explore our ${String(name).toLowerCase()} collection`;

              return (
                <Link
                  key={id}
                  to={`/category/${encodeURIComponent(id)}`}
                  className="group relative h-72 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-transform duration-300 transform hover:-translate-y-1"
                >
                  {/* Wallpaper background */}
                  <div className="absolute inset-0">
                    <img
                      src={imageSrc}
                      alt={`${name} wallpaper`}
                      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = placeholder; }}
                      className="w-full h-full object-cover brightness-90 group-hover:brightness-95 transition-all duration-300"
                    />

                    {/* Gradient overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                  </div>

                  {/* Card content */}
                  <div className="relative z-10 h-full p-6 flex flex-col justify-between text-white">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-2xl">
                          { (CATEGORY_STYLES[String(name).toLowerCase()]?.icon) || '🛍️' }
                        </div>
                        <h3 className="text-2xl font-bold leading-tight">{name}</h3>
                      </div>
                      <p className="text-sm text-white/85 max-w-sm">{description}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white/90">Explore Collection</span>
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-600 text-lg font-semibold mb-4">
              No categories found
            </div>
            <p className="text-gray-500">
              Check back later for new categories!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;
