import { Award, Users, Calendar, Trophy, Sparkles } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Best Makeup Artist in Karnal | Professional Beauty Experts',
  description: 'Learn about our team of certified makeup artists and beauty experts in Karnal. 10+ years experience in bridal makeup, salon services, and beauty treatments.',
  keywords: 'about makeup artist karnal, best beauty salon karnal, professional makeup artists, bridal makeup experts karnal',
}

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Tarun Kapoor",
      role: "Lead Makeup Artist",
      experience: "12+ years",
      specialty: "Bridal & Air Brush Makeup",
      keyword: "tarun kapoor makeup artist karnal"
    },
    {
      name: "Priya Singh",
      role: "Hair Stylist",
      experience: "8+ years",
      specialty: "Hair Coloring & Styling",
      keyword: "best hair salon in karnal"
    },
    {
      name: "Neha Sharma",
      role: "Beauty Expert",
      experience: "6+ years",
      specialty: "Skin Care & Treatments",
      keyword: "beauty salon in karnal"
    }
  ]

  const achievements = [
    { icon: <Trophy />, title: "Best Makeup Artist", year: "2024", location: "Karnal" },
    { icon: <Award />, title: "Top Salon Award", year: "2023", location: "Haryana" },
    { icon: <Users />, title: "5000+ Clients", year: "2022", location: "Served" },
    { icon: <Calendar />, title: "10+ Years", year: "Experience", location: "Since 2014" },
  ]

  const servicesList = [
    { name: "Bridal Makeup", keyword: "best bridal makeup artist in karnal" },
    { name: "Air Brush Makeup", keyword: "air brush bridal makeup in karnal" },
    { name: "Hair Styling", keyword: "hair salon in karnal" },
    { name: "Salon Services", keyword: "salon in karnal" },
    { name: "Beauty Treatments", keyword: "beauty salon in karnal" },
    { name: "Professional Makeup", keyword: "makeup artist in karnal" },
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Schema for About Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "name": "About Beauty Karnal",
            "description": "Professional makeup artists and beauty salon in Karnal",
            "mainEntity": {
              "@type": "Organization",
              "name": "Beauty Karnal",
              "foundingDate": "2014",
              "numberOfEmployees": "10+",
              "award": "Best Makeup Artist in Karnal 2024"
            }
          })
        }}
      />

      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-playfair font-bold text-dark mb-6">
          Best <span className="text-primary">Makeup Artists</span> & <span className="text-secondary">Salon</span> in Karnal
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          With over 10 years of experience, we are recognized as the top beauty and makeup service provider in Karnal
        </p>
      </div>

      {/* Achievements */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {achievements.map((achievement, index) => (
          <div 
            key={index}
            className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all transform hover:-translate-y-2"
          >
            <div className="text-primary mb-4 inline-block">
              {achievement.icon}
            </div>
            <h3 className="text-2xl font-bold text-dark mb-2">{achievement.title}</h3>
            <p className="text-gray-600">{achievement.year}</p>
            <p className="text-gray-500 text-sm">{achievement.location}</p>
          </div>
        ))}
      </div>

      {/* Team Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-playfair font-bold text-center mb-12">
          Meet Our <span className="text-primary">Expert Team</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <Sparkles className="w-6 h-6 text-accent mr-2" />
                  <h3 className="text-xl font-bold">{member.name}</h3>
                </div>
                <p className="text-gray-600 mb-2">{member.role}</p>
                <p className="text-primary font-semibold mb-4">{member.experience} Experience</p>
                <p className="text-gray-700 mb-4">{member.specialty}</p>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <span className="text-sm text-gray-600">Search: </span>
                  <span className="text-sm font-medium">{member.keyword}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services Keywords Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-playfair font-bold text-center mb-8">
          Our <span className="text-primary">Services</span> in Karnal
        </h2>
        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicesList.map((service, index) => (
              <div 
                key={index}
                className="bg-white p-4 rounded-xl hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-center">
                  <span className="font-medium">{service.name}</span>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                    Popular
                  </span>
                </div>
                <div className="mt-2 text-sm text-gray-500">
                  {service.keyword}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Story */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
        <h2 className="text-3xl font-playfair font-bold mb-6">Our Story</h2>
        <div className="prose max-w-none">
          <p className="text-gray-700 mb-4 text-lg">
            Started in 2014, we have grown to become the <strong>best makeup artist in Karnal</strong> with a team of certified professionals. Our salon in Model Town, Karnal is equipped with modern facilities and premium products.
          </p>
          <p className="text-gray-700 mb-4 text-lg">
            Specializing in <strong>bridal makeup in Karnal</strong>, we have served thousands of brides with our expertise in both traditional and air brush makeup techniques.
          </p>
          <p className="text-gray-700 text-lg">
            Recognized as the <strong>best salon in Karnal</strong>, we continuously upgrade our skills and services to provide the latest beauty trends to our clients.
          </p>
        </div>

        {/* SEO Keywords */}
        <div className="mt-8 p-6 bg-gray-50 rounded-xl">
          <h3 className="font-bold text-lg mb-4">🏆 Awards & Recognition</h3>
          <div className="flex flex-wrap gap-3">
            <span className="bg-white px-4 py-2 rounded-full shadow">
              Best Makeup Artist Award 2024
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow">
              Top Salon in Haryana
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow">
              Certified Beauty Experts
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow">
              5-Star Rated on Google
            </span>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div>
        <h2 className="text-3xl font-playfair font-bold text-center mb-8">
          Why We're the <span className="text-primary">Best in Karnal</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-primary to-secondary text-white p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-4">Expert Team</h3>
            <p>Certified makeup artists with international training experience</p>
          </div>
          <div className="bg-gradient-to-br from-accent to-yellow-400 text-white p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-4">Premium Products</h3>
            <p>Using only high-quality, dermatologically tested products</p>
          </div>
          <div className="bg-gradient-to-br from-secondary to-purple-600 text-white p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-4">Hygiene First</h3>
            <p>Maintaining highest standards of cleanliness and safety</p>
          </div>
        </div>
      </div>
    </div>
  )
}