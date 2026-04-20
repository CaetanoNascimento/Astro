import React from 'react'

export default function SectionHeader({ title, subtitle, titleClass = '' }) {
  return (
    <div className="text-center mb-14">
      <span className="inline-block w-12 h-1.5 bg-astro-yellow rounded-full mb-4" />
      <h2 className={`section-title mx-auto ${titleClass}`}>{title}</h2>
      {subtitle && (
        <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">{subtitle}</p>
      )}
    </div>
  )
}
