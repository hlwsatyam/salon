'use client'

import { useState } from 'react'
import { Menu, X, Phone, MapPin, Instagram, Facebook } from 'lucide-react'
import Navigation from './Navigation'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-lg z-50">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="hidden md:flex justify-between items-center py-2 border-b">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600">
              <Phone className="w-4 h-4 mr-2" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-4 h-4 mr-2" />
              <span>Model Town, Karnal</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a  target='_blank'   href="https://www.instagram.com/mattunisexsalon?igsh=MTgwcmJ2anVodWthdg==" className="text-gray-600 hover:text-primary transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a target='_blank' href="https://www.facebook.com/share/17pgWeLmXQ/" className="text-gray-600 hover:text-primary transition">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="flex items-center   justify-between py-4">
          <div className="flex items-center">
            <div className="text-2xl font-playfair font-bold">
              <img
  src="https://i.ibb.co/7NzJHpm0/android-chrome-192x192.png"
  alt=""
  style={{
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    border: "2px solid #FFD700", // gold/yellow border
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    objectFit: "cover"
  }}
/>

            </div>
          </div>

          <Navigation isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          <div className="hidden md:block">
            <button className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}