export default function PerformanceOptimizer() {
  return (
    <>
      {/* Viewport */}
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      
      {/* Disable translation */}
      <meta name="google" content="notranslate" />
      
      {/* Disable phone number detection on iOS */}
      <meta name="format-detection" content="telephone=no" />
      
      {/* Cache Control */}
      <meta httpEquiv="Cache-Control" content="public, max-age=31536000, immutable" />
      
      {/* X-UA-Compatible for IE */}
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      
      {/* Mobile Web App Capable */}
      <meta name="mobile-web-app-capable" content="yes" />
      
      {/* Disable auto zoom on mobile */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    </>
  )
}