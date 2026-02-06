import { Facebook, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ]

  const services = [
    "Bridal Makeup",
    "Air Brush Makeup",
    "Hair Styling",
    "Salon Services",
    "Skin Care",
    "Beauty Treatments"
  ]

  const popularKeywords = [
    "makeup artist in karnal",
    "best salon in karnal",
    "bridal makeup artist in karnal",
    "hair salon in karnal",
    "beauty salon in karnal",
    "lakme salon in karnal",
    "makeup master karnal"
  ]

  return (
    <footer className="bg-gradient-to-b from-yellow-500 to-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-playfair font-bold mb-6">
              <span className="text-primary">Beauty</span>
              <span className="text-white">Karnal</span>
            </div>
            <p className="text-gray-300 mb-6">
              Best makeup artists and salon services in Karnal. Professional beauty services with 10+ years of excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-pink-600 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-red-600 transition">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-primary transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-300 hover:text-primary transition">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <Phone className="w-5 h-5 text-primary mr-3 mt-1" />
                <div>
                  <p className="font-semibold">Call Us</p>
                  <p className="text-gray-300">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-5 h-5 text-primary mr-3 mt-1" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-300">info@beautykarnal.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-primary mr-3 mt-1" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-gray-300">Model Town, Karnal</p>
                  <p className="text-gray-400 text-sm">Near main market</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SEO Keywords Section */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <h3 className="text-lg font-bold mb-4 text-center">
            🔍 Popular Search Terms for Karnal Beauty Services
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {popularKeywords.map((keyword, index) => (
              <span 
                key={index}
                className="bg-white/10 px-3 py-1 rounded-full text-sm hover:bg-white/20 transition cursor-pointer"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Beauty Karnal. All rights reserved. | 
            Best Makeup Artist in Karnal | Top Salon in Model Town
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Website optimized for SEO with keywords: makeup artist karnal, salon karnal, bridal makeup karnal
          </p>
        </div>
      </div>
    </footer>
  )
}