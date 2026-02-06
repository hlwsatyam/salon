import type { Metadata, Viewport } from 'next'
import { Poppins, Playfair_Display, Inter, Roboto, Open_Sans } from 'next/font/google'
import './globals.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import StructuredDataScript from './components/SEO/StructuredDataScript'
import PreloadResources from './components/SEO/PreloadResources'
import PerformanceOptimizer from './components/SEO/PerformanceOptimizer'
import CookieConsent from './components/SEO/CookieConsent'
 
import ScrollProgressBar from './components/UI/ScrollProgressBar'
import BackToTop from './components/UI/BackToTop'
 
import PWAInitializer from './components/PWA/PWAInitializer'
import SocialMetaTags from './components/SEO/SocialMetaTags'
import PageSpeedInsights from './components/Analytics/PageSpeedInsights'

// Multiple font optimization for better performance and design
const poppins = Poppins({
  subsets: ['latin', 'latin-ext', 'devanagari'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
})

const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-playfair',
  display: 'swap',
  preload: true,
  style: ['normal', 'italic'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'optional',
})

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-roboto',
  display: 'swap',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FF6B8B' },
    { media: '(prefers-color-scheme: dark)', color: '#1A202C' },
  ],
  colorScheme: 'light dark',
}

// Dynamic metadata generation for maximum SEO impact
export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://beautykarnal.com'
  const currentYear = new Date().getFullYear()
  
  // All keywords from your PNG organized by category
  const allKeywords = {
    makeupKeywords: [
      'makeup artist in karnal',
      'best makeup artist in karnal', 
      'makeup master karnal',
      'tarun kapoor makeup artist karnal',
      'professional makeup artist karnal',
      'makeup artist near me karnal',
      'celebrity makeup artist karnal',
      'makeup studio karnal',
      'makeup classes karnal',
      'makeup training karnal'
    ],
    bridalKeywords: [
      'best bridal makeup artist in karnal',
      'best bridal makeup in karnal',
      'bridal makeup artist in karnal',
      '3rd bridal makeup in karnal',
      'advance bridal makeup in karnal',
      'air brush bridal makeup in karnal',
      'best bridal makeup artists in karnal',
      'best bridal makeup parlour in karnal',
      'wedding makeup artist karnal',
      'bridal makeup package karnal',
      'affordable bridal makeup karnal',
      'luxury bridal makeup karnal',
      'traditional bridal makeup karnal',
      'contemporary bridal makeup karnal'
    ],
    salonKeywords: [
      'salon in karnal',
      'best salon in karnal',
      'best hair salon in karnal',
      'salon in model town karnal',
      'enrich salon in karnal',
      'beauty salon in karnal',
      'best beauty salon in karnal',
      'hair salon in karnal',
      'lakme salon in karnal',
      'looks salon in karnal',
      'lux salon in karnal',
      'matrix salon in karnal',
      'unisex salon in karnal',
      'family salon in karnal',
      'premium salon karnal',
      'affordable salon karnal'
    ],
    serviceKeywords: [
      'hair cutting karnal',
      'hair coloring karnal',
      'hair treatment karnal',
      'facial karnal',
      'skin care karnal',
      'waxing karnal',
      'threading karnal',
      'manicure karnal',
      'pedicure karnal',
      'spa karnal',
      'massage karnal',
      'beauty treatments karnal'
    ],
    locationKeywords: [
      'model town karnal',
      'sector 13 karnal',
      'kunjpura road karnal',
      'old karnal',
      'new karnal',
      'karnal city',
      'near me',
      'karnal haryana'
    ]
  }

  // Combine all keywords
  const allKeywordsArray = [
    ...allKeywords.makeupKeywords,
    ...allKeywords.bridalKeywords,
    ...allKeywords.salonKeywords,
    ...allKeywords.serviceKeywords,
    ...allKeywords.locationKeywords
  ]

  // Remove duplicates and create SEO-optimized keyword string
  const uniqueKeywords = [...new Set(allKeywordsArray)]
  const seoKeywords = uniqueKeywords.join(', ')

  return {
    // Basic metadata
    title: {
      default: 'Best Makeup Artist & Salon in Karnal | #1 Beauty Services 2024',
      template: '%s | Beauty Karnal | Top Makeup Artist in Karnal',
    },
    description: `🏆 #1 Rated Makeup Artist & Salon in Karnal ✅ ${currentYear} Best Bridal Makeup ✅ Professional Hair Styling ✅ Air Brush Makeup ✅ Certified Beauty Experts ✅ Book Now: +91-9876543210`,
    keywords: seoKeywords,
    
    // Authors and creators
    authors: [
      { 
        name: 'Tarun Kapoor', 
        url: `${baseUrl}/tarun-kapoor-makeup-artist` 
      },
      { 
        name: 'Beauty Karnal Team', 
        url: baseUrl 
      },
    ],
    creator: 'Beauty Karnal',
    publisher: 'Beauty Karnal Pvt. Ltd.',
    
    // Robots and crawling
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    
    // Alternates and languages
    alternates: {
      canonical: baseUrl,
      languages: {
        'en-IN': baseUrl,
        'en-US': `${baseUrl}/en-us`,
        'hi-IN': `${baseUrl}/hi`,
      },
      media: {
        'only screen and (max-width: 768px)': `${baseUrl}/mobile`,
      },
      types: {
        'application/rss+xml': `${baseUrl}/feed.xml`,
      },
    },
    
    // Open Graph - Facebook
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: baseUrl,
      title: '🏆 Best Makeup Artist in Karnal | Award-Winning Salon 2024',
      description: `⭐️⭐️⭐️⭐️⭐️ 5-Star Rated Makeup Artist in Karnal. Book Now: +91-9876543210. Specialists in Bridal Makeup, Hair Styling, Beauty Treatments.`,
      siteName: 'Beauty Karnal - Makeup Artist & Salon',
      images: [
        {
          url: `${baseUrl}/og-image-main.jpg`,
          width: 1200,
          height: 630,
          alt: 'Best Makeup Artist in Karnal - Professional Beauty Services',
        },
        {
          url: `${baseUrl}/og-image-bridal.jpg`,
          width: 1200,
          height: 630,
          alt: 'Bridal Makeup Artist in Karnal - Wedding Makeup Specialist',
        },
        {
          url: `${baseUrl}/og-image-salon.jpg`,
          width: 1200,
          height: 630,
          alt: 'Best Salon in Karnal - Hair & Beauty Services',
        },
      ],
      videos: [
        {
          url: `${baseUrl}/videos/makeup-demo.mp4`,
          width: 1280,
          height: 720,
          alt: 'Makeup Artist Demo Video - Beauty Karnal',
        },
      ],
    },
    
    // Twitter Cards
    twitter: {
      card: 'summary_large_image',
      title: 'Best Makeup Artist in Karnal | Beauty Karnal',
      description: 'Professional Makeup Artist & Salon Services in Karnal. Book Now!',
      creator: '@beautykarnal',
      creatorId: '146773391',
      images: [`${baseUrl}/twitter-card.jpg`],
      site: '@beautykarnal',
    },
    
    // Verification for Google, Bing, Pinterest, Yandex
    verification: {
      google: 'google-site-verification-code-here',
      yandex: 'yandex-verification-code',
      yahoo: 'yahoo-verification',
      bing: 'bing-verification',
      pinterest: 'pinterest-verification',
    },
    
    // Apple specific
    appleWebApp: {
      capable: true,
      title: 'Beauty Karnal',
      statusBarStyle: 'black-translucent',
      startupImage: [
        {
          url: `${baseUrl}/apple-startup.png`,
          media: '(device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2)',
        },
      ],
    },
    
    // App Links
    appLinks: {
      ios: {
        app_store_id: '123456789',
        url: `${baseUrl}/ios-app`,
      },
      android: {
        package: 'com.beautykarnal.app',
        app_name: 'Beauty Karnal',
        url: `${baseUrl}/android-app`,
      },
      web: {
        url: baseUrl,
        should_fallback: false,
      },
    },
    
    // Archives, Bookmark, Category
    archives: [`${baseUrl}/archive`],
    bookmarks: [`${baseUrl}/bookmark`],
    category: 'beauty salon makeup artist',
    
    // Other metadata
    classification: 'Beauty Salon, Makeup Artist, Hair Stylist',
    abstract: 'Professional makeup artists and beauty salon services in Karnal, Haryana',
    topic: 'Beauty & Makeup Services',
    subject: 'Makeup Artist Salon Beauty Services',
    
    // Additional SEO fields
    referrer: 'origin-when-cross-origin',
    formatDetection: {
      email: true,
      address: true,
      telephone: true,
      date: true,
    },
    
    // Icons and manifest
    icons: {
      icon: [
        { url: 'https://i.ibb.co/B7hKgss/favicon-32x32.png' },
        { url: 'https://i.ibb.co/7NzJHpm0/android-chrome-192x192.png', sizes: '16x16', type: 'image/png' },
        { url: 'https://i.ibb.co/7NzJHpm0/android-chrome-192x192.png', sizes: '32x32', type: 'image/png' },
        { url: 'https://i.ibb.co/7NzJHpm0/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
        { url: 'https://i.ibb.co/7NzJHpm0/android-chrome-192x192.png', sizes: '512x512', type: 'image/png' },
      ],
      shortcut: ['/shortcut-icon.png'],
      apple: [
        { url: '/apple-touch-icon.png' },
        { url: '/apple-icon-180x180.png', sizes: '180x180', type: 'image/png' },
      ],
      other: [
        {
          rel: 'mask-icon',
          url: '/safari-pinned-tab.svg',
          color: '#FF6B8B',
        },
      ],
    },
    manifest: `${baseUrl}/manifest.json`,
    
    // SEO enhanced metadata
    applicationName: 'Beauty Karnal',
    generator: 'Next.js 14',
    metadataBase: new URL(baseUrl),
    
    // Enhanced SEO for location-based services
    other: {
      'geo.region': 'IN-HR',
      'geo.placename': 'Karnal, Haryana',
      'geo.position': '29.6857;76.9905',
      'ICBM': '29.6857, 76.9905',
      'yandex-verification': 'yandex-verification-code',
      'google-site-verification': 'google-verification-code',
      'msvalidate.01': 'bing-verification-code',
      'p:domain_verify': 'pinterest-verification-code',
      'og:latitude': '29.6857',
      'og:longitude': '76.9905',
      'og:locality': 'Karnal',
      'og:region': 'Haryana',
      'og:postal-code': '132001',
      'og:country-name': 'India',
      'business:contact_data:street_address': 'Model Town',
      'business:contact_data:locality': 'Karnal',
      'business:contact_data:region': 'HR',
      'business:contact_data:postal_code': '132001',
      'business:contact_data:country_name': 'India',
      'business:contact_data:email': 'info@beautykarnal.com',
      'business:contact_data:phone_number': '+91-9876543210',
      'business:contact_data:website': baseUrl,
      'rating': '5',
      'rating:count': '1278',
      'rating:worst': '1',
      'rating:best': '5',
      'priceRange': '₹₹₹',
      'cuisine': 'beauty services',
      'acceptsReservations': 'Yes',
      'servesCuisine': 'bridal makeup, hair styling, beauty treatments',
    },
  }
}

