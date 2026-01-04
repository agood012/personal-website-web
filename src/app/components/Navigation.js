'use client';

import {usePathname} from 'next/navigation';
import Link from "next/link";

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  return (
    <nav className="p-6">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Andrew Good</h1>
        <div className="space-x-6">
          <Link
            href="/"
            className={`font-medium ${
              isActive('/')
                ? 'text-blue-600'
                : 'text-gray-600 dark:text-gray-300 hover:text-blue-600'
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`font-medium ${
              isActive('/about')
                ? 'text-blue-600'
                : 'text-gray-600 dark:text-gray-300 hover:text-blue-600'
            }`}
          >
            About
          </Link>
          <Link
            href="/projects"
            className={`font-medium ${
              isActive('/projects')
                ? 'text-blue-600'
                : 'text-gray-600 dark:text-gray-300 hover:text-blue-600'
            }`}
          >
            Projects
          </Link>
          <Link
            href="/contact"
            className={`font-medium ${
              isActive('/contact')
                ? 'text-blue-600'
                : 'text-gray-600 dark:text-gray-300 hover:text-blue-600'
            }`}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}