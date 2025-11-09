"use client"

export default function Footer() {
  return (
    <footer className="bg-[#1C3454] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-xl font-bold mb-4">V Films</h4>
            <p className="text-gray-300">
              Professional creative studio specializing in film production and visual storytelling.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#hero" className="hover:text-[#E85C0D] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#E85C0D] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#E85C0D] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <p className="text-gray-300">Email: info@vfilms.com</p>
            <p className="text-gray-300">Phone: +1 (555) 123-4567</p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <p className="text-center text-gray-400">&copy; 2025 V Films. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