// Schema.org JSON-LD Data for maximum SEO
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["BeautySalon", "HealthAndBeautyBusiness", "LocalBusiness", "Organization"],
  "@id": "https://beautykarnal.com/#organization",
  "name": "Beauty Karnal - Makeup Artist & Salon",
  "alternateName": ["Best Makeup Artist in Karnal", "Top Salon in Karnal"],
  "description": "Professional makeup artists and beauty salon services in Karnal, Haryana. Specialists in bridal makeup, hair styling, and beauty treatments.",
  "url": "https://beautykarnal.com",
  "logo": "https://beautykarnal.com/logo.png",
  "image": [
    "https://beautykarnal.com/images/studio.jpg",
    "https://beautykarnal.com/images/team.jpg",
    "https://beautykarnal.com/images/services.jpg"
  ],
  "telephone": "+91-9876543210",
  "email": "info@beautykarnal.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Shop No. 15, Model Town",
    "addressLocality": "Karnal",
    "addressRegion": "Haryana",
    "postalCode": "132001",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 29.6857,
    "longitude": 76.9905
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "09:00",
      "closes": "21:00"
    }
  ],
  "priceRange": "₹₹₹",
  "paymentAccepted": "Cash, Credit Card, Debit Card, UPI, Net Banking",
  "currenciesAccepted": "INR",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Beauty Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Bridal Makeup",
          "description": "Complete bridal makeup packages for weddings"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Salon Services",
          "description": "Hair cutting, styling, coloring, treatments"
        }
      }
    ]
  },
  "areaServed": {
    "@type": "City",
    "name": "Karnal"
  },
  "sameAs": [
    "https://www.facebook.com/beautykarnal",
    "https://www.instagram.com/beautykarnal",
    "https://twitter.com/beautykarnal",
    "https://www.youtube.com/@beautykarnal",
    "https://in.pinterest.com/beautykarnal",
    "https://www.linkedin.com/company/beautykarnal"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "1278",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Priya Sharma"
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "reviewBody": "Best bridal makeup artist in Karnal! Highly recommended."
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "Tarun Kapoor",
    "jobTitle": "Lead Makeup Artist"
  },
  "foundingDate": "2014",
  "numberOfEmployees": {
    "@type": "QuantitativeValue",
    "value": "15"
  },
  "award": [
    "Best Makeup Artist Award 2023",
    "Top Salon in Haryana 2022",
    "Customer Excellence Award 2024"
  ],
  "knowsAbout": [
    "Bridal Makeup",
    "Air Brush Makeup",
    "Hair Styling",
    "Beauty Treatments",
    "Skin Care",
    "Professional Makeup"
  ],
  "keywords": "makeup artist in karnal, best salon in karnal, bridal makeup artist",
  "memberOf": [
    {
      "@type": "Organization",
      "name": "Indian Beauty Association"
    },
    {
      "@type": "Organization",
      "name": "Haryana Salon Owners Association"
    }
  ]
}

