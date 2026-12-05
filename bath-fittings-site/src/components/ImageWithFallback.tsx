import { useState, useEffect } from 'react'

interface ImageWithFallbackProps {
  src?: string
  alt: string
  label?: string
  className?: string
  fallbackClassName?: string
  loading?: 'lazy' | 'eager'
}

export default function ImageWithFallback({
  src,
  alt,
  label,
  className = '',
  fallbackClassName = '',
  loading,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-ivory border border-line/60 px-6 text-center ${fallbackClassName}`}
      >
        <span className="font-serif text-lg text-metal">{label ?? alt}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
