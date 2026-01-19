import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Sparkles,
  Home,
  ShoppingBag,
  User,
  Settings,
  Search,
  X,
  ShoppingCart,
  Menu
} from "lucide-react";

const Header = ({ className = "" }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  const navigationItems = [
    { label: "Home", path: "/", icon: Home },
    { label: "Catalog", path: "/catalog", icon: ShoppingBag },
    { label: "Dashboard", path: "/dashboard", icon: User },
    { label: "Admin", path: "/admin", icon: Settings },
  ];

  const isActive = (path: any) => location.pathname === path;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition ${isScrolled ? "shadow-md" : "shadow-sm"
          } ${className}`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-yellow-500 rounded-md flex items-center justify-center">
                <Sparkles className="text-white" size={22} />
              </div>
              <span className="text-xl font-semibold hidden sm:block">
                JewelCraft
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-md font-medium transition ${isActive(item.path)
                    ? "text-yellow-600 bg-yellow-100"
                    : "hover:bg-gray-100"
                    }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center space-x-2">

              {/* Search */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 rounded-md hover:bg-gray-100"
              >
                {isSearchOpen ? <X size={20} /> : <Search size={20} />}
              </button>

              {/* Dashboard */}
              <Link
                to="/dashboard"
                className="hidden sm:flex items-center space-x-1 px-4 py-2 rounded-md hover:bg-gray-100"
              >
                <User size={18} />
                <span>Dashboard</span>
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2 rounded-md hover:bg-gray-100"
              >
                <ShoppingCart size={20} />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 text-white text-xs rounded-full flex items-center justify-center">
                  0
                </span>
              </Link>

              {/* Mobile Menu */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-md hover:bg-gray-100"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          {isSearchOpen && (
            <div className="py-3 border-t">
              <input
                type="text"
                placeholder="Search jewelry..."
                className="w-full h-10 px-4 border rounded-md outline-none"
              />
            </div>
          )}
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 md:hidden">
          <div className="absolute right-0 top-0 h-full w-64 bg-white p-6 space-y-4">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center space-x-3 text-lg"
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Spacer */}
      <div className="h-16" />
    </>
  );
};

export default Header;
