import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Best Makeup Artist in Karnal | Beauty Salon Karnal',
  description: 'Contact the best makeup artist and salon in Karnal. Book appointments for bridal makeup, hair styling, beauty services. Call +91 98765 43210',
  keywords: 'contact makeup artist karnal, salon appointment karnal, bridal makeup booking karnal, beauty salon contact karnal',
}

export default function ContactPage() {
  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone Number",
      details: "+91 98765 43210",
      subtitle: "Call for appointments"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Address",
      details: "info@beautykarnal.com",
      subtitle: "Response within 24 hours"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Salon Location",
      details: "Model Town, Karnal",
      subtitle: "Near main market, easy parking"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Working Hours",
      details: "9:00 AM - 9:00 PM",
      subtitle: "7 days a week"
    }
  ]

  const serviceAreas = [
    "Karnal City Center",
    "Model Town Karnal",
    "Sector 13 Karnal",
    "Kunjpura Road",
    "Old Karnal",
    "New Karnal"
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Schema for Local Business */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact Beauty Karnal",
            "description": "Contact the best makeup artist in Karnal",
            "telephone": "+91-9876543210",
            "email": "info@beautykarnal.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Model Town",
              "addressLocality": "Karnal",
              "addressRegion": "Haryana",
              "postalCode": "132001",
              "addressCountry": "IN"
            }
          })
        }}
      />

      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-playfair font-bold text-dark mb-4">
          Contact <span className="text-primary">Best Makeup Artist</span> in Karnal
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Book appointments with the top-rated salon and makeup artists in Karnal
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div>
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold mb-8 text-dark">Get In Touch</h2>
            
            <div className="space-y-6 mb-8">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <p className="text-gray-800 text-lg">{item.details}</p>
                    <p className="text-gray-500 text-sm">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Service Areas */}
            <div className="mt-8">
              <h3 className="font-bold text-lg mb-4">Service Areas in Karnal</h3>
              <div className="flex flex-wrap gap-2">
                {serviceAreas.map((area, index) => (
                  <span key={index} className="bg-gray-100 px-4 py-2 rounded-full">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* SEO Keywords Section */}
          <div className="mt-8 bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-2xl">
            <h3 className="font-bold text-lg mb-4">🔍 Search For Us</h3>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white px-3 py-1 rounded-full text-sm">
                makeup artist in karnal contact
              </span>
              <span className="bg-white px-3 py-1 rounded-full text-sm">
                best salon in karnal phone number
              </span>
              <span className="bg-white px-3 py-1 rounded-full text-sm">
                bridal makeup artist appointment
              </span>
              <span className="bg-white px-3 py-1 rounded-full text-sm">
                salon in model town karnal address
              </span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold mb-8 text-dark">
            <MessageSquare className="inline w-6 h-6 mr-2 text-primary" />
            Send a Message
          </h2>
          
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Full Name *</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Phone Number *</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                  placeholder="+91 98765 43210"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                placeholder="your@email.com"
              />
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">Service Interested In *</label>
              <select 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                required
              >
                <option value="">Select a service</option>
                <option value="bridal-makeup">Bridal Makeup</option>
                <option value="salon-services">Salon Services</option>
                <option value="hair-styling">Hair Styling</option>
                <option value="skin-care">Skin Care</option>
                <option value="airbrush-makeup">Air Brush Makeup</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">Message *</label>
              <textarea 
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                placeholder="Tell us about your requirements..."
                required
              />
            </div>
            
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Send Message & Book Appointment
            </button>
          </form>

          {/* Quick Contact CTA */}
          <div className="mt-8 p-6 bg-gradient-to-r from-primary to-secondary rounded-2xl text-center">
            <p className="text-white text-lg font-bold mb-2">
              Need Immediate Assistance?
            </p>
            <a 
              href="tel:+919876543210" 
              className="inline-block bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition"
            >
              📞 Call Now: +91 98765 43210
            </a>
          </div>
        </div>
      </div>

      {/* Map Location */}
      <div className="mt-16">
        <h2 className="text-3xl font-playfair font-bold text-center mb-8">
          Find Our <span className="text-primary">Salon in Karnal</span>
        </h2>
        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
          <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
              <p className="text-xl font-bold">📍 Model Town, Karnal</p>
              <p className="text-gray-600">Near Main Market, Opposite City Mall</p>
              <p className="text-gray-500">Easy Parking Available | Landmark: Red Building</p>
            </div>
          </div>
          
          {/* Local Keywords */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <span className="bg-white px-4 py-2 rounded-full shadow">
              salon in model town karnal
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow">
              best makeup artist near me
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow">
              beauty parlour karnal location
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow">
              lakme salon karnal address
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}