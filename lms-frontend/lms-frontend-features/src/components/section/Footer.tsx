'use client';

import React from "react";
import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Footer: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1, triggerOnce: true });

  return (
    <footer ref={ref as React.RefObject<HTMLElement>} className="w-full  bg-[#0d0d0d] text-gray-300 py-10 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-10 mb-10 text-center md:text-left transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Logo and Newsletter */}
          <div>
            <h2 className="text-white text-2xl font-semibold mb-2">super_learn</h2>
            <p className="text-sm mb-4">
              We are providing high-quality courses for about ten years.
            </p>
            <div className="relative w-full max-w-xs mx-auto md:mx-0">
              <input
                type="email"
                placeholder="Enter your email..."
                className="w-full p-3 rounded-md bg-[#1a1a1a] text-gray-200 outline-none border border-gray-700 focus:border-yellow-400 transition"
              />
              <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-yellow-400 hover:bg-yellow-500 text-black p-2 rounded-md transition">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Popular Courses */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-3">
              Popular Courses
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-yellow-400 cursor-pointer transition">
                Business finance
              </li>
              <li className="hover:text-yellow-400 cursor-pointer transition">
                Advanced design
              </li>
              <li className="hover:text-yellow-400 cursor-pointer transition">
                Web development
              </li>
              <li className="hover:text-yellow-400 cursor-pointer transition">
                Data visualization
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-3">Support</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-yellow-400 cursor-pointer transition">
                Help center
              </li>
              <li className="hover:text-yellow-400 cursor-pointer transition">
                Account information
              </li>
              <li className="hover:text-yellow-400 cursor-pointer transition">
                About
              </li>
              <li className="hover:text-yellow-400 cursor-pointer transition">
                Contact us
              </li>
            </ul>
          </div>

          {/* Need Help */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-3">Need help?</h3>
            <p className="text-sm">Call us directly?</p>
            <p className="text-yellow-400 font-medium">+12345678910</p>
            <p className="mt-2 text-sm">Need support?</p>
            <p className="text-yellow-400 font-medium">Help@domain.com</p>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="border-t border-gray-800 pt-4 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <span className="hover:text-yellow-400 cursor-pointer transition">
            Home
          </span>
          <span className="hover:text-yellow-400 cursor-pointer transition">
            Courses
          </span>
          <span className="hover:text-yellow-400 cursor-pointer transition">
            Instructors
          </span>
          <span className="hover:text-yellow-400 cursor-pointer transition">
            Testimonial
          </span>
          <span className="hover:text-yellow-400 cursor-pointer transition">
            Blog
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
