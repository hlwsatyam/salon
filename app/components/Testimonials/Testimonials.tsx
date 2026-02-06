'use client'

import { useState } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Bride",
    content: "Best bridal makeup artist in Karnal! My makeup lasted all day and looked absolutely stunning in photos.",
    rating: 5,
    service: "Bridal Makeup"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    role: "Groom",
    content: "The salon in Karnal provides excellent services. Very professional staff and top-quality products.",
    rating: 5,
    service: "Salon Services"
  },
  {
    id: 3,
    name: "Neha Gupta",
    role: "Regular Client",
    content: "Tried air brush makeup for the first time. Amazing results! Definitely the best in Karnal.",
    rating: 5,
    service: "Air Brush Makeup"
  },
  {
    id: 4,
    name: "Anjali Singh",
    role: "Model",
    content: "Professional makeup artists who understand different skin tones. Highly recommended!",
    rating: 5,
    service: "Professional Makeup"
  }
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-playfair font-bold text-dark mb-4">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Rated as the best makeup artist and salon in Karnal by hundreds of satisfied customers
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
                <Quote className="w-8 h-8 text-primary/30" />
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
              
              <div className="mt-4 pt-4 border-t">
                <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                  {testimonial.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* SEO Keywords Badge */}
        <div className="mt-12 p-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl">
          <h3 className="text-xl font-bold text-center mb-4">
            🏆 Recognized For Excellence In Karnal
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            <span className="bg-white px-4 py-2 rounded-full shadow text-sm">
              #1 Makeup Artist in Karnal
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow text-sm">
              Top Salon in Model Town
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow text-sm">
              Best Bridal Makeup
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow text-sm">
              Professional Beauty Services
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}