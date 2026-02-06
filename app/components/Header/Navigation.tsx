'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Users, Phone, Scissors, ChevronDown } from 'lucide-react'

interface NavigationProps {
  isMenuOpen: boolean
  setIsMenuOpen: (isOpen: boolean) => void
}

export default function Navigation({ isMenuOpen, setIsMenuOpen }: NavigationProps) {
  const pathname = usePathname()
  const [servicesOpen, setServicesOpen] = useState(false)

  const navigationItems = [
    {
      name: 'Home',
      href: '/',
      icon: <Home className="w-4 h-4 md:w-5 md:h-5" />,
      keywords: ['makeup artist in karnal', 'best salon in karnal']
    },
    {
      name: 'About',
      href: '/about',
      icon: <Users className="w-4 h-4 md:w-5 md:h-5" />,
      keywords: ['about makeup artist karnal', 'professional makeup artists']
    },
    {
      name: 'Academy',
      href: '/academy',
      icon: <Scissors className="w-4 h-4 md:w-5 md:h-5" />,
      keywords: ['about makeup artist karnal', 'professional makeup artists']
    },
    {
      name: 'Services',
      href: '#services',
      icon: <Scissors className="w-4 h-4 md:w-5 md:h-5" />,
      submenu: [
        { name: 'Bridal Makeup', href: '/services#bridal', keyword: 'bridal makeup artist in karnal' },
        { name: 'Salon Services', href: '/services#salon', keyword: 'salon in karnal' },
        { name: 'Hair Styling', href: '/services#hair', keyword: 'hair salon in karnal' },
        { name: 'Air Brush Makeup', href: '/services#airbrush', keyword: 'air brush bridal makeup in karnal' },
      ]
    },
    {
      name: 'Contact',
      href: '/contact',
      icon: <Phone className="w-4 h-4 md:w-5 md:h-5" />,
      keywords: ['contact makeup artist karnal', 'salon appointment karnal']
    },
  ]

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-8">
        {navigationItems.map((item) => (
          <div key={item.name} className="relative group">
            {item.submenu ? (
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all ${
                  pathname === item.href || pathname.includes('services')
                    ? 'text-primary font-semibold'
                    : 'text-gray-700 hover:text-primary'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
            ) : (
              <Link
                href={item.href}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all ${
                  pathname === item.href
                    ? 'text-primary font-semibold bg-primary/10'
                    : 'text-gray-700 hover:text-primary hover:bg-gray-100'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            )}

            {/* Services Dropdown */}
            {item.submenu && (
              <div 
                className={`absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 transition-all duration-300 ${
                  servicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
                }`}
              >
                <div className="p-2">
                  {item.submenu.map((subItem) => (
                    <Link
                      key={subItem.name}
                      href={subItem.href}
                      className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-50 transition-all group"
                      onClick={() => {
                        setServicesOpen(false)
                        setIsMenuOpen(false)
                      }}
                    >
                      <span className="font-medium text-gray-800 group-hover:text-primary">
                        {subItem.name}
                      </span>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {subItem.keyword.split(' ')[0]}
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="border-t border-gray-200 p-4 bg-gray-50 rounded-b-xl">
                  <p className="text-xs text-gray-500 mb-2">Popular Searches:</p>
                  <div className="flex flex-wrap gap-1">
                    <span className="text-xs bg-white px-2 py-1 rounded border">makeup master karnal</span>
                    <span className="text-xs bg-white px-2 py-1 rounded border">best beauty salon in karnal</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Mobile Navigation Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden ${
          isMenuOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black transition-opacity ${
            isMenuOpen ? 'opacity-50' : 'opacity-0'
          }`}
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute right-0 top-0 h-full w-80 bg-white shadow-2xl transform transition-transform ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 bg-white">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-dark">Menu</h2>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-2">
              {navigationItems.map((item) => (
                <div key={item.name}>
                  {item.submenu ? (
                    <>
                      <button
                        onClick={() => setServicesOpen(!servicesOpen)}
                        className="flex items-center justify-between w-full p-4 rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center space-x-3">
                          {item.icon}
                          <span className="font-medium">{item.name}</span>
                        </div>
                        <ChevronDown className={`w-5 h-5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {servicesOpen && (
                        <div className="ml-8 mt-2 space-y-2 border-l-2 border-primary/20 pl-4">
                          {item.submenu.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              <span>{subItem.name}</span>
                              <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded">
                                Popular
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`flex items-center space-x-3 p-4 rounded-lg transition-all ${
                        pathname === item.href
                          ? 'bg-primary/10 text-primary font-semibold'
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.icon}
                      <span>{item.name}</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile SEO Keywords */}
            <div className="mt-8 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl">
              <h3 className="font-bold text-sm mb-3 text-gray-700">Search Us As:</h3>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-white px-3 py-1 rounded-full border">
                  makeup artist karnal
                </span>
                <span className="text-xs bg-white px-3 py-1 rounded-full border">
                  best salon karnal
                </span>
                <span className="text-xs bg-white px-3 py-1 rounded-full border">
                  bridal makeup
                </span>
              </div>
            </div>

            {/* Mobile Contact Info */}
            <div className="mt-8 p-4 bg-gray-50 rounded-xl">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Phone className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Call Now</p>
                    <p className="font-semibold">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-semibold">Model Town, Karnal</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}