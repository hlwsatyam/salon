import HeroCarousel from './components/HeroCarousel/HeroCarousel'
import Testimonials from './components/Testimonials/Testimonials'
import { Award, Clock, Shield, Star } from 'lucide-react'

export default function Home() {
  const services = [
    {
      title: "Bridal Makeup",
      description: "Best bridal makeup artist in Karnal with advance techniques",
      keywords: "bridal makeup artist in karnal, best bridal makeup in karnal",
      icon: <Star className="w-8 h-8" />
    },
    {
      title: "Salon Services",
      description: "Complete salon services including hair, skin, and beauty",
      keywords: "salon in karnal, best salon in karnal, hair salon in karnal",
      icon: <Award className="w-8 h-8" />
    },
    {
      title: "Air Brush Makeup",
      description: "Professional air brush bridal makeup in Karnal",
      keywords: "air brush bridal makeup in karnal, advance bridal makeup",
      icon: <Shield className="w-8 h-8" />
    },
    {
      title: "Quick Services",
      description: "Same day appointments and quick beauty services",
      keywords: "makeup artist in karnal, beauty salon in karnal",
      icon: <Clock className="w-8 h-8" />
    }
  ]

  const featuredKeywords = [
    "makeup artist in karnal",
    "best makeup artist in karnal",
    "makeup master karnal",
    "bridal makeup artist in karnal",
    "salon in karnal",
    "best salon in karnal",
    "hair salon in karnal",
    "beauty salon in karnal",
    "lakme salon in karnal",
    "matrix salon in karnal"
  ]

  return (
    <>
      {/* Schema markup for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BeautySalon",
            "name": "Beauty Karnal",
            "description": "Professional makeup artists and salon in Karnal",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Karnal",
              "addressRegion": "Haryana",
              "postalCode": "132001"
            },
            "telephone": "+91-9876543210",
            "openingHours": "Mo-Su 09:00-21:00",
            "priceRange": "$$"
          })
        }}
      />

      {/* Hero Section */}
      <section className="mb-16">
        <HeroCarousel />
      </section>

      {/* SEO Keywords Section */}
      <section className="container mx-auto   mb-16">
        <h2 className="text-3xl font-playfair font-bold text-center mb-8 text-dark">
          Top Beauty Services in <span className="text-primary">Karnal</span>
        </h2>
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-8 rounded-2xl">
          <div className="flex flex-wrap justify-center gap-3">
            {featuredKeywords.map((keyword, index) => (
              <span 
                key={index}
                className="bg-white px-4 py-2 rounded-full shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 hover:border-primary"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-4 mb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="text-primary mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-dark">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="text-sm text-gray-500">
                <strong>Keywords:</strong> {service.keywords}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-secondary py-2 mb-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-playfair font-bold !text-black mb-4">
            Ready for Your Transformation?
          </h2>
          <p className="text-xl !text-black mb-8">
            Book with the best makeup artist in Karnal today!
          </p>
          <button className="bg-white text-primary px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl">
            Book Now +91 98765 43210
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Location & Contact Quick Info */}
      <section className="container mx-auto px-4 mb-16">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-playfair font-bold text-center mb-8">
            Find Us in <span className="text-primary">Karnal</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="font-bold text-lg mb-2">📍 Location</h3>
              <p className="text-gray-600">Model Town, Karnal</p>
              <p className="text-sm text-gray-500">Near main market</p>
            </div>
            <div className="text-center">
              <h3 className="font-bold text-lg mb-2">🕒 Timing</h3>
              <p className="text-gray-600">9:00 AM - 9:00 PM</p>
              <p className="text-sm text-gray-500">7 days a week</p>
            </div>
            <div className="text-center">
              <h3 className="font-bold text-lg mb-2">📞 Contact</h3>
              <p className="text-gray-600">+91 98765 43210</p>
              <p className="text-sm text-gray-500">WhatsApp available</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}