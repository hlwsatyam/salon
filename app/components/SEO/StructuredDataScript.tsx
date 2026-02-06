'use client'

import Script from 'next/script'

interface StructuredDataScriptProps {
  data: any
}

export default function StructuredDataScript({ data }: StructuredDataScriptProps) {
  return (
    <Script
      id={`structured-data-${Date.now()}`}
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data)
      }}
    />
  )
}