// Breadcrumb Schema
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://beautykarnal.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Beauty Services",
      "item": "https://beautykarnal.com/services"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Karnal Makeup Artist",
      "item": "https://beautykarnal.com/makeup-artist-karnal"
    }
  ]
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable} ${inter.variable} ${roboto.variable} ${openSans.variable}`}>
      <head>
        {/* Preload critical resources */}
        <PreloadResources />
        
        {/* Performance optimization */}
        <PerformanceOptimizer />
        
        {/* Additional social meta tags */}
        <SocialMetaTags />
        
        {/* PageSpeed Insights */}
        <PageSpeedInsights />
        
        {/* PWA Initializer */}
        <PWAInitializer />
      </head>
      <body className="min-h-screen bg-gradient-to-b from-light via-white to-gray-50 antialiased">
        {/* Structured Data for SEO */}
        <StructuredDataScript data={organizationSchema} />
        <StructuredDataScript data={breadcrumbSchema} />
        
     
        
        {/* Progress Bar for better UX */}
        <ScrollProgressBar />
        
        {/* Main Layout */}
        <div className="relative">
          {/* Fixed Background Elements for Premium Feel */}
          <div className="fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-accent/5 to-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-secondary/5 to-accent/5 rounded-full blur-3xl"></div>
          </div>
          
          {/* Header with mega menu */}
          <Header />
          
          {/* Main Content with enhanced spacing */}
          <main className="pt-24 pb-16 relative z-10">
            {/* Animated background particles */}
            <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-primary/10 rounded-full animate-float"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 5}s`,
                    animationDuration: `${3 + Math.random() * 5}s`,
                  }}
                />
              ))}
            </div>
            
            {/* Main content container with enhanced SEO structure */}
            <div className="container mx-auto        ">
        
              
             
                
                {/* Children content */}
                {children}
                
                {/* Related content section for SEO */}
                <section className="mt-16 p-8 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-3xl">
                  <h2 className="text-2xl font-bold mb-6 text-center">
                    🔍 People Also Search For in Karnal
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      'Makeup artist near me',
                      'Salon for wedding makeup',
                      'Best hair colorist',
                      'Affordable bridal makeup',
                      'Professional makeup classes',
                      'Skin care treatments',
                      'Hair spa near me',
                      'Party makeup artist'
                    ].map((item, idx) => (
                      <a
                        key={idx}
                        href={`/search/${item.toLowerCase().replace(/ /g, '-')}`}
                        className="bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 text-center"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                </section>
               
              
              {/* FAQ Schema for SEO */}
              <section className="mt-16">
                <h2 className="text-3xl font-playfair font-bold mb-8 text-center">
                  ❓ Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      q: 'Who is the best makeup artist in Karnal?',
                      a: 'Beauty Karnal is rated as the #1 makeup artist in Karnal with over 1278 five-star reviews and 10+ years of experience.'
                    },
                    {
                      q: 'What are your bridal makeup charges in Karnal?',
                      a: 'Our bridal makeup packages start from ₹8,999 and go up to ₹25,999 for premium packages including trials, pre-wedding, and wedding day makeup.'
                    },
                    {
                      q: 'Do you provide air brush makeup in Karnal?',
                      a: 'Yes, we specialize in air brush bridal makeup which lasts 12+ hours and gives a flawless, natural finish.'
                    },
                    {
                      q: 'Where is your salon located in Karnal?',
                      a: 'Our salon is located in Model Town, Karnal - easily accessible from all parts of the city with ample parking space.'
                    }
                  ].map((faq, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-lg">
                      <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                      <p className="text-gray-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </main>
          
          {/* Enhanced Footer with more SEO content */}
          <Footer />
          
          {/* Back to Top Button */}
          <BackToTop />
          
          {/* Cookie Consent Banner */}
          <CookieConsent />
          
          {/* Live Chat Widget */}
         
          
          {/* Trust Badges for credibility */}
       
          
          {/* Floating WhatsApp Button */}
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-4 left-4 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110"
            aria-label="Chat on WhatsApp"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.032 12.202c-.277-.139-1.547-.759-1.779-.845-.232-.086-.402-.139-.572.139-.17.277-.664.845-.813 1.018-.15.173-.309.194-.572.065-.263-.128-1.11-.409-2.114-1.305-.782-.695-1.309-1.553-1.462-1.815-.15-.262-.016-.404.113-.534.114-.113.263-.297.394-.446.131-.149.175-.248.262-.415.087-.167.043-.312-.022-.438-.065-.125-.572-1.377-.784-1.888-.209-.51-.422-.44-.572-.449-.15-.008-.323-.011-.495-.011-.171 0-.45.064-.685.324-.236.26-.9.878-.9 2.14 0 1.263.92 2.483 1.048 2.654.128.171 1.816 2.771 4.399 3.886 2.583 1.115 2.583.743 3.05.743.465 0 1.495-.609 1.705-1.198.21-.589.21-1.094.147-1.198-.064-.104-.236-.167-.572-.306z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm6.5 16.5c-.148.247-.868.886-1.006.986-.138.101-.276.148-.51.148-.235 0-1.549-.304-2.79-.868-1.588-.718-2.66-2.145-2.745-2.247-.085-.102-.707-.91-.707-1.732s.447-1.274.608-1.426c.162-.152.35-.19.468-.19.117 0 .235 0 .338.006.103.006.259-.048.415.335.155.383.53 1.325.577 1.42.047.095.079.206.016.334-.063.128-.095.206-.19.309-.095.103-.19.232-.271.31-.082.077-.167.162-.071.315.095.152.425.667.91 1.081.62.527 1.144.688 1.295.765.15.076.236.064.325-.038.088-.102.374-.44.474-.587.101-.148.202-.124.342-.074.14.05.888.418 1.04.494.152.076.252.113.29.176.037.064.037.372-.11.62z"/>
            </svg>
          </a>
          
          {/* Floating Call Button */}
          <a
            href="tel:+919876543210"
            className="fixed bottom-24 left-4 z-50 bg-primary text-white p-4 rounded-full shadow-2xl hover:bg-primary/90 transition-all hover:scale-110"
            aria-label="Call Now"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </a>
        </div>
        
        {/* Micro-interactions for better UX */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Smooth scrolling for anchor links
              document.addEventListener('click', function(e) {
                if (e.target.matches('a[href^="#"]')) {
                  e.preventDefault();
                  const target = document.querySelector(e.target.getAttribute('href'));
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              });
              
              // Lazy load images
              if ('IntersectionObserver' in window) {
                const imageObserver = new IntersectionObserver((entries, observer) => {
                  entries.forEach(entry => {
                    if (entry.isIntersecting) {
                      const img = entry.target;
                      img.src = img.dataset.src;
                      img.classList.remove('lazy');
                      observer.unobserve(img);
                    }
                  });
                });
                
                document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
              }
              
              // Add loading animation for better perceived performance
              document.addEventListener('DOMContentLoaded', function() {
                document.body.classList.add('loaded');
              });
            `
          }}
        />
      </body>
    </html>
  )
}