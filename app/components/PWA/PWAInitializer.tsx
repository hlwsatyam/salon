import Script from "next/script";

export default function PWAInitializer() {
  return (
    <>
      {/* PWA Meta Tags */}
      <meta name="application-name" content="Beauty Karnal" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content="Beauty Karnal" />
      <meta name="description" content="Best Makeup Artist & Salon in Karnal" />
      <meta name="format-detection" content="telephone=no" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="msapplication-config" content="/browserconfig.xml" />
      <meta name="msapplication-TileColor" content="#FF6B8B" />
      <meta name="msapplication-tap-highlight" content="no" />
      <meta name="theme-color" content="#FF6B8B" />
      
      {/* Apple Touch Icons */}
      <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
      <link rel="apple-touch-icon" sizes="152x152" href="/icons/touch-icon-ipad.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/icons/touch-icon-iphone-retina.png" />
      <link rel="apple-touch-icon" sizes="167x167" href="/icons/touch-icon-ipad-retina.png" />
      
      {/* Splash Screens for iOS */}
      <link rel="apple-touch-startup-image" href="/splash/apple-splash-2048-2732.jpg" media="(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)" />
      <link rel="apple-touch-startup-image" href="/splash/apple-splash-2732-2048.jpg" media="(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)" />
      
      {/* Service Worker Registration Script */}
      <Script
        id="service-worker"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            if ('serviceWorker' in navigator && window.location.hostname !== 'localhost') {
              window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js').then(
                  function(registration) {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                    
                    // Check for updates
                    registration.addEventListener('updatefound', function() {
                      const newWorker = registration.installing;
                      console.log('New service worker found:', newWorker);
                      
                      newWorker.addEventListener('statechange', function() {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                          // New content available
                          console.log('New content available; please refresh.');
                          
                          // Show update notification to user
                          if (confirm('New version available! Refresh to update?')) {
                            window.location.reload();
                          }
                        }
                      });
                    });
                  },
                  function(err) {
                    console.log('ServiceWorker registration failed: ', err);
                  }
                );
                
                // Periodic sync for background updates
                if ('periodicSync' in registration) {
                  try {
                    const periodicSync = await registration.periodicSync.register('beauty-updates', {
                      minInterval: 24 * 60 * 60 * 1000, // 1 day
                    });
                    console.log('Periodic sync registered:', periodicSync);
                  } catch (error) {
                    console.log('Periodic sync could not be registered:', error);
                  }
                }
              });
            }
            
            // Handle offline/online events
            window.addEventListener('online', function() {
              document.documentElement.classList.remove('offline');
              document.documentElement.classList.add('online');
              
              // Sync any pending data
              if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
                navigator.serviceWorker.controller.postMessage({
                  type: 'SYNC_DATA',
                  timestamp: new Date().toISOString()
                });
              }
            });
            
            window.addEventListener('offline', function() {
              document.documentElement.classList.remove('online');
              document.documentElement.classList.add('offline');
              
              // Show offline notification
              if (!document.getElementById('offline-notification')) {
                const notification = document.createElement('div');
                notification.id = 'offline-notification';
                notification.innerHTML = 'You are currently offline. Some features may be limited.';
                notification.style.cssText = \`
                  position: fixed;
                  top: 0;
                  left: 0;
                  right: 0;
                  background: #f44336;
                  color: white;
                  text-align: center;
                  padding: 10px;
                  z-index: 10000;
                  font-weight: bold;
                \`;
                document.body.appendChild(notification);
                
                setTimeout(() => {
                  if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                  }
                }, 5000);
              }
            });
            
            // Check initial connection status
            if (!navigator.onLine) {
              window.dispatchEvent(new Event('offline'));
            }
            
            // Cache management
            const CACHE_NAME = 'beauty-karnal-v1';
            const urlsToCache = [
              '/',
              '/about',
              '/contact',
              '/services',
              '/styles.css',
              '/app.js'
            ];
            
            // Background sync for forms
            if ('serviceWorker' in navigator && 'SyncManager' in window) {
              navigator.serviceWorker.ready.then(function(registration) {
                // Register background sync for form submissions
                document.querySelectorAll('form').forEach(form => {
                  form.addEventListener('submit', async function(e) {
                    if (!navigator.onLine) {
                      e.preventDefault();
                      
                      const formData = new FormData(form);
                      const formObject = {};
                      formData.forEach((value, key) => {
                        formObject[key] = value;
                      });
                      
                      // Store form data in IndexedDB
                      const db = await openDB('beauty-forms', 1, {
                        upgrade(db) {
                          db.createObjectStore('pending-forms', {
                            keyPath: 'id',
                            autoIncrement: true
                          });
                        }
                      });
                      
                      await db.add('pending-forms', {
                        formData: formObject,
                        timestamp: new Date().toISOString(),
                        formId: form.id || 'unknown'
                      });
                      
                      // Register sync
                      await registration.sync.register('form-submission');
                      
                      // Show success message
                      alert('Form saved offline. It will be submitted when you are back online.');
                    }
                  });
                });
              });
            }
          `,
        }}
      />
      
      {/* Web App Manifest */}
      <link rel="manifest" href="/manifest.json" />
      
      {/* Theme Color for Different Browsers */}
      <meta name="theme-color" content="#FF6B8B" media="(prefers-color-scheme: light)" />
      <meta name="theme-color" content="#1A202C" media="(prefers-color-scheme: dark)" />
      
      {/* Mask Icon for Safari */}
      <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#FF6B8B" />
    </>
  )
}