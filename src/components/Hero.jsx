import { ShoppingBag, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="Store Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.828-1.415 1.415L51.8 0h2.827zM5.373 0l-.83.828L5.96 2.243 8.2 0H5.374zM48.97 0l3.657 3.657-1.414 1.414L46.143 0h2.828zM11.03 0L7.372 3.657 8.787 5.07 13.857 0H11.03zm32.284 0L49.8 6.485 48.384 7.9l-7.9-7.9h2.83zM16.686 0L10.2 6.485 11.616 7.9l7.9-7.9h-2.83zM37.656 0l8.485 8.485-1.414 1.414L36.242 0h1.414zM22.344 0L13.858 8.485 15.272 9.9l8.485-8.485H22.344zM32.657 0l9.9 9.9-1.415 1.414L30.243 0h2.414zm-6.414 0L16.344 9.9l1.414 1.414L28.657 0h-2.414zM27.93 0l11.313 11.313-1.414 1.414L25.515 0h2.414zm-5.657 0L11.96 11.313l1.414 1.414L25.687 0h-3.414zM22.97 0L12.485 10.485l1.414 1.414L26.384 0h-3.414zm-5.657 0L6.97 10.343l1.414 1.414L20.97 0h-3.657z' fill='white' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E\")",
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white relative z-10 space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold">
                <span className="bg-linear-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent animate-pulse">
                  Discover Amazing
                </span>
                <br />
                <span className="text-white">Products & Deals</span>
              </h1>
              <p className="text-gray-200 text-xl md:text-2xl leading-relaxed">
                Your premier destination for exceptional shopping experiences. 
                Find quality products at unbeatable prices.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link 
                to="/products" 
                className="bg-linear-to-r from-cyan-500 to-violet-600 hover:from-violet-600 hover:to-cyan-500 px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl text-white"
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/categories" 
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 px-8 py-4 rounded-lg font-semibold transition-all duration-300 text-white"
              >
                Browse Categories
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <div className="flex items-center gap-1 text-cyan-400">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <p className="text-sm text-gray-300 mt-1">Trusted by 10K+ customers</p>
              </div>
              <div className="border-l border-white/20 pl-8">
                <p className="text-2xl font-bold text-cyan-400">24/7</p>
                <p className="text-sm text-gray-300">Customer Support</p>
              </div>
            </div>
          </div>

          {/* Right Image with Animation */}
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-cyan-500/30 to-violet-600/30 rounded-2xl transform rotate-6 animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000"
              alt="Premium Store Display" 
              className="rounded-2xl shadow-2xl relative z-10 transform transition-all duration-500 hover:scale-105 hover:rotate-2"
            />
            {/* Floating Elements */}
            <div className="absolute -right-4 -bottom-4 bg-linear-to-br from-cyan-500 to-violet-600 p-4 rounded-lg shadow-lg transform rotate-6 animate-bounce">
              <ShoppingBag className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-12 fill-current text-gray-50" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;