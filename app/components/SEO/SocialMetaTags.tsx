export default function SocialMetaTags() {
  const siteUrl = 'https://beautykarnal.com'
  
  return (
    <>
      {/* Open Graph for Facebook */}
      <meta property="og:site_name" content="Beauty Karnal" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:country-name" content="India" />
      <meta property="og:region" content="Haryana" />
      <meta property="og:postal-code" content="132001" />
      <meta property="og:latitude" content="29.6857" />
      <meta property="og:longitude" content="76.9905" />
      <meta property="place:location:latitude" content="29.6857" />
      <meta property="place:location:longitude" content="76.9905" />
      <meta property="business:contact_data:street_address" content="Model Town" />
      <meta property="business:contact_data:locality" content="Karnal" />
      <meta property="business:contact_data:region" content="Haryana" />
      <meta property="business:contact_data:postal_code" content="132001" />
      <meta property="business:contact_data:country_name" content="India" />
      <meta property="business:contact_data:email" content="info@beautykarnal.com" />
      <meta property="business:contact_data:phone_number" content="+91-9876543210" />
      <meta property="business:contact_data:website" content={siteUrl} />
      
      {/* Facebook App ID */}
      <meta property="fb:app_id" content="your-facebook-app-id" />
      <meta property="fb:pages" content="your-facebook-page-id" />
      
      {/* Facebook Admins */}
      <meta property="fb:admins" content="facebook-admin-id" />
      
      {/* Twitter Cards Enhanced */}
      <meta name="twitter:site" content="@beautykarnal" />
      <meta name="twitter:creator" content="@tarunkapoor" />
      <meta name="twitter:label1" content="Location" />
      <meta name="twitter:data1" content="Karnal, Haryana" />
      <meta name="twitter:label2" content="Services" />
      <meta name="twitter:data2" content="Makeup, Salon, Bridal" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:app:name:iphone" content="Beauty Karnal" />
      <meta name="twitter:app:id:iphone" content="id123456789" />
      <meta name="twitter:app:name:ipad" content="Beauty Karnal" />
      <meta name="twitter:app:id:ipad" content="id123456789" />
      <meta name="twitter:app:name:googleplay" content="Beauty Karnal" />
      <meta name="twitter:app:id:googleplay" content="com.beautykarnal.app" />
      
      {/* LinkedIn Meta Tags */}
      <meta property="linkedin:owner" content="https://www.linkedin.com/company/beautykarnal" />
      <meta property="linkedin:published_time" content={new Date().toISOString()} />
      
      {/* Pinterest Meta Tags */}
      <meta name="pinterest" content="nopin" description="Best Makeup Artist in Karnal" />
      <meta property="pinterest:media" content={`${siteUrl}/pinterest-image.jpg`} />
      <meta property="pinterest:source" content={siteUrl} />
      
      {/* Instagram Meta Tags */}
      <meta property="instapp:owner_user_id" content="instagram-user-id" />
      
      {/* WhatsApp Meta Tags */}
      <meta property="og:whatsapp" content="company" />
      
      {/* Additional Social Meta Tags */}
      <meta name="publisher" content="Beauty Karnal" />
      <meta name="author" content="Tarun Kapoor, Beauty Karnal Team" />
      <meta name="coverage" content="Worldwide" />
      <meta name="distribution" content="Global" />
      <meta name="rating" content="General" />
      <meta name="revisit-after" content="7 days" />
      <meta name="target" content="all" />
      <meta name="audience" content="all" />
      <meta name="coverage" content="Worldwide" />
      <meta name="distribution" content="Global" />
      
      {/* Article Meta Tags for Blog Content */}
      <meta property="article:author" content="Tarun Kapoor" />
      <meta property="article:publisher" content="Beauty Karnal" />
      <meta property="article:section" content="Beauty & Makeup" />
      <meta property="article:tag" content="makeup, beauty, salon, karnal" />
      <meta property="article:published_time" content="2024-01-01T00:00:00+05:30" />
      <meta property="article:modified_time" content={new Date().toISOString()} />
      
      {/* Product Meta Tags for Services */}
      <meta property="product:brand" content="Beauty Karnal" />
      <meta property="product:availability" content="in stock" />
      <meta property="product:condition" content="new" />
      <meta property="product:price:amount" content="8999" />
      <meta property="product:price:currency" content="INR" />
      <meta property="product:retailer_item_id" content="BK001" />
      
      {/* Review Meta Tags */}
      <meta property="review:rating:value" content="4.9" />
      <meta property="review:rating:scale" content="5" />
      <meta property="review:rating:worst" content="1" />
      <meta property="review:rating:best" content="5" />
      <meta property="review:author" content="Happy Customer" />
      <meta property="review:item_reviewed" content="Bridal Makeup Services" />
      
      {/* Local Business Meta Tags */}
      <meta property="localbusiness:name" content="Beauty Karnal" />
      <meta property="localbusiness:description" content="Best Makeup Artist & Salon in Karnal" />
      <meta property="localbusiness:url" content={siteUrl} />
      <meta property="localbusiness:telephone" content="+91-9876543210" />
      <meta property="localbusiness:street_address" content="Model Town" />
      <meta property="localbusiness:locality" content="Karnal" />
      <meta property="localbusiness:region" content="Haryana" />
      <meta property="localbusiness:postal_code" content="132001" />
      <meta property="localbusiness:country_name" content="India" />
      <meta property="localbusiness:opening_hours" content="Mo-Su 09:00-21:00" />
      <meta property="localbusiness:price_range" content="₹₹₹" />
      <meta property="localbusiness:latitude" content="29.6857" />
      <meta property="localbusiness:longitude" content="76.9905" />
      
      {/* Additional Meta Tags for Better SEO */}
      <meta name="googlebot-news" content="index" />
      <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="slurp" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      
      {/* Content Language */}
      <meta httpEquiv="content-language" content="en, hi" />
      <meta name="language" content="English, Hindi" />
      
      {/* Content Type */}
      <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
      
      {/* Content Style Type */}
      <meta httpEquiv="Content-Style-Type" content="text/css" />
      
      {/* Content Script Type */}
      <meta httpEquiv="Content-Script-Type" content="text/javascript" />
      
      {/* Expires */}
      <meta httpEquiv="Expires" content="0" />
      
      {/* Cache Control */}
      <meta httpEquiv="Cache-Control" content="public, max-age=31536000" />
      
      {/* Pragma */}
      <meta httpEquiv="Pragma" content="no-cache" />
      
      {/* Windows Specific */}
      <meta name="msapplication-TileImage" content="/mstile-144x144.png" />
      <meta name="msapplication-square70x70logo" content="/mstile-70x70.png" />
      <meta name="msapplication-square150x150logo" content="/mstile-150x150.png" />
      <meta name="msapplication-wide310x150logo" content="/mstile-310x150.png" />
      <meta name="msapplication-square310x310logo" content="/mstile-310x310.png" />
      
      {/* Apple Specific */}
      <meta name="apple-itunes-app" content="app-id=123456789" />
      <meta name="apple-mobile-web-app-title" content="Beauty Karnal" />
      
      {/* Android Specific */}
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="application-name" content="Beauty Karnal" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={siteUrl} />
      
      {/* Alternate URLs for different languages */}
      <link rel="alternate" href={`${siteUrl}/hi`} hrefLang="hi" />
      <link rel="alternate" href={`${siteUrl}/en`} hrefLang="en" />
      <link rel="alternate" href={siteUrl} hrefLang="x-default" />
      
      {/* AMP HTML if available */}
      <link rel="amphtml" href={`${siteUrl}/amp`} />
      
      {/* Preload critical social images */}
      <link rel="preload" as="image" href={`${siteUrl}/social-share.jpg`} />
      <link rel="preload" as="image" href={`${siteUrl}/og-image.jpg`} />
      <link rel="preload" as="image" href={`${siteUrl}/twitter-card.jpg`} />
      
      {/* DNS Prefetch for social networks */}
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.gstatic.com" />
      <link rel="dns-prefetch" href="//www.google.com" />
      <link rel="dns-prefetch" href="//www.google-analytics.com" />
      <link rel="dns-prefetch" href="//connect.facebook.net" />
      <link rel="dns-prefetch" href="//platform.twitter.com" />
      <link rel="dns-prefetch" href="//www.linkedin.com" />
      <link rel="dns-prefetch" href="//www.instagram.com" />
      <link rel="dns-prefetch" href="//www.pinterest.com" />
    </>
  )
}