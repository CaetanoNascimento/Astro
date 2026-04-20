import React from 'react'
import WhatsAppIcon from './icons/WhatsAppIcon'
import { PHONES } from '../data/contact'

export default function ContactBanner() {
  return (
    <div className="bg-astro-yellow py-5 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-10 bg-astro-green rounded-full hidden sm:block" />
          <div>
            <p className="text-xs font-semibold text-astro-green/70 uppercase tracking-wider">Entre em contato</p>
            <p className="text-xl sm:text-2xl font-black text-astro-green uppercase tracking-wide">
              SOLICITE UM ORÇAMENTO
            </p>
          </div>
        </div>

        {/* Right — Phones */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
          {PHONES.map((p) => (
            <a
              key={p.number}
              href={`https://wa.me/${p.wa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-astro-green text-white font-bold px-5 py-3 rounded-xl transition-all duration-300 hover:bg-astro-green-light hover:shadow-lg hover:-translate-y-0.5 group"
            >
              <WhatsAppIcon className="w-5 h-5 text-green-300 group-hover:scale-110 transition-transform" />
              <span className="text-sm">{p.number}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
