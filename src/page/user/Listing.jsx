import React, { useState } from 'react';
import PrimaryButton from '../../components/PrimaryButton';

const Listing = ({ onOrder, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 500000]);
  const carsPerPage = 9;

  const cars = [
    {
      id: 1,
      model: "Tesla Model S Plaid",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "All-electric luxury sedan with 1,020hp and 396-mile range. 0-60 in 1.99 seconds.",
      price: "$89,990",
      category: "electric",
      features: ["1,020 HP", "396mi Range", "Autopilot"],
      rating: 4.8,
      year: 2024,
      mileage: "120 MPGe",
      transmission: "AWD",
      acceleration: "1.99s"
    },
    {
      id: 2,
      model: "BMW i4 M50",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Electric performance sedan with 536hp and sporty dynamics.",
      price: "$67,300",
      category: "electric",
      features: ["536 HP", "300mi Range", "M Sport"],
      rating: 4.7,
      year: 2024,
      mileage: "109 MPGe",
      transmission: "AWD",
      acceleration: "3.7s"
    },
    {
      id: 3,
      model: "Porsche Taycan Turbo",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Electric sports sedan with 670hp and track capabilities.",
      price: "$165,000",
      category: "electric",
      features: ["670 HP", "212mi Range", "Performance"],
      rating: 4.9,
      year: 2024,
      mileage: "75 MPGe",
      transmission: "AWD",
      acceleration: "2.6s"
    },
    {
      id: 4,
      model: "Audi e-tron GT",
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Electric grand tourer with 522hp and 238-mile range.",
      price: "$104,900",
      category: "electric",
      features: ["522 HP", "238mi", "Quattro"],
      rating: 4.6,
      year: 2024,
      mileage: "82 MPGe",
      transmission: "AWD",
      acceleration: "3.9s"
    },
    {
      id: 5,
      model: "Mercedes-Benz EQS",
      image: "https://images.unsplash.com/photo-1621109246687-aadcf45aac90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Luxury electric sedan with advanced tech and premium comfort.",
      price: "$104,400",
      category: "electric",
      features: ["516 HP", "350mi", "Hyperscreen"],
      rating: 4.7,
      year: 2024,
      mileage: "97 MPGe",
      transmission: "AWD",
      acceleration: "4.1s"
    },
    {
      id: 6,
      model: "Ford Mustang Mach-E",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "All-electric SUV with 480hp and 305-mile range.",
      price: "$42,995",
      category: "electric",
      features: ["480 HP", "305mi", "Tech"],
      rating: 4.4,
      year: 2024,
      mileage: "100 MPGe",
      transmission: "AWD",
      acceleration: "3.8s"
    },
    {
      id: 7,
      model: "Toyota RAV4 Prime",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Plug-in hybrid SUV with 42-mile electric range.",
      price: "$43,440",
      category: "hybrid",
      features: ["302 HP", "42mi EV", "AWD"],
      rating: 4.5,
      year: 2024,
      mileage: "38 MPG",
      transmission: "eCVT",
      acceleration: "5.7s"
    },
    {
      id: 8,
      model: "Honda CR-V Hybrid",
      image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Fuel-efficient hybrid SUV with spacious interior.",
      price: "$33,795",
      category: "hybrid",
      features: ["204 HP", "40 MPG", "Spacious"],
      rating: 4.6,
      year: 2024,
      mileage: "40 MPG",
      transmission: "eCVT",
      acceleration: "7.8s"
    },
    {
      id: 9,
      model: "Lexus RX 450h+",
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Luxury plug-in hybrid SUV with premium features.",
      price: "$59,950",
      category: "hybrid",
      features: ["304 HP", "35mi EV", "Luxury"],
      rating: 4.7,
      year: 2024,
      mileage: "36 MPG",
      transmission: "eCVT",
      acceleration: "6.2s"
    },
    {
      id: 10,
      model: "Rivian R1T",
      image: "https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Electric adventure truck with 835hp and off-road capability.",
      price: "$73,000",
      category: "electric",
      features: ["835 HP", "400mi", "Adventure"],
      rating: 4.8,
      year: 2024,
      mileage: "70 MPGe",
      transmission: "AWD",
      acceleration: "3.0s"
    },
    {
      id: 11,
      model: "Lucid Air Grand Touring",
      image: "https://images.unsplash.com/photo-1632661164508-5bd4c6e49f7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Long-range electric sedan with 819hp and 516-mile range.",
      price: "$138,000",
      category: "electric",
      features: ["819 HP", "516mi", "Luxury"],
      rating: 4.9,
      year: 2024,
      mileage: "131 MPGe",
      transmission: "AWD",
      acceleration: "3.0s"
    },
    {
      id: 12,
      model: "Hyundai Ioniq 6",
      image: "https://images.unsplash.com/photo-1676311754434-8680d57c5a9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      description: "Streamlined electric sedan with 320hp and 361-mile range.",
      price: "$43,600",
      category: "electric",
      features: ["320 HP", "361mi", "Efficient"],
      rating: 4.5,
      year: 2024,
      mileage: "140 MPGe",
      transmission: "RWD",
      acceleration: "5.1s"
    }
  ];

  const categories = [
    { id: 'all', name: 'All', icon: '🚗' },
    { id: 'electric', name: 'Electric', icon: '⚡' },
    { id: 'hybrid', name: 'Hybrid', icon: '🔋' },
    { id: 'suv', name: 'SUV', icon: '🚙' },
    { id: 'sedan', name: 'Sedan', icon: '🚘' },
    { id: 'luxury', name: 'Luxury', icon: '💎' }
  ];

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || car.category === selectedCategory;
    const carPrice = parseInt(car.price.replace(/[$,]/g, ''));
    const matchesPrice = carPrice >= priceRange[0] && carPrice <= priceRange[1];
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-green-500/30 to-emerald-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-32 right-16 w-96 h-96 bg-gradient-to-r from-green-600/20 to-emerald-600/30 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-r from-emerald-600/20 to-green-500/25 rounded-full blur-3xl animate-float-slow"></div>
        
        {/* Circuit Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_79px,rgba(34,197,94,0.03)_80px,transparent_81px),linear-gradient(transparent_79px,rgba(34,197,94,0.03)_80px,transparent_81px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      {/* Compact Header */}
      <nav className="bg-gray-800/70 backdrop-blur-2xl shadow-2xl py-4 px-4 sm:px-6 sticky top-0 z-40 border-b border-green-500/30 relative">
        <div className="max-w-8xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="w-full sm:w-auto order-2 sm:order-1"></div>
          <h1 className="text-2xl sm:text-3xl font-black text-white text-center bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text text-transparent animate-gradient-x order-1 sm:order-2 tracking-tight">
            ECO AUTO COLLECTION
          </h1>
          <div className="text-base sm:text-lg text-green-200 font-semibold bg-gray-800/60 backdrop-blur-2xl px-4 py-2 rounded-xl w-full sm:w-auto text-center border border-green-500/30 shadow-xl shadow-green-500/20 order-3">
            {filteredCars.length} Vehicles
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 py-6">
        {/* Enhanced Search and Filter Section */}
        <div className="bg-gray-800/50 backdrop-blur-2xl rounded-2xl shadow-xl p-5 sm:p-6 mb-8 border border-green-500/25 hover:border-green-400/40 transition-all duration-500">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-between">
            <div className="w-full lg:w-auto relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="text-green-500 text-lg">🔍</span>
              </div>
              <input
                type="text"
                placeholder="Search by model..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full lg:w-80 pl-12 pr-4 py-3 border border-green-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/40 bg-gray-800/40 backdrop-blur-2xl text-white placeholder-green-300/60 transition-all duration-300 hover:border-green-400/50 shadow-xl text-sm"
              />
            </div>
            
            {/* Price Range Filter */}
            <div className="w-full lg:w-64">
              <label className="block text-green-300 text-sm font-medium mb-2">
                Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[0]}
                  onChange={(e) => {
                    setPriceRange([parseInt(e.target.value), priceRange[1]]);
                    setCurrentPage(1);
                  }}
                  className="w-full h-2 bg-green-500/20 rounded-lg appearance-none cursor-pointer slider"
                />
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[1]}
                  onChange={(e) => {
                    setPriceRange([priceRange[0], parseInt(e.target.value)]);
                    setCurrentPage(1);
                  }}
                  className="w-full h-2 bg-green-500/20 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setCurrentPage(1);
                  }}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl font-medium transition-all duration-300 text-xs sm:text-sm backdrop-blur-2xl border ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/40 transform scale-105 border-green-500/50'
                      : 'bg-gray-800/40 text-green-200 hover:bg-gray-800/60 border-green-500/30 hover:border-green-400/50 hover:scale-105 shadow-lg'
                  }`}
                >
                  <span className="text-base">{category.icon}</span>
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Compact Car Grid - 3 per row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {currentCars.map(car => (
            <div 
              key={car.id} 
              className="group relative bg-gray-800/50 backdrop-blur-2xl rounded-2xl shadow-xl overflow-hidden hover:shadow-green-500/25 transition-all duration-500 border border-green-500/25 hover:border-green-400/50 hover:scale-105"
            >
              {/* Animated Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative overflow-hidden">
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"></div>
                
                {/* Compact Badges */}
                <div className="absolute top-3 right-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-lg backdrop-blur-2xl border border-green-400/30">
                  {car.category.toUpperCase()}
                </div>
                <div className="absolute top-3 left-3 bg-gray-900/70 backdrop-blur-2xl text-white px-2 py-1 rounded-lg text-xs font-semibold border border-green-500/30 shadow-lg">
                  {car.year}
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-gray-900/70 backdrop-blur-2xl text-white px-2 py-1 rounded-lg border border-yellow-500/30 shadow-lg">
                  <span className="text-yellow-400 text-sm">⭐</span>
                  <span className="text-xs font-bold">{car.rating}</span>
                </div>
              </div>
              
              <div className="relative p-4 sm:p-5 bg-gradient-to-b from-gray-800/60 to-gray-900/70">
                <h3 className="text-lg sm:text-xl font-black text-white mb-2 group-hover:text-green-300 transition-colors duration-300 tracking-tight line-clamp-1">
                  {car.model}
                </h3>
                <p className="text-gray-300 mb-3 leading-relaxed text-xs sm:text-sm font-light line-clamp-2">
                  {car.description}
                </p>
                
                {/* Compact Performance Specs */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="text-center bg-gray-800/40 backdrop-blur-2xl rounded-lg p-2 border border-green-500/20 hover:border-green-400/40 transition-colors duration-300 shadow-lg">
                    <div className="text-[10px] text-green-300 font-medium mb-1">0-60 MPH</div>
                    <div className="text-xs font-bold text-green-400">{car.acceleration}</div>
                  </div>
                  <div className="text-center bg-gray-800/40 backdrop-blur-2xl rounded-lg p-2 border border-green-500/20 hover:border-green-400/40 transition-colors duration-300 shadow-lg">
                    <div className="text-[10px] text-green-300 font-medium mb-1">EFFICIENCY</div>
                    <div className="text-xs font-bold text-green-400">{car.mileage}</div>
                  </div>
                </div>
                
                {/* Compact Features */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {car.features.slice(0, 3).map((feature, index) => (
                    <span 
                      key={index} 
                      className="bg-green-900/40 backdrop-blur-2xl text-green-300 px-2 py-1 rounded-lg text-xs border border-green-500/30 hover:bg-green-800/50 transition-all duration-300 hover:scale-105 shadow-lg"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                {/* Compact Price and CTA */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-3 border-t border-green-500/20">
                  <div className="flex flex-col">
                    <div className="text-xl sm:text-2xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                      {car.price}
                    </div>
                    <div className="text-[10px] text-green-300 font-light">Starting Price</div>
                  </div>
                  <PrimaryButton 
                    label="Buy Now" 
                    onClick={() => onOrder(car)}
                    type="primary"
                    size="small"
                    className="w-full sm:w-auto bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg shadow-green-500/40 transform hover:scale-105 border border-green-400/50 font-bold text-xs px-3 py-2"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compact No Results Message */}
        {currentCars.length === 0 && (
          <div className="text-center py-16 bg-gray-800/50 backdrop-blur-2xl rounded-2xl shadow-xl border border-green-500/25 hover:border-green-400/40 transition-all duration-500">
            <div className="text-6xl mb-6 animate-bounce">🚗</div>
            <h3 className="text-2xl font-black text-white mb-3 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              No vehicles found
            </h3>
            <p className="text-gray-400 mb-6 text-base font-light max-w-md mx-auto">
              Try adjusting your search criteria or price range
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setPriceRange([0, 500000]);
              }}
              className="text-green-400 hover:text-emerald-300 font-semibold text-base transition-all duration-300 hover:scale-105 bg-gray-800/60 backdrop-blur-2xl px-6 py-3 rounded-xl border border-green-500/30 hover:border-green-400/50 shadow-xl"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Compact Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-wrap justify-center gap-3 backdrop-blur-2xl bg-gray-800/50 rounded-2xl p-5 border border-green-500/25 shadow-xl">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-2 px-4 py-2.5 border border-green-500/30 rounded-xl disabled:opacity-50 hover:bg-gray-800/60 transition-all duration-300 font-medium text-green-300 hover:text-white hover:border-green-400/50 hover:scale-105 backdrop-blur-2xl shadow-lg text-sm"
            >
              <span>←</span>
              Prev
            </button>
            
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-300 backdrop-blur-2xl shadow-lg text-sm ${
                  currentPage === index + 1
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-green-500/40 transform scale-105 border border-green-500/50'
                    : 'border border-green-500/30 hover:bg-gray-800/60 text-green-300 hover:text-white hover:border-green-400/50 hover:scale-105'
                }`}
              >
                {index + 1}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-2 px-4 py-2.5 border border-green-500/30 rounded-xl disabled:opacity-50 hover:bg-gray-800/60 transition-all duration-300 font-medium text-green-300 hover:text-white hover:border-green-400/50 hover:scale-105 backdrop-blur-2xl shadow-lg text-sm"
            >
              Next
              <span>→</span>
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(-180deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-15px) scale(1.05); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 10s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #10b981;
          cursor: pointer;
          border: 2px solid #fff;
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
        }
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #10b981;
          cursor: pointer;
          border: 2px solid #fff;
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
        }
      `}</style>
    </div>
  );
};

export default Listing;