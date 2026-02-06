'use client'

import { useState, useEffect } from 'react'
import { X, Cookie, Shield } from 'lucide-react'

export default function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false)

  useEffect(() => {
    // Check if user has already given consent
    const hasConsent = localStorage.getItem('cookie-consent')
    if (!hasConsent) {
      setTimeout(() => {
        setShowConsent(true)
      }, 2000) // Show after 2 seconds
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setShowConsent(false)
    
    // Initialize analytics after consent
    initializeAnalytics()
  }

  const rejectCookies = () => {
    localStorage.setItem('cookie-consent', 'rejected')
    setShowConsent(false)
  }

  const initializeAnalytics = () => {
    // Initialize analytics scripts here
    console.log('Analytics initialized with consent')
  }

  if (!showConsent) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-gray-200 shadow-2xl">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <Cookie className="w-5 h-5 text-primary mr-2" />
              <Shield className="w-5 h-5 text-secondary mr-2" />
              <h3 className="font-bold text-lg">Cookie & Privacy Settings</h3>
            </div>
            
            <p className="text-gray-600 text-sm">
              We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, 
              and personalize content. By clicking "Accept All", you consent to our use of cookies. 
              You can manage your preferences in "Cookie Settings".
            </p>
            
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={() => window.open('/privacy-policy', '_blank')}
                className="text-sm text-primary hover:underline"
              >
                Privacy Policy
              </button>
              <span className="text-gray-400">•</span>
              <button
                onClick={() => window.open('/cookie-policy', '_blank')}
                className="text-sm text-primary hover:underline"
              >
                Cookie Policy
              </button>
              <span className="text-gray-400">•</span>
              <button
                onClick={() => window.open('/terms', '_blank')}
                className="text-sm text-primary hover:underline"
              >
                Terms of Service
              </button>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={rejectCookies}
              className="px-6 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Reject All
            </button>
            
            <button
              onClick={() => {
                // Open cookie settings modal
                document.getElementById('cookie-settings')?.classList.remove('hidden')
              }}
              className="px-6 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition"
            >
              Cookie Settings
            </button>
            
            <button
              onClick={acceptCookies}
              className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition"
            >
              Accept All
            </button>
            
            <button
              onClick={() => setShowConsent(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Cookie Settings Modal */}
      <div id="cookie-settings" className="hidden fixed inset-0 z-50 overflow-auto bg-black bg-opacity-50">
        <div className="relative min-h-screen flex items-center justify-center p-4">
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Cookie Settings</h2>
                <button
                  onClick={() => document.getElementById('cookie-settings')?.classList.add('hidden')}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Essential Cookies */}
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-bold">Essential Cookies</h3>
                      <p className="text-sm text-gray-600">Always Active</p>
                    </div>
                    <input
                      type="checkbox"
                      checked
                      disabled
                      className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded"
                    />
                  </div>
                  <p className="text-sm text-gray-600">
                    These cookies are necessary for the website to function and cannot be switched off.
                  </p>
                </div>
                
                {/* Analytics Cookies */}
                <div className="p-4 border border-gray-200 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-bold">Analytics Cookies</h3>
                      <p className="text-sm text-gray-600">Help us improve our website</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <p className="text-sm text-gray-600">
                    Allow us to analyze website traffic and improve user experience.
                  </p>
                </div>
                
                {/* Marketing Cookies */}
                <div className="p-4 border border-gray-200 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-bold">Marketing Cookies</h3>
                      <p className="text-sm text-gray-600">Personalized advertisements</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <p className="text-sm text-gray-600">
                    Used to deliver advertisements more relevant to you and your interests.
                  </p>
                </div>
                
                {/* Social Media Cookies */}
                <div className="p-4 border border-gray-200 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-bold">Social Media Cookies</h3>
                      <p className="text-sm text-gray-600">Enable social sharing</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <p className="text-sm text-gray-600">
                    Allow you to share content directly to social media platforms.
                  </p>
                </div>
              </div>
              
              <div className="mt-8 flex justify-end gap-4">
                <button
                  onClick={() => document.getElementById('cookie-settings')?.classList.add('hidden')}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    acceptCookies()
                    document.getElementById('cookie-settings')?.classList.add('hidden')
                  }}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}