'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, X, Send, Phone, Clock, User } from 'lucide-react'

export default function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! How can I help you with makeup or salon services?', sender: 'bot', time: 'Just now' }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = () => {
    if (!inputText.trim()) return

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      time: 'Just now'
    }
    setMessages([...messages, userMessage])
    setInputText('')
    setIsTyping(true)

    // Simulate bot response after delay
    setTimeout(() => {
      const responses = [
        "Great question! Our bridal makeup packages start from ₹8,999. Would you like to know more details?",
        "Yes, we provide air brush makeup services in Karnal. It lasts 12+ hours with flawless finish.",
        "Our salon is open from 9 AM to 9 PM, 7 days a week. You can book an appointment online or call us.",
        "We're located in Model Town, Karnal. Easy parking available. Would you like directions?",
        "Our best makeup artist Tarun Kapoor has 12+ years experience in bridal and professional makeup.",
        "Yes, we offer home service for bridal makeup within Karnal. Additional charges may apply.",
        "We provide complete bridal packages including trial, pre-wedding, and wedding day makeup.",
        "Our salon offers hair cutting, coloring, styling, facial, waxing, and complete beauty treatments."
      ]
      
      const botMessage = {
        id: messages.length + 2,
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: 'bot',
        time: 'Just now'
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const quickReplies = [
    "Bridal makeup price?",
    "Salon timings?",
    "Location address?",
    "Book appointment",
    "Home service?"
  ]

  // Auto-open chat on page load after 30 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen && !localStorage.getItem('chat-closed')) {
        setIsOpen(true)
      }
    }, 30000)

    return () => clearTimeout(timer)
  }, [isOpen])

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-50 bg-gradient-to-r from-primary to-secondary text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all hover:scale-110 group"
        aria-label="Live Chat"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <MessageCircle className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></span>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></span>
          </div>
        )}
      </button>

      {/* Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 z-50 w-96 max-w-full bg-white rounded-2xl shadow-2xl border border-gray-200 animate-slide-up">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-primary to-secondary text-white p-4 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Beauty Karnal Support</h3>
                  <p className="text-sm opacity-90">Typically replies in 2 minutes</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false)
                  localStorage.setItem('chat-closed', 'true')
                }}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Business Info */}
            <div className="mt-4 flex items-center justify-between text-sm">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>9 AM - 9 PM</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-1" />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-4 bg-gray-50">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-3 ${
                      msg.sender === 'user'
                        ? 'bg-primary text-white rounded-br-none'
                        : 'bg-white text-gray-800 shadow-sm rounded-bl-none border border-gray-200'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-white/70' : 'text-gray-500'}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-bl-none p-3 shadow-sm border border-gray-200">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Replies */}
          <div className="p-3 border-t border-gray-200 bg-white">
            <div className="flex flex-wrap gap-2 mb-3">
              {quickReplies.map((reply, idx) => (
                <button
                  key={idx}
                  onClick={() => setInputText(reply)}
                  className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-full transition"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Message Input */}
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <button
                onClick={handleSend}
                disabled={!inputText.trim()}
                className="bg-gradient-to-r from-primary to-secondary text-white p-3 rounded-full hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Chat Footer */}
          <div className="p-3 bg-gray-50 border-t border-gray-200 rounded-b-2xl text-center">
            <p className="text-xs text-gray-500">
              By continuing, you agree to our{' '}
              <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>
            </p>
          </div>
        </div>
      )}

      {/* WhatsApp Quick Contact */}
      <div className="fixed bottom-24 right-4 z-40">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center bg-green-500 text-white p-3 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
          aria-label="Chat on WhatsApp"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.032 12.202c-.277-.139-1.547-.759-1.779-.845-.232-.086-.402-.139-.572.139-.17.277-.664.845-.813 1.018-.15.173-.309.194-.572.065-.263-.128-1.11-.409-2.114-1.305-.782-.695-1.309-1.553-1.462-1.815-.15-.262-.016-.404.113-.534.114-.113.263-.297.394-.446.131-.149.175-.248.262-.415.087-.167.043-.312-.022-.438-.065-.125-.572-1.377-.784-1.888-.209-.51-.422-.44-.572-.449-.15-.008-.323-.011-.495-.011-.171 0-.45.064-.685.324-.236.26-.9.878-.9 2.14 0 1.263.92 2.483 1.048 2.654.128.171 1.816 2.771 4.399 3.886 2.583 1.115 2.583.743 3.05.743.465 0 1.495-.609 1.705-1.198.21-.589.21-1.094.147-1.198-.064-.104-.236-.167-.572-.306z"/>
          </svg>
        </a>
      </div>
    </>
  )
}