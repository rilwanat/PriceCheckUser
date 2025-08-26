import { useState } from "react";
import { useNavigate } from 'react-router-dom';

import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/images/svg/logo.svg"

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="text-white shadow-lg px-4 sm:px-16 md:px-32 relative z-50" style={{ height: '92px' }}>
      <div className="mx-auto flex items-center justify-between h-full">
        {/* Logo */}
        <div className="">
        <Link to="/">
          <img
                      className="h-9 w-auto"
                      src={logo}
                      alt="PriceCheck24 Logo"
                  />
         </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-pcText text-base " style={{ fontWeight: '600' }}>
        <Link to="/" className="hover:text-theme transition">Home</Link>

        {/* Resources with dropdown */}
        <div className="group relative">
            <Link className="flex items-center gap-1 hover:text-theme transition">
            Resources
            
            </Link>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-xl opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 transform -translate-y-2 z-50">
            <Link to="/resources/guides" className="block px-4 py-2 hover:text-theme">Guides</Link>
            <Link to="/resources/templates" className="block px-4 py-2 hover:text-theme">Templates</Link>
            <Link to="/resources/faq" className="block px-4 py-2 hover:text-theme">FAQ</Link>
            </div>
        </div>

        <Link to="/request-a-job" className="hover:text-theme transition">Request a Job</Link>
        <Link to="/download-App" className="hover:text-theme transition">Download App</Link>
        <Link to="/blog" className="hover:text-theme transition">Blog</Link>
        </div>

        {/* Buttons */}
        <div className="hidden md:flex items-center space-x-4">
        <Link to="/login">
          <button className="hidden md:block px-8 py-2 text-pcText bg-theme font-semibold rounded-xl cursor-pointer">
          Login
          </button>
        </Link>
        <Link to="/sign-up">
          <button className="hidden md:block px-8 py-2 bg-darkTheme text-white font-semibold rounded-xl cursor-pointer">
          Get Started
          </button>
        </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-darkTheme cursor-pointer" 
        onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 bg-white mt-[92px] z-[9999] overflow-y-auto">
          <ul className="flex flex-col items-center space-y-4 pt-8">
          <a href="/" className="block text-darkTheme text-base hover:text-theme">Home</a>

          {/* Resources with dropdown */}
            <div className="relative w-full flex flex-col items-center text-darkTheme text-base">
                <input type="checkbox" id="resources-toggle" className="peer hidden" />
                <label htmlFor="resources-toggle" className="flex items-center justify-center gap-1 cursor-pointer hover:text-theme">
                Resources
                <svg className="w-6 h-6 fill-current mt-0.5" viewBox="0 0 20 20">
                    <path d="M5.5 7.5L10 12l4.5-4.5H5.5z" />
                </svg>
                </label>
                <div className="hidden peer-checked:flex flex-col items-center mt-2 space-y-2">
                <a href="/resources/guides" className="hover:text-theme">Guides</a>
                <a href="/resources/templates" className="hover:text-theme">Templates</a>
                <a href="/resources/faq" className="hover:text-theme">FAQ</a>
                </div>
            </div>

          <a href="/request-a-job" className="block text-darkTheme text-base hover:text-theme">Request a Job</a>
          <a href="/download-App" className="block text-darkTheme text-base hover:text-theme">Download App</a>
          <a href="/blog" className="block text-darkTheme text-base hover:text-theme">Blog</a>

          <div className="items-center flex flex-col mx-6 gap-4 mt-4"> 
          <div
            className="bg-theme text-pcText px-8 py-2 rounded-xl font-semibold hover:bg-opacity-90 transition cursor-pointer"
            onClick={() => 
            {
              navigate('/login');
              // setIsOpen(false);
            }
            }
            >
            Login
            </div>

           <div
            className="bg-darkTheme text-white px-8 py-2 rounded-xl font-semibold hover:bg-opacity-90 transition cursor-pointer"
            onClick={() => 
            {
              navigate('/sign-up');
              // setIsOpen(false);
            }
            }
            >
            Get Started
            </div>
          </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;