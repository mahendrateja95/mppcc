import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Home as HomeIcon, ChevronRight, Phone, Mail, Book, Menu, X, Globe, 
  CheckCircle, Award, ArrowRight
} from 'lucide-react';
import { mockData } from '../data/mock';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Get active navigation based on current route
  const getActiveNav = () => {
    const currentPath = location.pathname;
    if (currentPath === '/') return 'home';
    
    // Find matching navigation link
    const activeLink = mockData.navigationLinks.find(link => link.path === currentPath);
    return activeLink ? activeLink.path : 'home';
  };

  const activeNav = getActiveNav();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    if (path === 'home') return activeNav === 'home';
    return activeNav === path;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Clean Top Accessibility Bar */}
      <div className="bg-white text-gray-700 py-1 sm:py-3 px-4 md:px-6 shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm gap-2 sm:gap-0">
          <div className="flex gap-2 sm:gap-4 lg:gap-6 items-center flex-wrap">
            <button className="hover:text-blue-600 cursor-pointer transition-colors duration-200 flex items-center gap-1 sm:gap-2 hidden sm:flex">
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Skip to Main Content</span>
            </button>
            <Separator orientation="vertical" className="h-4 sm:h-5 bg-gray-300 hidden sm:block" />
            <button className="hover:text-blue-600 cursor-pointer transition-colors duration-200 flex items-center gap-1 sm:gap-2 hidden sm:flex">
              <Book className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Skip to Reader</span>
            </button>
          </div>
          <div className="flex gap-1 sm:gap-2 lg:gap-4 items-center flex-wrap">
            <Button variant="ghost" size="sm" className="text-gray-700 hover:text-blue-600 hover:bg-gray-100 h-6 sm:h-8 px-1 sm:px-2 lg:px-4 rounded transition-colors duration-200 hidden sm:flex">
              <Book className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
              <span className="hidden lg:inline">User Manual</span>
              <span className="lg:hidden">Manual</span>
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-700 hover:text-blue-600 hover:bg-gray-100 h-6 sm:h-8 px-1 sm:px-2 lg:px-4 rounded transition-colors duration-200 hidden sm:flex">
              <Mail className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
              <span className="hidden lg:inline">Contact Us</span>
              <span className="lg:hidden">Contact</span>
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-700 hover:text-blue-600 hover:bg-gray-100 h-6 sm:h-8 px-1 sm:px-2 lg:px-4 rounded transition-colors duration-200 hidden md:flex">
              <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
              <span className="hidden lg:inline">24/7 Support</span>
              <span className="lg:hidden">Support</span>
            </Button>
            <Separator orientation="vertical" className="h-4 sm:h-5 bg-gray-300 hidden sm:block" />
            <div className="flex items-center gap-1 sm:gap-2 lg:gap-3">
              <Globe className="h-3 w-3 sm:h-4 sm:w-4" />
              <button className="hover:text-blue-600 transition-colors duration-200 px-1 sm:px-2 py-1 rounded hover:bg-gray-100 text-xs sm:text-sm">हिंदी</button>
              <button className="hover:text-blue-600 transition-colors duration-200 font-semibold px-1 sm:px-2 py-1 rounded bg-gray-100 text-xs sm:text-sm">English</button>
            </div>
          </div>
        </div>
      </div>

      {/* Clean White Header */}
      <header className="bg-white text-gray-800 shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-2 sm:py-4 md:py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-2 sm:gap-4 lg:gap-0">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 lg:gap-8 text-center sm:text-left">
              <div className="relative group">
                <img 
                  src="/Logo.png" 
                  alt="MPPCB Logo" 
                  className="h-8 sm:h-12 lg:h-16 w-8 sm:w-12 lg:w-16 object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <div className="space-y-1 sm:space-y-2">
                <h1 className="text-sm sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-800 leading-tight">
                  Madhya Pradesh Pollution Control Board
                </h1>
                <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 lg:gap-3 hidden sm:flex">
                  <div className="h-1 w-6 sm:w-8 lg:w-12 bg-blue-600 rounded-full"></div>
                  <p className="text-xs sm:text-sm lg:text-base xl:text-lg text-gray-600 font-semibold">Integrated Environment Management System (IEMS)</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 hidden lg:flex">
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                <Badge className="bg-blue-50 text-blue-700 border-blue-200 px-2 sm:px-3 py-1 text-xs sm:text-sm">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Certified Authority
                </Badge>
                <Badge className="bg-green-50 text-green-700 border-green-200 px-2 sm:px-3 py-1 text-xs sm:text-sm">
                  <Award className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  ISO Compliant
                </Badge>
              </div>
              <div className="relative group">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8VHdZ0SvZk5PrC6RdVKGlYx3rN8VT9sXrIw&s" 
                  alt="LIFE Logo" 
                  className="h-8 sm:h-10 lg:h-14 object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Professional Navigation with Dark Blue Blur Background */}
      <nav className="sticky top-0 z-50 bg-blue-800/80 backdrop-blur-lg shadow-lg border-b border-blue-700 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 sm:gap-2 min-w-0 flex-1">
              <Button 
                variant="ghost" 
                className={`${
                  isActive('home') 
                    ? 'bg-white/20 text-white border-b-2 border-white' 
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                } rounded-lg h-10 sm:h-12 px-2 sm:px-4 transition-colors duration-300 flex-shrink-0`}
                onClick={() => handleNavigation('/')}
              >
                <HomeIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2" />
                <span className="font-medium text-sm sm:text-base">Home</span>
              </Button>
              <div className="hidden md:flex items-center gap-1 flex-wrap">
                {mockData.navigationLinks.slice(0, 6).map((link, index) => (
                  <Button
                    key={link.id}
                    variant="ghost"
                    className={`${
                      isActive(link.path)
                        ? 'bg-white/20 text-white border-b-2 border-white' 
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                    } rounded-lg h-12 px-3 lg:px-4 text-xs lg:text-sm font-medium whitespace-nowrap transition-colors duration-300 flex-shrink-0`}
                    onClick={() => handleNavigation(link.path)}
                  >
                    <span>{link.name}</span>
                  </Button>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-2 lg:gap-4 flex-shrink-0">
              <div className="hidden xl:flex items-center gap-2">
                {mockData.navigationLinks.slice(6).map((link, index) => (
                  <Button
                    key={link.id}
                    variant="ghost"
                    className={`${
                      isActive(link.path)
                        ? 'bg-white/20 text-white border-b-2 border-white' 
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                    } rounded-lg h-12 px-3 text-xs font-medium whitespace-nowrap transition-colors duration-300 flex-shrink-0`}
                    onClick={() => handleNavigation(link.path)}
                  >
                    <span>{link.name}</span>
                  </Button>
                ))}
              </div>
              
              <Button
                variant="ghost"
                className="lg:hidden text-white/90 hover:bg-white/10 hover:text-white h-12 w-12 rounded-lg transition-colors duration-300"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>
        
        {/* Enhanced Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-6 space-y-3">
              {mockData.navigationLinks.map((link, index) => (
                <Button
                  key={link.id}
                  variant="ghost"
                  className={`w-full justify-start group ${
                    isActive(link.path)
                      ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                  } rounded-lg h-14 px-6 transition-all duration-200`}
                  onClick={() => handleNavigation(link.path)}
                >
                  <span className="font-medium">{link.name}</span>
                  <ChevronRight className="h-4 w-4 ml-auto opacity-0 group-hover:opacity-100 transition-all duration-200 transform group-hover:translate-x-1" />
                </Button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Page Content */}
      <main>
        {children}
      </main>
    </div>
  );
};

export default Layout;