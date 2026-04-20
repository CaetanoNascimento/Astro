import React from 'react'

export default function Logo({ className = 'h-14 w-auto' }) {
  return (
    <img
      src="/logo astro.png"
      alt="Astro Segurança do Trabalho"
      className={`object-contain ${className}`}
    />
  )
}
