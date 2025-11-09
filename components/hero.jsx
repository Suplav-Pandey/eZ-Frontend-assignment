"use client"

import { Link } from "react-scroll"

export default function Hero({ contactRef }) {
  return (
    <section id="hero" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="inline-block px-4 py-2 bg-[#E85C0D]/10 rounded-full mb-4">
            <span className="text-[#E85C0D] font-semibold text-sm">Welcome to V Films</span>
          </div>
        </div>

        <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#1C3454] mb-6 leading-tight">
          Storytelling Through Film
        </h2>

        <p className="text-lg sm:text-xl text-[#1C3454]/70 mb-12 max-w-2xl mx-auto">
          We bring your vision to life with award-winning creative direction, cinematography, and production excellence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="px-8 py-4 bg-[#E85C0D] text-white rounded-lg font-semibold hover:bg-[#E85C0D]/90 cursor-pointer transition-colors"
          >
            Get Started
          </Link>
          <button className="px-8 py-4 border-2 border-[#1C3454] text-[#1C3454] rounded-lg font-semibold hover:bg-[#1C3454] hover:text-white transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}
