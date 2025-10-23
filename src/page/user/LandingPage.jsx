import React, { useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import PrimaryButton from '../../components/PrimaryButton';

const LandingPage = ({ onExplore, onOrder }) => {
  const canvasRef = useRef(null);

  // Subtle Particle Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * 0.3 - 0.15;
        this.color = `rgba(34, 197, 94, ${Math.random() * 0.2 + 0.1})`;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const particles = Array.from({ length: 40 }, () => new Particle());

    function animate() {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.03)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const features = [
    {
      icon: "⚡",
      title: "Fast Charging",
      description: "DC fast charging capable of adding 200 miles in 30 minutes at compatible stations nationwide."
    },
    {
      icon: "🛡️",
      title: "Comprehensive Warranty",
      description: "5-year/60,000-mile warranty with 24/7 roadside assistance and maintenance coverage."
    },
    {
      icon: "💰",
      title: "Flexible Financing",
      description: "Competitive rates with options for 0% APR for qualified buyers and lease programs available."
    },
    {
      icon: "🚗",
      title: "Test Drive Anywhere",
      description: "Schedule a test drive at your convenience with home delivery options available."
    },
    {
      icon: "🌱",
      title: "Eco-Friendly Options",
      description: "Wide selection of hybrid and electric vehicles with sustainable manufacturing practices."
    },
    {
      icon: "⭐",
      title: "Premium Service",
      description: "Dedicated customer support, mobile service, and priority scheduling at all locations."
    }
  ];

  const brands = [
    { name: "Tesla", logo: "🔋", count: "8 models" },
    { name: "BMW", logo: "🔷", count: "12 models" },
    { name: "Mercedes", logo: "⭐", count: "10 models" },
    { name: "Audi", logo: "🔶", count: "6 models" },
    { name: "Ford", logo: "🔵", count: "15 models" },
    { name: "Toyota", logo: "🔴", count: "9 models" }
  ];

  const stats = [
    { number: "2,500+", label: "Vehicles Sold", subtitle: "Satisfied Customers" },
    { number: "4.8★", label: "Customer Rating", subtitle: "Excellent Service" },
    { number: "48h", label: "Fast Delivery", subtitle: "Nationwide" },
    { number: "10+", label: "Top Brands", subtitle: "Premium Selection" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 relative overflow-hidden">
      {/* Subtle Particle Background */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 z-0"
        style={{ background: 'transparent' }}
      />
      
      {/* Clean Background Elements */}
      <div className="absolute inset-0 z-1">
        {/* Subtle Gradient Orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-green-500/20 to-emerald-500/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-32 right-16 w-80 h-80 bg-gradient-to-r from-green-600/15 to-emerald-600/15 rounded-full blur-2xl"></div>
        
        {/* Minimal Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      </div>
      
  
      
      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center px-6 sm:px-8 py-12">
        <div className="relative z-10 w-full max-w-6xl mx-auto text-center">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 bg-black/50 backdrop-blur-lg px-4 py-2 rounded-lg border border-green-500/30 mb-8 transition-all duration-300">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-400">
                Trusted by 1,000+ Customers
              </span>
            </div>
          </div>
          
          {/* Clean Main Heading */}
          <div className="mb-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
              Discover Your
            </h1>
            <div className="relative inline-block">
              <span className="relative text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Perfect Vehicle
              </span>
              <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transform scale-x-0 animate-scale-in"></div>
            </div>
          </div>
          
          {/* Clean Subtitle */}
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Premium vehicles from top brands with competitive pricing, flexible financing, 
            and exceptional service tailored to your needs.
          </p>
          
          {/* Clean Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-xl mx-auto mb-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-4 rounded-xl bg-gray-800/40 backdrop-blur-lg border border-gray-700 hover:border-green-500/30 transition-all duration-300"
              >
                <div className="text-xl font-bold text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-sm font-medium text-gray-400 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-500">
                  {stat.subtitle}
                </div>
              </div>
            ))}
          </div>
          
          {/* Clean CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <PrimaryButton 
              label="Browse Inventory" 
              onClick={onExplore}
              size="large"
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg transform hover:scale-105 transition-all duration-300"
            />
            <PrimaryButton 
              label="Schedule Test Drive" 
              onClick={onOrder}
              type="outline"
              size="large"
              className="border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm transform hover:scale-105 transition-all duration-300 hover:border-green-400"
            />
          </div>
        </div>

        {/* Clean Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <div className="w-6 h-10 border border-green-500 rounded-full flex justify-center backdrop-blur-sm bg-gray-800/30 transition-all duration-300">
              <div className="w-0.5 h-3 bg-green-500 rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="w-full py-16 bg-gray-800/40 backdrop-blur-lg border-y border-gray-700 relative">
        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-12">
            <h3 className="text-base font-semibold text-gray-400 uppercase tracking-widest mb-3">
              Featured Brands
            </h3>
            <div className="w-16 h-0.5 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {brands.map((brand, index) => (
              <div 
                key={index} 
                className="text-center group p-6 rounded-xl bg-gray-800/30 backdrop-blur-sm border border-gray-700 hover:border-green-500/30 transition-all duration-300 cursor-pointer hover:scale-105"
              >
                <div className="text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {brand.logo}
                </div>
                <div className="text-white font-semibold text-sm mb-2 group-hover:text-green-400 transition-colors duration-300">
                  {brand.name}
                </div>
                <div className="text-xs text-gray-500">{brand.count}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-20 bg-gradient-to-b from-gray-800 to-gray-900 relative">
        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Why Choose <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">EcoAuto</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Experience automotive excellence with our premium service and commitment to sustainability.
            </p>
            <div className="w-20 h-0.5 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                onClick={onExplore}
                className="bg-gray-800/40 backdrop-blur-lg border border-gray-700 hover:border-green-500/30 hover:transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 bg-gradient-to-r from-gray-800 to-green-900 backdrop-blur-lg relative">
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Find Your New Car?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Browse our extensive inventory and experience the EcoAuto difference today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PrimaryButton 
              label="View All Vehicles" 
              onClick={onExplore}
              size="large"
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg transform hover:scale-105 transition-all duration-300"
            />
            <PrimaryButton 
              label="Contact Sales" 
              onClick={onOrder}
              type="outline"
              size="large"
              className="border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm transform hover:scale-105 transition-all duration-300 hover:border-green-400"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-gray-900 border-t border-gray-700 relative">
        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-2xl font-bold text-white mb-4 bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
                Shiel
              </h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Your trusted partner for sustainable automotive sales and service since 1990.
              </p>
              <div className="flex space-x-3">
                {['🚗', '💰', '🛡️', '⭐'].map((icon, index) => (
                  <div 
                    key={index} 
                    className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-500 transition-all duration-300 cursor-pointer"
                  >
                    <span className="text-white text-sm">{icon}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {[
              {
                title: "Inventory",
                items: ['New Vehicles', 'Pre-Owned', 'Electric Cars', 'Hybrid Models']
              },
              {
                title: "Services",
                items: ['Financing', 'Test Drives', 'Delivery', 'Maintenance']
              },
              {
                title: "Contact",
                items: ['+1 (555) 123-4567', 'info@ecoauto.com', 'Mon-Sat: 9AM-8PM', '24/7 Support']
              }
            ].map((column, colIndex) => (
              <div key={colIndex}>
                <h4 className="text-lg font-semibold text-white mb-4">
                  {column.title}
                </h4>
                <ul className="space-y-2">
                  {column.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-300 text-sm">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-6 text-center">
            <p className="text-gray-500 text-sm">
              © 2024 EcoAuto Motors. Sustainable automotive sales and service.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes scale-in {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
        .animate-scale-in {
          animation: scale-in 1s ease-out forwards;
          animation-delay: 0.5s;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;