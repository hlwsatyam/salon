 'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Sparkles, Phone, Calendar, Star, Play, Pause } from 'lucide-react'

const slides = [
  {
    id: 1,
    title: "Professional Bridal Makeup in Karnal",
    description: "Best bridal makeup artist in Karnal with 10+ years experience",
    image: "https://media.istockphoto.com/id/1497806504/photo/hair-styling-in-beauty-salon-woman-does-her-hair-in-modern-beauty-salon-woman-stylist-dries.jpg?s=612x612&w=0&k=20&c=3dO_HWS8WvSGNbGmxTsqK70vZMGqM2REnbVJG09YnmI=",
    rightImage: "https://media.istockphoto.com/id/851007946/photo/woman-getting-hair-shampooed-at-salon.jpg?s=612x612&w=0&k=20&c=1kRvk2iAy6rBdfrfeAz7fhqPz8pvY_dgKmq_fHmjmLU=", // New right side image
    cta: "Book Bridal Trial",
    keywords: ["bridal makeup artist in karnal", "best bridal makeup in karnal"],
    rating: "4.9/5",
    reviews: "1278 Reviews"
  },
  {
    id: 2,
    title: "Premium Salon Services",
    description: "Best salon in Karnal for hair, beauty, and skincare",
    image: "https://i.ibb.co/jks8HZL4/Whats-App-Image-2026-02-06-at-6-12-14-PM.jpg",
    rightImage: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGFpciUyMHNhbG9ufGVufDB8fDB8fHww", // New right side image
    cta: "View Services",
    keywords: ["salon in karnal", "best salon in karnal"],
    rating: "4.8/5",
    reviews: "856 Reviews"
  },
  
]

// Right side gallery images for static display
const rightGallery = [
  { id: 1, src: "https://www.wedium.com/wp-content/uploads/2019/10/PSX_20230218_104810.jpg", alt: "Bridal Makeup Work", tag: "Bridal" },
  { id: 2, src: "https://i.ibb.co/PvbwtW7T/Whats-App-Image-2026-02-06-at-7-29-22-PM-1.jpg", alt: "Salon Services", tag: "Salon" },
 
]

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0
        return prev + 0.2
      })
    }, 10)

    return () => {
      clearInterval(interval)
      clearInterval(progressInterval)
    }
  }, [isPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setProgress(0)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setProgress(0)
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setProgress(0)
  }

  return (
    <div className="relative">
      <div className="container mx-auto px-4 py-8">
        {/* Mobile View - Stacked Layout */}
        <div className="lg:hidden space-y-6">
          {/* Mobile Carousel */}
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-500 ${
                  index === currentSlide
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-full'
                }`}
              >
                <div className="absolute inset-0">
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${slide.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
                </div>
                
                <div className="relative h-full flex items-end p-6">
                  <div className="text-white">
                    <div className="flex items-center mb-2">
                      <Sparkles className="w-5 h-5 text-accent mr-2" />
                      <span className="text-accent font-semibold">Premium</span>
                    </div>
                    <h1 className="text-2xl font-bold mb-2">{slide.title}</h1>
                    <p className="text-white/90 mb-4">{slide.description}</p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {slide.keywords.map((keyword, i) => (
                        <span key={i} className="px-2 py-1 bg-white/20 rounded-full text-xs">
                          {keyword}
                        </span>
                      ))}
                    </div>
                    
                    <button className="bg-white text-primary px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition">
                      {slide.cta}
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Navigation for Mobile */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/20 p-2 rounded-full"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/20 p-2 rounded-full"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-1">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full ${
                    index === currentSlide ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Mobile Right Side Images */}
          <div className="grid grid-cols-2 gap-3">
            {rightGallery.map((image) => (
              <div key={image.id} className="relative h-40 rounded-xl overflow-hidden group">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url(${image.src})` }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <div className="absolute bottom-2 left-2 text-white text-xs font-medium">
                  {image.tag}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Quick Info */}
          
        </div>

        {/* Desktop View - Side by Side Layout */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-8">
          {/* Left Side - Main Carousel (2/3 width) */}
          <div className="lg:col-span-2">
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              {/* Slides */}
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-all duration-700 ${
                    index === currentSlide
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-full'
                  }`}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <div 
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${slide.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex items-center p-12">
                    <div className="max-w-xl">
                      <div className="flex items-center mb-4">
                        <Sparkles className="w-8 h-8 text-accent mr-3" />
                        <div className="text-white">
                          <div className="font-bold text-lg">Award Winning Service</div>
                          <div className="flex items-center text-sm">
                            <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                            <span>{slide.rating}</span>
                            <span className="mx-2">•</span>
                            <span>{slide.reviews}</span>
                          </div>
                        </div>
                      </div>

                      <h1 className="text-5xl font-playfair font-bold text-white mb-4 leading-tight">
                        {slide.title}
                      </h1>
                      
                      <p className="text-xl text-white/90 mb-6">
                        {slide.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-8">
                        {slide.keywords.map((keyword, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition cursor-pointer"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-4">
                        <button className="bg-white text-primary px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-all transform hover:-translate-y-1 hover:shadow-xl">
                          {slide.cta}
                        </button>
                        <button className="border-2 border-white text-white px-6 py-3 rounded-full font-bold hover:bg-white/10 transition backdrop-blur-sm">
                          View Gallery
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition hover:scale-110"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition hover:scale-110"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              {/* Play/Pause Button */}
              <button
                onClick={togglePlay}
                className="absolute top-6 right-6 bg-black/40 backdrop-blur-sm p-3 rounded-full hover:bg-black/60 transition"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-white" />
                ) : (
                  <Play className="w-5 h-5 text-white" />
                )}
              </button>

              {/* Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                <div
                  className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Indicators */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Image Gallery (1/3 width) */}
          <div className="lg:col-span-1 space-y-6">
            {/* Main Right Side Image (Current Slide's Right Image) */}
            <div className="relative h-[300px] rounded-3xl overflow-hidden shadow-2xl group">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                style={{ backgroundImage: `url(${slides[currentSlide].rightImage})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4">
                  <h3 className="text-xl font-bold mb-1">Featured Work</h3>
                  <p className="text-sm text-white/80">Slide {currentSlide + 1} of {slides.length}</p>
                </div>
              </div>
            </div>

            {/* Image Gallery Grid */}
            <div className="grid grid-cols-2 gap-4">
              {rightGallery.map((image) => (
                <div
                  key={image.id}
                  className="relative h-40 rounded-2xl overflow-hidden group cursor-pointer"
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url(${image.src})` }}
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                  
                  {/* Tag */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium rounded">
                      {image.tag}
                    </span>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-black/60 backdrop-blur-sm p-3 rounded-full">
                      <ChevronRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

       
          

            
          </div>
        </div>
      </div>
    </div>
  )
}