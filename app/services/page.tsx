import { Sparkles, Scissors, Brush, Zap, Star, Shield } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Beauty & Makeup Services in Karnal | Salon & Bridal Makeup',
  description: 'Complete beauty services in Karnal: Bridal makeup, salon services, hair styling, air brush makeup, skin care. Best makeup artist in Karnal.',
  keywords: 'makeup services karnal, salon services karnal, bridal makeup packages, hair salon karnal, beauty treatments',
}

export default function ServicesPage() {
  const services = [
    {
      id: 'bridal',
      title: 'Bridal Makeup',
      description: 'Complete bridal makeup packages for weddings &amp; pre-wedding functions',
      icon: <Sparkles className="w-8 h-8" />,
      features: [
        'Traditional Bridal Makeup',
        'Air Brush Makeup',
        'Advance Bridal Makeup',
        '3D Bridal Makeup',
        'Trial Sessions',
        'Makeup for Family'
      ],
      keywords: ['bridal makeup artist in karnal', 'best bridal makeup in karnal', 'air brush bridal makeup in karnal'],
      popular: true
    },
    {
      id: 'salon',
      title: 'Salon Services',
      description: 'Complete salon services for men and women with premium products',
      icon: <Scissors className="w-8 h-8" />,
      features: [
        'Hair Cutting & Styling',
        'Hair Coloring',
        'Hair Treatment',
        'Facial & Cleanup',
        'Waxing & Threading',
        'Manicure & Pedicure'
      ],
      keywords: ['salon in karnal', 'best salon in karnal', 'beauty salon in karnal'],
      popular: true
    },
    {
      id: 'hair',
      title: 'Hair Styling',
      description: 'Professional hair services by certified hair stylists',
      icon: <Brush className="w-8 h-8" />,
      features: [
        'Hair Cutting',
        'Hair Coloring',
        'Hair Smoothening',
        'Keratin Treatment',
        'Hair Spa',
        'Bridal Hairstyling'
      ],
      keywords: ['hair salon in karnal', 'best hair salon in karnal', 'hair stylist karnal'],
      popular: true
    },
    {
      id: 'airbrush',
      title: 'Air Brush Makeup',
      description: 'Professional air brush makeup for long-lasting and flawless finish',
      icon: <Zap className="w-8 h-8" />,
      features: [
        'HD Air Brush Makeup',
        'Waterproof Finish',
        'Long Lasting (12+ hours)',
        'Suitable for All Skin Types',
        'Natural Look',
        'Quick Application'
      ],
      keywords: ['air brush bridal makeup in karnal', 'makeup master karnal', 'professional makeup karnal'],
      popular: true
    },
    {
      id: 'makeup',
      title: 'Party & Event Makeup',
      description: 'Makeup services for parties, events, and special occasions',
      icon: <Star className="w-8 h-8" />,
      features: [
        'Party Makeup',
        'Engagement Makeup',
        'Reception Makeup',
        'Photoshoot Makeup',
        'Sangeet Makeup',
        'Guest Makeup'
      ],
      keywords: ['makeup artist in karnal', 'best makeup artist in karnal', 'party makeup karnal'],
      popular: true
    },
    {
      id: 'skin',
      title: 'Skin Care',
      description: 'Professional skin treatments and therapies',
      icon: <Shield className="w-8 h-8" />,
      features: [
        'Facial Treatments',
        'Skin Cleanup',
        'Chemical Peels',
        'Derma Planning',
        'Skin Brightening',
        'Acne Treatment'
      ],
      keywords: ['beauty salon in karnal', 'skin care karnal', 'facial karnal'],
      popular: false
    }
  ]

  const brandServices = [
    {
      name: 'Lakme Salon',
      description: 'Certified Lakme salon services',
      keyword: 'lakme salon in karnal'
    },
    {
      name: 'Matrix Salon',
      description: 'Professional Matrix hair services',
      keyword: 'matrix salon in karnal'
    },
    {
      name: 'L\'Oreal Salon',
      description: 'L\'Oreal professional treatments',
      keyword: 'loreal salon karnal'
    }
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Schema for Services */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Beauty Salon",
            "provider": {
              "@type": "BeautySalon",
              "name": "Beauty Karnal"
            },
            "areaServed": {
              "@type": "City",
              "name": "Karnal"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Beauty Services",
              "itemListElement": services.map(service => ({
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": service.title,
                  "description": service.description
                }
              }))
            }
          })
        }}
      />

      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-playfair font-bold text-dark mb-6">
          Premium <span className="text-primary">Beauty Services</span> in Karnal
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Professional makeup and salon services by certified experts. Book the best makeup artist in Karnal for your special occasions.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {services.map((service) => (
          <div 
            key={service.id}
            id={service.id}
            className={`bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 ${
              service.popular ? 'border-primary' : 'border-gray-100'
            }`}
          >
            {service.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </span>
              </div>
            )}
            
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="text-primary mr-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-dark">{service.title}</h3>
              </div>
              
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <div className="mb-6">
                <h4 className="font-bold text-gray-700 mb-3">Services Include:</h4>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-6 border-t border-gray-200">
                <h4 className="font-bold text-sm text-gray-500 mb-2">Search Keywords:</h4>
                <div className="flex flex-wrap gap-2">
                  {service.keywords.map((keyword, index) => (
                    <span 
                      key={index}
                      className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full hover:bg-primary/10 hover:text-primary transition cursor-pointer"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
              
              <button className="w-full mt-6 bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all">
                Book {service.title}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Brand Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-playfair font-bold text-center mb-8">
          Certified <span className="text-primary">Brand Services</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {brandServices.map((brand) => (
            <div key={brand.name} className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold mb-2">{brand.name}</h3>
              <p className="text-gray-600 mb-4">{brand.description}</p>
              <div className="text-sm text-primary font-medium">
                Keyword: {brand.keyword}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing CTA */}
      <div className="bg-black from-primary to-secondary rounded-2xl p-8 text-center text-white">
        <h2 className="text-3xl font-playfair font-bold mb-4">
          Get Best Prices in Karnal
        </h2>
        <p className="text-xl mb-6">
          Contact us for customized packages and special offers
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a 
            href="tel:+919876543210"
            className="bg-red-400 text-primary px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition"
          >
            📞 Call for Pricing
          </a>
          <a 
            href="/contact"
            className="bg-white/20 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/30 transition"
          >
            📝 Get Quote Online
          </a>
        </div>
      </div>

      {/* SEO Keywords Section */}
      <div className="mt-16 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
        <h2 className="text-2xl font-playfair font-bold text-center mb-8">
          🏆 Why We're the Best Service Provider in Karnal
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl">
            <h3 className="font-bold text-lg mb-4">Our Expertise</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                <span>10+ Years Experience</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                <span>Certified Professionals</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                <span>Premium Products</span>
              </li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-xl">
            <h3 className="font-bold text-lg mb-4">Search Us For</h3>
            <div className="flex flex-wrap gap-2">
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                makeup artist in karnal price
              </span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                best salon in karnal for bridal
              </span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                hair salon in karnal near me
              </span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                beauty parlour services karnal
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}