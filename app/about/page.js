'use client'

import { useState, useEffect, useRef } from 'react'
import { 
  Award, Users, Calendar, Trophy, Sparkles, Star, Target, 
  Heart, Shield, Globe, TrendingUp, CheckCircle, 
  ChevronRight, Play, Instagram, Facebook, Youtube,
  Phone, Mail, MapPin, Clock, Users as UsersIcon,
  BookOpen, Zap, Heart as HeartIcon, Award as AwardIcon,
  Scissors, Palette, Brush, Droplets, Gem, Crown
} from 'lucide-react'

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('mission')
  const [counter, setCounter] = useState({
    clients: 0,
    brides: 0,
    years: 0,
    awards: 0
  })
  
  const statsRef = useRef(null)

  // Salon Services Data
  const salonServices = [
    {
      id: 1,
      name: "Bridal Makeup",
      icon: <Crown className="w-6 h-6" />,
      keyword: "best bridal makeup artist in karnal",
      description: "Complete bridal packages with trial sessions"
    },
    {
      id: 2,
      name: "Air Brush Makeup",
      icon: <Droplets className="w-6 h-6" />,
      keyword: "air brush bridal makeup in karnal",
      description: "Flawless makeup that lasts 12+ hours"
    },
    {
      id: 3,
      name: "Hair Styling",
      icon: <Scissors className="w-6 h-6" />,
      keyword: "hair salon in karnal",
      description: "Hair cutting, coloring & styling"
    },
    {
      id: 4,
      name: "Salon Services",
      icon: <Brush className="w-6 h-6" />,
      keyword: "salon in karnal",
      description: "Complete beauty and grooming services"
    },
    {
      id: 5,
      name: "Beauty Treatments",
      icon: <Sparkles className="w-6 h-6" />,
      keyword: "beauty salon in karnal",
      description: "Facial, waxing & skin care"
    },
    {
      id: 6,
      name: "Professional Makeup",
      icon: <Palette className="w-6 h-6" />,
      keyword: "makeup artist in karnal",
      description: "Party, engagement & special occasion makeup"
    }
  ]

  // Team Members Data
  const teamMembers = [
    {
      id: 1,
      name: "Tarun Kapoor",
      role: "Lead Makeup Artist & Founder",
      experience: "12+ years",
      specialty: "Bridal & Air Brush Makeup",
      education: "International Makeup Certification",
      keywords: "tarun kapoor makeup artist karnal, best makeup artist karnal",
      social: {
        instagram: "tarun_makeup",
        facebook: "tarun.kapoor",
        youtube: "@tarunmakeup"
      },
      achievements: [
        "Best Makeup Artist Award 2023",
        "International Makeup Certification",
        "500+ Bridal Makeups"
      ]
    },
    {
      id: 2,
      name: "Priya Singh",
      role: "Hair Stylist & Color Specialist",
      experience: "8+ years",
      specialty: "Hair Coloring & Bridal Hairstyling",
      education: "L'Oreal Professional Certification",
      keywords: "best hair salon in karnal, hair colorist karnal",
      social: {
        instagram: "priya_hair",
        facebook: "priya.singh",
        youtube: null
      },
      achievements: [
        "L'Oreal Color Expert",
        "Bridal Hair Specialist",
        "International Training"
      ]
    }
  ]

  // Achievements Data
  const achievements = [
    { 
      icon: <Trophy className="w-8 h-8" />, 
      title: "Best Makeup Artist", 
      year: "2024", 
      location: "Karnal", 
      description: "Awarded by Beauty Association of India" 
    },
    { 
      icon: <AwardIcon className="w-8 h-8" />, 
      title: "Top Salon Award", 
      year: "2023", 
      location: "Haryana", 
      description: "Recognized as best salon in Haryana" 
    },
    { 
      icon: <Users className="w-8 h-8" />, 
      title: "5000+ Happy Clients", 
      year: "2022", 
      location: "Served", 
      description: "Trusted by thousands of customers" 
    },
    { 
      icon: <Calendar className="w-8 h-8" />, 
      title: "10+ Years Experience", 
      year: "Since 2014", 
      location: "Excellence", 
      description: "Decade of beauty excellence" 
    }
  ]

  // Animated counter effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const animateCounter = (target, setter, duration) => {
            const startTime = Date.now()
            const step = () => {
              const elapsed = Date.now() - startTime
              const progress = Math.min(elapsed / duration, 1)
              const value = Math.floor(progress * target)
              setter(value)
              if (progress < 1) {
                requestAnimationFrame(step)
              }
            }
            requestAnimationFrame(step)
          }

          animateCounter(5000, (val) => setCounter(prev => ({ ...prev, clients: val })), 2000)
          animateCounter(1000, (val) => setCounter(prev => ({ ...prev, brides: val })), 2000)
          animateCounter(10, (val) => setCounter(prev => ({ ...prev, years: val })), 2000)
          animateCounter(12, (val) => setCounter(prev => ({ ...prev, awards: val })), 2000)
        }
      },
      { threshold: 0.5 }
    )

    if (statsRef.current) {
      observer.observe(statsRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-white to-secondary/10 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">Since 2014</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-dark mb-6 leading-tight">
                Best <span className="text-primary">Makeup Artist & Salon</span> in Karnal
              </h1>
              
              <p className="text-xl text-gray-600 mb-8">
                Professional makeup artists and beauty experts serving Karnal for 10+ years. 
                Specialists in bridal makeup, hair styling, and complete salon services.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="tel:+919876543210"
                  className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-full font-bold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call +91 98765 43210
                </a>
                <a 
                  href="/contact"
                  className="border-2 border-primary text-primary px-8 py-3 rounded-full font-bold text-lg hover:bg-primary/5 transition flex items-center justify-center"
                >
                  Book Appointment
                </a>
              </div>
            </div>
            
            {/* Services Icons Grid */}
            <div className="grid grid-cols-2 gap-6">
              {salonServices.slice(0, 4).map((service) => (
                <div key={service.id} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                  <div className="text-primary mb-3">
                    {service.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{service.name}</h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section ref={statsRef} className="py-16 bg-gradient-to-r from-dark to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {counter.clients.toLocaleString()}+
              </div>
              <div className="text-gray-300">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {counter.brides}+
              </div>
              <div className="text-gray-300">Bridal Makeups</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {counter.years}+
              </div>
              <div className="text-gray-300">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {counter.awards}+
              </div>
              <div className="text-gray-300">Awards Won</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark mb-4">
                Our <span className="text-primary">Journey</span> in Karnal
              </h2>
              <p className="text-lg text-gray-600">
                From a small studio to Karnal's most trusted beauty destination
              </p>
            </div>
            
            {/* Timeline */}
            <div className="space-y-8">
              {[
                { 
                  year: "2014", 
                  title: "Humble Beginnings", 
                  description: "Started as a small makeup studio in Model Town, Karnal with a vision to provide quality beauty services."
                },
                { 
                  year: "2016", 
                  title: "First Expansion", 
                  description: "Expanded services to include hair styling and salon treatments. Built our first team of certified professionals."
                },
                { 
                  year: "2018", 
                  title: "Award Recognition", 
                  description: "Received 'Best Makeup Artist in Karnal' award. Introduced air brush makeup services."
                },
                { 
                  year: "2020", 
                  title: "Digital Transformation", 
                  description: "Launched online booking system. Expanded team to 10+ certified beauty experts."
                },
                { 
                  year: "2023", 
                  title: "Premium Salon Launch", 
                  description: "Opened state-of-the-art salon with modern equipment. Served 5000+ happy clients."
                },
                { 
                  year: "2024", 
                  title: "Industry Leader", 
                  description: "Recognized as top beauty service provider in Haryana. 12+ awards and counting."
                }
              ].map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-primary">
                  <div className="flex items-center mb-3">
                    <div className="bg-primary text-white px-4 py-1 rounded-full font-bold mr-4">
                      {item.year}
                    </div>
                    <h3 className="text-xl font-bold text-dark">{item.title}</h3>
                  </div>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark mb-4">
              Meet Our <span className="text-primary">Expert Team</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Certified professionals with international training and years of experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="p-6">
                  <div className="flex items-start mb-4">
                    <div className="bg-gradient-to-r from-primary to-secondary p-3 rounded-lg text-white mr-4">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-dark mb-1">{member.name}</h3>
                      <p className="text-primary font-medium mb-2">{member.role}</p>
                      <div className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {member.experience} Experience
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-1">Specialty:</div>
                    <div className="text-dark font-medium">{member.specialty}</div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-1">Certification:</div>
                    <div className="text-gray-700">{member.education}</div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-1">Search Keywords:</div>
                    <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded">{member.keywords}</div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm text-gray-500">Achievements:</div>
                    {member.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        <span className="text-gray-700">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark mb-4">
                Our <span className="text-primary">Mission, Vision & Values</span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-6 rounded-2xl border border-primary/20">
                <div className="flex items-center mb-4">
                  <Target className="w-8 h-8 text-primary mr-3" />
                  <h3 className="text-xl font-bold text-dark">Our Mission</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  To provide exceptional beauty services that enhance natural beauty, boost confidence, 
                  and create unforgettable experiences for every client in Karnal.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Professional, high-quality services</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Premium, tested products</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Highest hygiene standards</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-secondary/10 to-accent/10 p-6 rounded-2xl border border-secondary/20">
                <div className="flex items-center mb-4">
                  <Globe className="w-8 h-8 text-secondary mr-3" />
                  <h3 className="text-xl font-bold text-dark">Our Vision</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  To become the most trusted and preferred beauty destination in North India, 
                  recognized for excellence in makeup artistry and salon services.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-secondary mr-2" />
                    <span>Multiple locations across Haryana</span>
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-secondary mr-2" />
                    <span>Beauty training academy</span>
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-secondary mr-2" />
                    <span>Advanced beauty technology</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 p-6 rounded-2xl border border-accent/20">
                <div className="flex items-center mb-4">
                  <Heart className="w-8 h-8 text-accent mr-3" />
                  <h3 className="text-xl font-bold text-dark">Our Values</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Core principles that guide our work and define our relationship with clients.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-500 mr-2" />
                    <span className="font-medium">Excellence</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="w-5 h-5 text-blue-500 mr-2" />
                    <span className="font-medium">Integrity</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-5 h-5 text-green-500 mr-2" />
                    <span className="font-medium">Teamwork</span>
                  </div>
                  <div className="flex items-center">
                    <TrendingUp className="w-5 h-5 text-purple-500 mr-2" />
                    <span className="font-medium">Innovation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements & Awards */}
      <section className="py-16 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark mb-4">
              Our <span className="text-primary">Achievements</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Recognized for excellence in beauty services and customer satisfaction
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-primary mb-4">
                  {achievement.icon}
                </div>
                <h3 className="text-lg font-bold text-dark mb-2">{achievement.title}</h3>
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <span>{achievement.year}</span>
                  <span className="mx-2">•</span>
                  <span>{achievement.location}</span>
                </div>
                <p className="text-gray-600 text-sm">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Salon Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-playfair font-bold text-dark mb-4">
                Our <span className="text-primary">Salon Services</span> in Karnal
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Professional beauty services for all your needs
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {salonServices.map((service) => (
                <div 
                  key={service.id}
                  className="bg-white p-6 rounded-xl border border-gray-200 hover:border-primary transition-all hover:shadow-lg"
                >
                  <div className="flex items-center mb-4">
                    <div className="text-primary mr-3">
                      {service.icon}
                    </div>
                    <h3 className="font-bold text-lg">{service.name}</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
                    <strong>Search:</strong> {service.keyword}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark mb-4">
                Why Choose <span className="text-primary">Our Salon</span>?
              </h2>
              <p className="text-lg text-gray-600">
                What makes us the best choice in Karnal
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Certified Professionals",
                  description: "All our makeup artists and stylists are certified with international training and experience.",
                  icon: <Award className="w-8 h-8" />
                },
                {
                  title: "Premium Products",
                  description: "We use only high-quality, dermatologically tested premium beauty products.",
                  icon: <Gem className="w-8 h-8" />
                },
                {
                  title: "Hygiene First",
                  description: "Maintaining highest standards of cleanliness, safety, and sanitization protocols.",
                  icon: <Shield className="w-8 h-8" />
                },
                {
                  title: "Modern Equipment",
                  description: "State-of-the-art equipment and latest beauty technology for best results.",
                  icon: <Zap className="w-8 h-8" />
                },
                {
                  title: "Customized Services",
                  description: "Personalized beauty solutions tailored to your individual needs and preferences.",
                  icon: <Users className="w-8 h-8" />
                },
                {
                  title: "Affordable Luxury",
                  description: "Premium beauty services at competitive prices with flexible packages.",
                  icon: <TrendingUp className="w-8 h-8" />
                }
              ].map((feature, index) => (
                <div 
                  key={index} 
                  className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="text-primary mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container !bg-black mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
              Ready for Your Beauty Transformation?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Book an appointment with Karnal's best makeup artists and beauty experts
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+919876543210"
                className="bg-red-500 text-primary px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all shadow-2xl flex items-center justify-center"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: +91 98765 43210
              </a>
              <a 
                href="/contact"
                className="bg-white/20 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/30 transition-all"
              >
                Book Online Appointment
              </a>
            </div>
            
            {/* Contact Info */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center justify-center">
                <MapPin className="w-6 h-6 mr-3" />
                <div className="text-left">
                  <div className="font-bold">Location</div>
                  <div>Model Town, Karnal</div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Mail className="w-6 h-6 mr-3" />
                <div className="text-left">
                  <div className="font-bold">Email</div>
                  <div>info@beautykarnal.com</div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Clock className="w-6 h-6 mr-3" />
                <div className="text-left">
                  <div className="font-bold">Timing</div>
                  <div>9:00 AM - 9:00 PM</div>
                </div>
              </div>
            </div>
            
            {/* SEO Keywords */}
            <div className="mt-8 pt-8 border-t border-white/20">
              <div className="text-sm text-white/80">
                <strong>Search us for:</strong> makeup artist in karnal, best salon in karnal, bridal makeup artist karnal, 
                hair salon karnal, beauty salon karnal, air brush makeup karnal
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}