import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  // Lấy đường dẫn hiện tại để biết user đang ở trang chủ hay trang detail
  const location = useLocation();

  // Dùng để điều hướng giữa các route
  const navigate = useNavigate();

  // Hàm cuộn xuống đúng section trong trang hiện tại
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  // Hàm chung:
  // - Nếu đang ở trang chủ thì cuộn luôn tới section
  // - Nếu đang ở trang khác thì quay về trang chủ trước, sau đó mới cuộn
  const goToSection = (id: string) => {
    if (location.pathname === '/') {
      scrollToSection(id);
    } else {
      navigate('/');

      // Chờ trang chủ render xong rồi mới scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }

    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-md border-b border-yellow-500/20 backdrop-blur-sm shadow-sm border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            {/* Logo: bấm vào là quay về đầu trang chủ */}
            <button
              onClick={() => goToSection('home')}
              className="flex items-center gap-1 -ml-1"
            >
              <img
                src={logo}
                alt="MonNgon logo"
                className="w-18 h-20 object-contain"
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
                MonNgon
              </span>
            </button>
          </div>

          <div className="hidden md:flex space-x-8">
            {/* Home: về trang chủ và cuộn tới section home */}
            <button
              onClick={() => goToSection('home')}
              className="text-gray-300 hover:text-yellow-400 transition-colors"
            >
              Home
            </button>

            {/* Featured: về trang chủ và cuộn tới section featured */}
            <button
              onClick={() => goToSection('featured')}
              className="text-gray-300 hover:text-yellow-400 transition-colors"
            >
              Featured
            </button>

            {/* Contact: về trang chủ và cuộn tới section contact */}
            <button
              onClick={() => goToSection('contact')}
              className="text-gray-300 hover:text-yellow-400 transition-colors"
            >
              Contact
            </button>
          </div>

          {/* Nút mở menu mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <div className="md:hidden bg-black border-t border-yellow-500/20 border-t border-slate-800">
          <div className="px-4 pt-2 pb-3 space-y-1">
            {/* Home mobile */}
            <button
              onClick={() => goToSection('home')}
              className="block w-full text-left px-3 py-2 text-gray-300 hover:bg-slate-800 rounded-lg transition-colors"
            >
              Home
            </button>

            {/* Featured mobile */}
            <button
              onClick={() => goToSection('featured')}
              className="block w-full text-left px-3 py-2 text-gray-300 hover:bg-slate-800 rounded-lg transition-colors"
            >
              Featured
            </button>

            {/* Contact mobile */}
            <button
              onClick={() => goToSection('contact')}
              className="block w-full text-left px-3 py-2 text-gray-300 hover:bg-slate-800 rounded-lg transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}