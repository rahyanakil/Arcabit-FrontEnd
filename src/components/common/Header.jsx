


import { useState, useRef, useEffect } from 'react';

function Header() {
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnterProducts = () => {
    clearTimeout(timeoutRef.current);
    setIsProductsOpen(true);
  };

  const handleMouseLeaveProducts = () => {
    timeoutRef.current = setTimeout(() => setIsProductsOpen(false), 500);
  };

  const handleMouseEnterContact = () => {
    clearTimeout(timeoutRef.current);
    setIsContactOpen(true);
  };

  const handleMouseLeaveContact = () => {
    timeoutRef.current = setTimeout(() => setIsContactOpen(false), 500);
  };

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50  py-6 transition-colors duration-300 ${
        isScrolled ? 'bg-white text-black shadow-md' : 'bg-customblack text-white'
      }`}
    >
      <div className="container flex items-center justify-between max-w-[1440px] mx-auto">
        {/* Logo */}
        <div className="flex items-center w-[228px] h-[46px] shrink-0">
          <img
            src={
              isScrolled
                ? '/src/assets/whitemodelogo.png' // scrolled logo
                : '/src/assets/arcabit_logo_228x46.png' // default logo
            }
            alt="Arcabit Logo"
            className="transition-all duration-300"
          />
        </div>

        {/* Navigation */}
        <nav className="flex items-center ml-[20px]">
          <ul className="flex items-center gap-[6px] font-semibold text-sm">
            {/* Products Dropdown */}
            <li className="relative">
              <a
                href="#"
                onMouseEnter={handleMouseEnterProducts}
                onMouseLeave={handleMouseLeaveProducts}
                className={`inline-flex items-center px-4 py-1  border-2 rounded-full transition-all duration-200 ${
                  isScrolled
                    ? 'border-gray-600 hover:border-red-600 hover:text-red-600'
                    : 'border-white  hover:text-black'
                }`}
              >
                Products
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>
              {isProductsOpen && (
                <ul
                  className="absolute top-full left-0 mt-4 bg-white text-black p-2 rounded-md shadow-lg w-80"
                  onMouseEnter={handleMouseEnterProducts}
                  onMouseLeave={handleMouseLeaveProducts}
                >
                  {[
                    'Arcabit Home Security',
                    'Arcabit Internet Security',
                    'Arcabit Endpoint Security',
                    'Arcabit Small Office Security',
                    'Arcabit Safe School',
                    'Arcabit Server',
                    'Arcabit Android Antivirus',
                    'OEM versions',
                    'Arcabit File Scanner',
                    'Arcabit Specifications',
                    'Product comparison',
                  ].map((item, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className={`block px-2 py-1 hover:underline hover:decoration-red-500 decoration-2 ${
                          item === 'Arcabit Internet Security' ? 'text-red-500' : ''
                        }`}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {/* Other menu items except Store */}
            {['Downloads', 'Business', 'Home and small business', 'Education', 'Offices'].map(
              (item, index) => (
                <li key={index}>
                  <a href="#" className="px-4 py-2 hover:underline">
                    {item}
                  </a>
                </li>
              )
            )}

            {/* Contact Dropdown */}
            <li className="relative">
              <a
                href="#"
                onMouseEnter={handleMouseEnterContact}
                onMouseLeave={handleMouseLeaveContact}
                className="inline-flex items-center px-4 py-2 hover:underline"
              >
                Contact
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>
              {isContactOpen && (
                <ul
                  className="absolute top-full left-0 mt-4 bg-white text-black p-2 rounded-md shadow-lg w-96"
                  onMouseEnter={handleMouseEnterContact}
                  onMouseLeave={handleMouseLeaveContact}
                >
                  {[
                    'All contacts',
                    'Support and guides',
                    'Partners',
                    'Career',
                    'About the company',
                    'Blog',
                    'Contact form',
                  ].map((item, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="block py-1 hover:underline hover:decoration-red-500"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {/* Store button */}
            <li>
              <a href="#" className=" py-2 hover:underline">
                Store
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;

