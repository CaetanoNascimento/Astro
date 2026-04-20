import React from 'react'
import SectionHeader from './SectionHeader'
import { WA_NUMBER } from '../data/contact'

function Icon({ d, d2, circle, rect }) {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {circle && <circle cx={circle.cx} cy={circle.cy} r={circle.r} strokeWidth={2} />}
      {rect && <rect x={rect.x} y={rect.y} width={rect.w} height={rect.h} rx={rect.rx} strokeWidth={2} />}
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
      {d2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d2} />}
    </svg>
  )
}

const trainings = [
  { nr: 'NR 5',  label: 'CIPA',             icon: <Icon d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /> },
  { nr: 'NR 6',  label: 'EPI',              icon: <Icon d="M12 2C8 2 4 5 4 9h16c0-4-4-7-8-7zM3 12h18M5 12v4a7 7 0 0014 0v-4" /> },
  { nr: 'NR 10', label: 'Eletricidade',     icon: <Icon d="M13 10V3L4 14h7v7l9-11h-7z" /> },
  { nr: 'NR 11', label: 'Transporte',       icon: <Icon d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" d2="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l1 1h1m8-1V7h3l3 5v4h-2m-5 0h5" /> },
  { nr: 'NR 12', label: 'Máquinas',        icon: <Icon d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" d2="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /> },
  { nr: 'NR 13', label: 'Caldeiras',       icon: <Icon d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" d2="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" /> },
  { nr: 'NR 17', label: 'Ergonomia',       icon: <Icon d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /> },
  { nr: 'NR 18', label: 'PCMAT',           icon: <Icon d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /> },
  { nr: 'NR 20', label: 'Inflamáveis',    icon: <Icon d="M12 3c-4.97 5.328-7 8.64-7 11a7 7 0 0014 0c0-2.36-2.03-5.672-7-11z" /> },
  { nr: 'NR 23', label: 'Incêndio',        icon: <Icon d="M12 2c0 0-7 6.5-7 12a7 7 0 0014 0C19 8.5 12 2 12 2zM9 17c1-2 3-3 3-3s2 1 3 3" /> },
  { nr: 'NR 33', label: 'Esp. Confinado', icon: <Icon d="M9 12h6M12 9v6" circle={{ cx: 12, cy: 12, r: 9 }} /> },
  { nr: 'NR 35', label: 'Trab. Altura',   icon: <Icon d="M5 10l7-7m0 0l7 7m-7-7v18" /> },
  { nr: 'PRIMEIROS SOCORROS', label: 'Socorros', icon: <Icon d="M12 8v8m-4-4h8" rect={{ x: 3, y: 3, w: 18, h: 18, rx: 4 }} /> },
  { nr: 'NR 32', label: 'Saúde',          icon: <Icon d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /> },
]

export default function Trainings() {
  return (
    <section id="treinamentos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left — Title */}
          <div className="lg:w-56 flex-shrink-0">
            <div className="lg:sticky lg:top-28">
              <span className="block w-12 h-1.5 bg-astro-yellow mb-4 rounded-full" />
              <h2 className="section-title text-left">TREINAMENTOS</h2>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                Capacitação completa conforme as Normas Regulamentadoras vigentes do MTE.
              </p>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=Olá! Gostaria de saber mais sobre os treinamentos.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green text-sm mt-6 inline-flex"
              >
                Solicitar treinamento
              </a>
            </div>
          </div>

          {/* Right — Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-7 gap-3">
              {trainings.map((t) => (
                <div key={t.nr} className="training-card group">
                  <div className="w-12 h-12 bg-astro-green/10 group-hover:bg-astro-green rounded-xl flex items-center justify-center transition-colors duration-300">
                    <div className="text-astro-green group-hover:text-white transition-colors duration-300">
                      {t.icon}
                    </div>
                  </div>
                  <span className="inline-block bg-gray-900 text-white text-[9px] font-bold px-2 py-0.5 rounded-md text-center leading-tight">
                    {t.nr}
                  </span>
                  <span className="text-[10px] text-gray-500 font-medium text-center leading-tight">{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
