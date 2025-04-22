'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 px-6 py-4 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link
          href="/"
          className="text-xl font-bold text-white hover:opacity-80 transition"
        >
          Zenshift
        </Link>

        <ul className="flex space-x-6 text-white text-sm font-medium">
          <li>
            <Link href="#inicio" className="hover:underline">
              Inicio
            </Link>
          </li>
          <li>
            <Link href="#blog" className="hover:underline">
              Blog
            </Link>
          </li>
          <li>
            <Link href="#about" className="hover:underline">
              Acerca
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
