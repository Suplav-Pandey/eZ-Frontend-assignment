"use client"

import { useState } from "react"
import { Link } from "react-scroll"
import { Menu, X } from "lucide-react"

export default function Header({ contactRef }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed w-full top-0 z-50 bg-[#F9EDE9] border-b border-[#E85C0D]/20 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0">
            <h1 className="text-2xl font-bold text-[#1C3454]">V Films</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              to="hero"
              smooth={true}
              duration={500}
              className="text-[#1C3454] hover:text-[#E85C0D] cursor-pointer transition-colors"
            >
              Home
            </Link>
            <Link
              to="stats"
              smooth={true}
              duration={500}
              className="text-[#1C3454] hover:text-[#E85C0D] cursor-pointer transition-colors"
            >
              Stats
            </Link>
            <Link
              to="services"
              smooth={true}
              duration={500}
              className="text-[#1C3454] hover:text-[#E85C0D] cursor-pointer transition-colors"
            >
              Services
            </Link>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              className="text-[#1C3454] hover:text-[#E85C0D] cursor-pointer transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 rounded-md text-[#1C3454]">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2 animate-in slide-in-from-top-2">
            <Link
              to="hero"
              smooth={true}
              duration={500}
              onClick={() => setIsOpen(false)}
              className="block text-[#1C3454] hover:text-[#E85C0D] cursor-pointer py-2 transition-colors"
            >
              Home
            </Link>
            <Link
              to="stats"
              smooth={true}
              duration={500}
              onClick={() => setIsOpen(false)}
              className="block text-[#1C3454] hover:text-[#E85C0D] cursor-pointer py-2 transition-colors"
            >
              Stats
            </Link>
            <Link
              to="services"
              smooth={true}
              duration={500}
              onClick={() => setIsOpen(false)}
              className="block text-[#1C3454] hover:text-[#E85C0D] cursor-pointer py-2 transition-colors"
            >
              Services
            </Link>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              onClick={() => setIsOpen(false)}
              className="block text-[#1C3454] hover:text-[#E85C0D] cursor-pointer py-2 transition-colors"
            >
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
