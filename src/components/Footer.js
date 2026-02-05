/**
 * Footer Component
 * Author: Anodem Desmel <desmelanodem426@gmail.com>
 * 
 * This component displays the application footer with
 * copyright information and additional links.
 */

import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 py-8 mt-12 overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-400"></div>
      
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary-600 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4">
        <div className="text-center space-y-4">
          {/* Copyright */}
          <p className="text-sm font-medium">
            © {currentYear} To-Do List App. Crafted FOR
            <span className="inline-block mx-1 text-red-400 animate-bounce-subtle">UNITED KODERS</span>
            by{' '}
            <a
              href="mailto:desmelanodem426@gmail.com"
              className="text-primary-400 hover:text-primary-300 transition-colors underline decoration-2 underline-offset-2 font-semibold"
            >
              Anodem Desmel
            </a>
          </p>

          {/* Optional: Additional Links */}
          <div className="flex justify-center gap-6 text-xs font-medium">
            <a
              href="#privacy"
              className="hover:text-primary-400 transition-colors hover:underline underline-offset-2"
              aria-label="Privacy Policy"
            >
              Privacy
            </a>
            <span className="text-gray-600">•</span>
            <a
              href="#terms"
              className="hover:text-primary-400 transition-colors hover:underline underline-offset-2"
              aria-label="Terms of Service"
            >
              Terms
            </a>
            <span className="text-gray-600">•</span>
            <a
              href="#about"
              className="hover:text-primary-400 transition-colors hover:underline underline-offset-2"
              aria-label="About"
            >
              About
            </a>
          </div>

          {/* Tech Stack Badge */}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
