import React from 'react';
import PrimaryButton from './PrimaryButton';

const Navbar = ({ onGetStarted, onNavigate, currentView }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (destination) => {
    console.log('🔄 Navbar: Navigating to', destination);
    if (onNavigate && typeof onNavigate === 'function') {
      onNavigate(destination);
    } else {
      console.error('❌ Navbar: onNavigate prop is missing or not a function');
    }
    setIsMenuOpen(false);
  };

  const handleGetStarted = () => {
    console.log('🔄 Navbar: Get Started clicked');
    if (onGetStarted && typeof onGetStarted === 'function') {
      onGetStarted();
    } else if (onNavigate && typeof onNavigate === 'function') {
      // Fallback: if onGetStarted is not provided, navigate to cars
      onNavigate('cars');
    } else {
      console.error('❌ Navbar: Both onGetStarted and onNavigate props are missing');
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { label: 'Home', destination: 'home' },
    { label: 'Cars', destination: 'cars' },
    { label: 'Orders', destination: 'orders' }
  ];

  const isActive = (destination) => currentView === destination;

  return (
    <>
      <nav className={`w-full bg-gray-800/70 backdrop-blur-2xl border-b transition-all duration-300 sticky top-0 z-50 ${
        isScrolled 
          ? 'bg-gray-800/80 backdrop-blur-2xl border-green-500/30 shadow-2xl shadow-green-500/20' 
          : 'bg-gray-800/70 backdrop-blur-2xl border-green-500/20'
      }`}>
        <div className="max-w-7xl mx-auto py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo - Click to go Home */}
            <button
              onClick={() => handleNavigation('home')}
              className="flex items-center group cursor-pointer bg-transparent border-none outline-none"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-green-500/40">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <span className="text-white font-black text-xl bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent tracking-tight">
                ECOAUTO
              </span>
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavigation(item.destination)}
                  className={`transition-all duration-300 font-semibold px-4 py-2 rounded-xl relative group border-none outline-none ${
                    isActive(item.destination)
                      ? 'text-white bg-green-500/20 border border-green-500/40'
                      : 'text-gray-300 hover:text-white hover:bg-green-500/10'
                  }`}
                >
                  {item.label}
                  <span className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-green-400 to-emerald-400 transition-all duration-300 ${
                    isActive(item.destination) ? 'w-3/5' : 'w-0 group-hover:w-3/5'
                  }`}></span>
                </button>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <PrimaryButton 
                label="Get Started" 
                onClick={handleGetStarted}
                size="medium"
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg shadow-green-500/40 hover:shadow-xl hover:shadow-green-500/50 border border-green-400/50"
              />
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-300 hover:text-white transition-all duration-300 p-2 rounded-xl hover:bg-green-500/10 border-none outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1.5">
                <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}></div>
                <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}></div>
                <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden bg-gray-800/80 backdrop-blur-2xl border-t border-green-500/30 transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavigation(item.destination)}
                  className={`transition-all duration-300 font-semibold py-3 px-4 rounded-xl hover:translate-x-2 flex items-center group text-left border-none outline-none ${
                    isActive(item.destination)
                      ? 'text-white bg-green-500/20 border border-green-500/40'
                      : 'text-gray-300 hover:text-white hover:bg-green-500/10'
                  }`}
                >
                  <span className={`w-2 h-2 bg-green-400 rounded-full mr-3 transition-all duration-300 ${
                    isActive(item.destination) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}></span>
                  {item.label}
                </button>
              ))}
              <div className="pt-3 mt-2 border-t border-green-500/30">
                <PrimaryButton 
                  label="Get Started" 
                  onClick={handleGetStarted}
                  size="small"
                  fullWidth
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg shadow-green-500/40 border border-green-400/50"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;