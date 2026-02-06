'use client'

import { useState, useEffect } from 'react'
import { 
  GraduationCap, Scissors, Palette, Users, Clock, Award, 
  CheckCircle, Star, TrendingUp, BookOpen, Target, Briefcase,
  Calendar, MapPin, Phone, Mail, ChevronRight, ChevronDown,
  Zap, Sparkles, Shield, Globe, Heart, Trophy, DollarSign
} from 'lucide-react'

export default function AcademyPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [expandedFAQ, setExpandedFAQ] = useState(null)

  // Course Categories
  const categories = [
    { id: 'all', name: 'All Courses', count: 12 },
    { id: 'makeup', name: 'Makeup Courses', count: 5 },
    { id: 'hair', name: 'Hair Courses', count: 4 },
    { id: 'beauty', name: 'Beauty Courses', count: 3 }
  ]

  // Featured Courses
  const featuredCourses = [
    {
      id: 1,
      title: "Professional Makeup Artist Course",
      category: "makeup",
      duration: "3 Months",
      level: "Beginner to Advanced",
      fee: "₹25,999",
      originalFee: "₹35,999",
      features: [
        "Complete makeup kit included",
        "International certification",
        "Placement assistance",
        "Live model practice"
      ],
      highlights: [
        "Bridal makeup training",
        "Air brush techniques",
        "HD makeup for camera",
        "Character & fashion makeup"
      ],
      seats: 15,
      enrolled: 12,
      rating: 4.8,
      reviews: 142,
      popular: true,
      keyword: "makeup artist course in karnal"
    },
    {
      id: 2,
      title: "Advanced Hair Styling Course",
      category: "hair",
      duration: "2 Months",
      level: "Intermediate",
      fee: "₹18,999",
      originalFee: "₹24,999",
      features: [
        "Professional tools provided",
        "L'Oreal certified",
        "Salon training",
        "Business guidance"
      ],
      highlights: [
        "Bridal hairstyling",
        "Hair coloring techniques",
        "Hair cutting & styling",
        "Hair treatments"
      ],
      seats: 12,
      enrolled: 8,
      rating: 4.7,
      reviews: 89,
      popular: true,
      keyword: "hair styling course karnal"
    },
    {
      id: 3,
      title: "Bridal Makeup Specialist Course",
      category: "makeup",
      duration: "1 Month",
      level: "Advanced",
      fee: "₹15,999",
      originalFee: "₹19,999",
      features: [
        "Bridal kit included",
        "Certification",
        "Portfolio shoot",
        "Client management"
      ],
      highlights: [
        "Traditional bridal makeup",
        "Air brush bridal makeup",
        "Pre-wedding makeup",
        "Family makeup"
      ],
      seats: 10,
      enrolled: 6,
      rating: 4.9,
      reviews: 67,
      popular: true,
      keyword: "bridal makeup course karnal"
    },
    {
      id: 4,
      title: "Beauty Therapy & Skin Care Course",
      category: "beauty",
      duration: "2.5 Months",
      level: "Beginner",
      fee: "₹22,999",
      originalFee: "₹28,999",
      features: [
        "Skincare products kit",
        "International certificate",
        "Practical training",
        "Job placement"
      ],
      highlights: [
        "Facial treatments",
        "Skin analysis",
        "Chemical peels",
        "Acne treatment"
      ],
      seats: 15,
      enrolled: 10,
      rating: 4.6,
      reviews: 54,
      popular: false,
      keyword: "beauty course in karnal"
    },
    {
      id: 5,
      title: "Air Brush Makeup Masterclass",
      category: "makeup",
      duration: "15 Days",
      level: "Advanced",
      fee: "₹9,999",
      originalFee: "₹14,999",
      features: [
        "Air brush machine included",
        "Specialized training",
        "Certificate",
        "Live demonstrations"
      ],
      highlights: [
        "Air brush fundamentals",
        "Long-lasting techniques",
        "Troubleshooting",
        "Product knowledge"
      ],
      seats: 8,
      enrolled: 5,
      rating: 4.8,
      reviews: 45,
      popular: true,
      keyword: "air brush makeup course karnal"
    },
    {
      id: 6,
      title: "Hair Coloring Expert Course",
      category: "hair",
      duration: "1 Month",
      level: "Intermediate",
      fee: "₹12,999",
      originalFee: "₹16,999",
      features: [
        "Color kit provided",
        "L'Oreal certification",
        "Color theory",
        "Client consultation"
      ],
      highlights: [
        "Basic to advanced coloring",
        "Highlights & lowlights",
        "Balayage & ombre",
        "Color correction"
      ],
      seats: 10,
      enrolled: 7,
      rating: 4.7,
      reviews: 38,
      popular: false,
      keyword: "hair coloring course karnal"
    }
  ]

  // All Courses
  const allCourses = [
    ...featuredCourses,
    {
      id: 7,
      title: "Basic Makeup Course",
      category: "makeup",
      duration: "1 Month",
      level: "Beginner",
      fee: "₹8,999",
      features: ["Basic kit", "Certificate", "Theory classes"],
      seats: 20,
      enrolled: 15,
      rating: 4.5
    },
    {
      id: 8,
      title: "Hair Cutting Course",
      category: "hair",
      duration: "1 Month",
      level: "Beginner",
      fee: "₹7,999",
      features: ["Tools provided", "Practical training", "Certificate"],
      seats: 15,
      enrolled: 10,
      rating: 4.4
    },
    {
      id: 9,
      title: "Nail Art & Extension Course",
      category: "beauty",
      duration: "20 Days",
      level: "Beginner",
      fee: "₹6,999",
      features: ["Nail kit", "Live practice", "Certificate"],
      seats: 12,
      enrolled: 8,
      rating: 4.6
    },
    {
      id: 10,
      title: "Professional Beauty Course",
      category: "beauty",
      duration: "3 Months",
      level: "Comprehensive",
      fee: "₹32,999",
      features: ["Complete kit", "All certifications", "Placement"],
      seats: 10,
      enrolled: 6,
      rating: 4.8
    }
  ]

  // Filter courses based on active tab
  const filteredCourses = activeTab === 'all' 
    ? allCourses 
    : allCourses.filter(course => course.category === activeTab)

  // Academy Stats
  const stats = [
    { icon: <GraduationCap className="w-8 h-8" />, value: "500+", label: "Students Trained" },
    { icon: <Award className="w-8 h-8" />, value: "12+", label: "Professional Courses" },
    { icon: <Users className="w-8 h-8" />, value: "15+", label: "Expert Trainers" },
    { icon: <Briefcase className="w-8 h-8" />, value: "85%", label: "Placement Rate" },
    { icon: <Star className="w-8 h-8" />, value: "4.8/5", label: "Student Rating" },
    { icon: <TrendingUp className="w-8 h-8" />, value: "50+", label: "Salon Partners" }
  ]

  // Why Choose Our Academy
  const benefits = [
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Internationally Certified",
      description: "All our courses provide international certifications recognized worldwide"
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Expert Trainers",
      description: "Learn from industry professionals with 10+ years of experience"
    },
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: "100% Placement Assistance",
      description: "We help you get placed in top salons and beauty brands"
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: "Live Practical Training",
      description: "Hands-on training with live models and real clients"
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Modern Infrastructure",
      description: "State-of-the-art equipment and latest technology"
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Lifetime Support",
      description: "Get guidance and support even after course completion"
    }
  ]

  // FAQ Data
  const faqs = [
    {
      question: "What are the eligibility criteria for courses?",
      answer: "Minimum 10th pass for basic courses, 12th pass for advanced courses. No prior experience needed for beginner courses."
    },
    {
      question: "Do you provide placement assistance?",
      answer: "Yes, we provide 100% placement assistance. We have tie-ups with 50+ salons and beauty brands across India."
    },
    {
      question: "Are the courses certified?",
      answer: "Yes, all courses provide international certifications recognized by beauty associations worldwide."
    },
    {
      question: "What is the class timing?",
      answer: "We offer flexible batches: Morning (9 AM - 12 PM), Afternoon (2 PM - 5 PM), and Weekend batches."
    },
    {
      question: "Do you provide study material and kit?",
      answer: "Yes, all necessary study material and professional kits are included in the course fee."
    },
    {
      question: "Can I pay the fee in installments?",
      answer: "Yes, we offer easy EMI options and installment plans for all courses."
    }
  ]

  // Batch Schedule
  const batches = [
    { time: "9:00 AM - 12:00 PM", days: "Mon-Fri", seats: "12 seats", status: "Available" },
    { time: "2:00 PM - 5:00 PM", days: "Mon-Fri", seats: "10 seats", status: "Available" },
    { time: "10:00 AM - 4:00 PM", days: "Sat-Sun", seats: "8 seats", status: "Limited" },
    { time: "6:00 PM - 8:00 PM", days: "Mon-Fri", seats: "15 seats", status: "Available" }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-white to-secondary/10 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full mb-6">
                <GraduationCap className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">Professional Beauty Academy</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-dark mb-6 leading-tight">
                Become a <span className="text-primary">Certified Beauty</span> Professional
              </h1>
              
              <p className="text-xl text-gray-600 mb-8">
                Learn makeup, hair styling, and beauty skills from industry experts. 
                Get international certification and 100% placement assistance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a 
                  href="#courses"
                  className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-full font-bold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
                >
                  <BookOpen className="w-5 h-5 mr-2" />
                  View Courses
                </a>
                <a 
                  href="#contact"
                  className="border-2 border-primary text-primary px-8 py-3 rounded-full font-bold text-lg hover:bg-primary/5 transition flex items-center justify-center"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Free Demo Class
                </a>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <div className="text-sm text-gray-600">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">12+</div>
                  <div className="text-sm text-gray-600">Courses</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">85%</div>
                  <div className="text-sm text-gray-600">Placement</div>
                </div>
              </div>
            </div>
            
            {/* Course Highlights */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg mr-4">
                    <Palette className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Makeup Courses</h3>
                    <p className="text-gray-600">From basic to professional level</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Professional Makeup Artist Course</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Bridal Makeup Specialist</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Air Brush Makeup Masterclass</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="bg-secondary/10 p-3 rounded-lg mr-4">
                    <Scissors className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Hair Courses</h3>
                    <p className="text-gray-600">Complete hair styling training</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Advanced Hair Styling</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Hair Coloring Expert</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Hair Cutting & Styling</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-dark to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-white mb-4 inline-block">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark mb-4">
              Our <span className="text-primary">Professional Courses</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose from our wide range of certified beauty courses designed by industry experts
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`flex items-center px-6 py-3 rounded-full text-lg font-medium transition-all ${
                  activeTab === category.id
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow border border-gray-200'
                }`}
              >
                <span>{category.name}</span>
                <span className="ml-2 bg-white/20 px-2 py-1 rounded-full text-sm">
                  {category.count}
                </span>
              </button>
            ))}
          </div>

          {/* Courses Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div 
                key={course.id} 
                className={`bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                  course.popular ? 'ring-2 ring-primary/20' : ''
                }`}
              >
                {course.popular && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-sm font-bold">
                      Popular
                    </span>
                  </div>
                )}

                <div className="p-6">
                  {/* Category Badge */}
                  <div className="inline-flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm mb-4">
                    {course.category === 'makeup' && <Palette className="w-3 h-3 mr-1" />}
                    {course.category === 'hair' && <Scissors className="w-3 h-3 mr-1" />}
                    {course.category === 'beauty' && <Sparkles className="w-3 h-3 mr-1" />}
                    <span className="capitalize">{course.category}</span>
                  </div>

                  {/* Course Title */}
                  <h3 className="text-xl font-bold text-dark mb-3">{course.title}</h3>

                  {/* Course Info */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <div className="text-sm text-gray-500">Duration</div>
                      <div className="font-medium flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-primary" />
                        {course.duration}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Level</div>
                      <div className="font-medium">{course.level}</div>
                    </div>
                  </div>

                  {/* Highlights */}
                  {course.highlights && (
                    <div className="mb-6">
                      <div className="text-sm text-gray-500 mb-2">You'll Learn:</div>
                      <div className="space-y-1">
                        {course.highlights.slice(0, 3).map((highlight, idx) => (
                          <div key={idx} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Features */}
                  {course.features && (
                    <div className="mb-6">
                      <div className="space-y-2">
                        {course.features.slice(0, 3).map((feature, idx) => (
                          <div key={idx} className="flex items-center text-sm">
                            <Zap className="w-4 h-4 text-yellow-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline">
                      <div className="text-2xl font-bold text-primary">{course.fee}</div>
                      {course.originalFee && (
                        <div className="ml-2 text-gray-500 line-through">{course.originalFee}</div>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Seats Available</span>
                      <span>{course.seats - course.enrolled} of {course.seats}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                        style={{ width: `${(course.enrolled / course.seats) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <button className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all">
                      Enroll Now
                    </button>
                    <button    onClick={() => {
    window.open("https://wa.me/917082742175", "_blank");
  }}  className="w-full border border-primary text-primary py-3 rounded-lg font-bold hover:bg-primary/5 transition">
                      View Details
                    </button>
                  </div>

                  {/* Keyword */}
                  {course.keyword && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="text-xs text-gray-500">Search: {course.keyword}</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Academy */}
      <section className="py-16 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark mb-4">
              Why Choose <span className="text-primary">Our Beauty Academy</span>?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We provide the best training infrastructure and learning experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-primary mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Batch Schedule */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-playfair font-bold text-dark mb-4">
                Batch <span className="text-primary">Schedule</span>
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Choose from our flexible batch timings according to your convenience
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {batches.map((batch, index) => (
                <div 
                  key={index}
                  className="bg-white p-6 rounded-xl border border-gray-200 hover:border-primary transition-all hover:shadow-lg"
                >
                  <div className="flex items-center mb-4">
                    <Calendar className="w-5 h-5 text-primary mr-3" />
                    <h3 className="font-bold text-lg">Batch {index + 1}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm text-gray-500">Timing</div>
                      <div className="font-medium">{batch.time}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Days</div>
                      <div className="font-medium">{batch.days}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Seats</div>
                      <div className="font-medium">{batch.seats}</div>
                    </div>
                    <div>
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                        batch.status === 'Available' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {batch.status}
                      </div>
                    </div>
                  </div>
                  
                  <button className="w-full mt-6 bg-primary text-white py-2 rounded-lg font-medium hover:bg-primary/90 transition">
                    Book Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark mb-4">
                Frequently Asked <span className="text-primary">Questions</span>
              </h2>
              <p className="text-lg text-gray-600">
                Get answers to common questions about our courses
              </p>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                    className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition"
                  >
                    <span className="font-bold text-lg">{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${
                      expandedFAQ === index ? 'rotate-180' : ''
                    }`} />
                  </button>
                  
                  {expandedFAQ === index && (
                    <div className="px-6 pb-6">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-16">
        <div className="container mx-auto px-4">
          <div className="!bg-red-500 from-primary to-secondary rounded-3xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
              Start Your Beauty Career Today!
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Book a free demo class and get personalized career guidance
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a 
                href="tel:+919876543210"
                className="bg-black text-primary px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all shadow-2xl flex items-center justify-center"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call for Admission: +91 98765 43210
              </a>
              <a 
                href="mailto:academy@beautykarnal.com"
                className="bg-white/20 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/30 transition-all flex items-center justify-center"
              >
                <Mail className="w-5 h-5 mr-2" />
                Email Inquiry
              </a>
            </div>
            
            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center justify-center">
                <MapPin className="w-6 h-6 mr-3" />
                <div className="text-left">
                  <div className="font-bold">Academy Location</div>
                  <div>Model Town, Karnal - Near Main Market</div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Clock className="w-6 h-6 mr-3" />
                <div className="text-left">
                  <div className="font-bold">Office Hours</div>
                  <div>9:00 AM - 7:00 PM (Monday to Saturday)</div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Target className="w-6 h-6 mr-3" />
                <div className="text-left">
                  <div className="font-bold">Free Demo</div>
                  <div>Available every Saturday 11 AM - 1 PM</div>
                </div>
              </div>
            </div>
            
            {/* SEO Keywords */}
            <div className="mt-12 pt-8 border-t border-white/20">
              <div className="text-sm text-white/80">
                <strong>Search for:</strong> beauty academy karnal, makeup course in karnal, hair styling course karnal, 
                professional makeup training, beauty institute karnal, certified beauty courses
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}