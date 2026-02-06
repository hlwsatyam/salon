'use client'

import { useEffect } from 'react'
import Script from 'next/script'

export default function PageSpeedInsights() {
  useEffect(() => {
    // Real User Monitoring (RUM) - Core Web Vitals tracking
    if (typeof window !== 'undefined') {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          // Log Core Web Vitals to console (in production, send to analytics)
          console.log(`[CWV] ${entry.name}:`, entry.toJSON());
        }
      });

      observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] });
    }
  }, []);

  return (
    <>
      {/* Google Analytics */}
      <Script
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX', {
              page_path: window.location.pathname,
              anonymize_ip: true,
              cookie_flags: 'SameSite=None;Secure'
            });
            
            // Enhanced ecommerce tracking for beauty services
            gtag('event', 'page_view', {
              'send_to': 'G-XXXXXXXXXX',
              'page_title': document.title,
              'page_location': window.location.href,
              'page_path': window.location.pathname,
              'business_type': 'beauty_salon',
              'location': 'karnal'
            });
          `,
        }}
      />

      {/* Google Tag Manager */}
      <Script
        id="gtm"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-XXXXXX');
          `,
        }}
      />

      {/* Microsoft Clarity */}
      <Script
        id="clarity"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xxxxxxxxxx");
          `,
        }}
      />

      {/* Facebook Pixel */}
      <Script
        id="facebook-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'XXXXXXXXXXXXXXX');
            fbq('track', 'PageView');
            
            // Track custom events for beauty services
            fbq('trackCustom', 'VisitBeautySalon', {
              location: 'Karnal',
              service_type: 'makeup_salon'
            });
          `,
        }}
      />

      {/* Hotjar */}
      <Script
        id="hotjar"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(h,o,t,j,a,r){
              h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
              h._hjSettings={hjid:xxxxxxx,hjsv:6};
              a=o.getElementsByTagName('head')[0];
              r=o.createElement('script');r.async=1;
              r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
              a.appendChild(r);
            })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
          `,
        }}
      />

      {/* Custom Analytics for Beauty Business */}
      <Script
        id="custom-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            // Track user engagement with beauty services
            window.addEventListener('load', function() {
              // Track page load time
              const perfData = window.performance.timing;
              const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
              
              // Send to dataLayer
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({
                'event': 'page_performance',
                'page_load_time': pageLoadTime,
                'page_type': 'beauty_salon',
                'business_name': 'Beauty Karnal'
              });
              
              // Track user interactions
              document.addEventListener('click', function(e) {
                if (e.target.matches('a[href*="contact"], a[href*="book"], button, .btn')) {
                  window.dataLayer.push({
                    'event': 'user_interaction',
                    'interaction_type': 'click',
                    'element_text': e.target.textContent.trim().substring(0, 50),
                    'page_section': e.target.closest('section')?.id || 'unknown'
                  });
                }
              });
              
              // Track form submissions
              const forms = document.querySelectorAll('form');
              forms.forEach(form => {
                form.addEventListener('submit', function() {
                  window.dataLayer.push({
                    'event': 'form_submission',
                    'form_id': form.id || 'unknown',
                    'form_type': 'beauty_service_enquiry'
                  });
                });
              });
              
              // Track service interest
              const serviceLinks = document.querySelectorAll('a[href*="service"], a[href*="bridal"], a[href*="makeup"]');
              serviceLinks.forEach(link => {
                link.addEventListener('click', function() {
                  window.dataLayer.push({
                    'event': 'service_interest',
                    'service_name': this.textContent.trim(),
                    'service_category': 'beauty_makeup'
                  });
                });
              });
            });
            
            // Track scroll depth
            let scrollTracked = [];
            window.addEventListener('scroll', function() {
              const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
              const milestones = [25, 50, 75, 90, 100];
              
              milestones.forEach(milestone => {
                if (scrollPercent >= milestone && !scrollTracked.includes(milestone)) {
                  scrollTracked.push(milestone);
                  window.dataLayer.push({
                    'event': 'scroll_depth',
                    'scroll_percentage': milestone,
                    'page_url': window.location.href
                  });
                }
              });
            });
            
            // Track time on page
            let pageEnterTime = Date.now();
            window.addEventListener('beforeunload', function() {
              const timeSpent = Date.now() - pageEnterTime;
              window.dataLayer.push({
                'event': 'time_on_page',
                'time_spent_ms': timeSpent,
                'time_spent_seconds': Math.round(timeSpent / 1000)
              });
            });
          `,
        }}
      />

      {/* Google Search Console Verification */}
      <meta name="google-site-verification" content="verification_code_here" />
      
      {/* Bing Webmaster Tools */}
      <meta name="msvalidate.01" content="bing_verification_code" />
      
      {/* Yandex Webmaster */}
      <meta name="yandex-verification" content="yandex_verification_code" />
      
      {/* Baidu Verification */}
      <meta name="baidu-site-verification" content="baidu_verification_code" />
      
      {/* Pinterest Verification */}
      <meta name="p:domain_verify" content="pinterest_verification_code" />
      
      {/* Ahrefs Verification */}
      <meta name="ahrefs-site-verification" content="ahrefs_verification_code" />
      
      {/* Google AdSense */}
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-xxxxxxxxxxxxxx"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
    </>
  )
}