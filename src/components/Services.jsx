import React from 'react'
import SectionHeader from './SectionHeader'
import { WA_NUMBER } from '../data/contact'

const services = [
  {
    tag: 'NR 1',
    title: 'PGR',
    fullTitle: 'Programa de Gerenciamento de Riscos',
    desc: 'Identificação, avaliação e controle dos riscos ocupacionais presentes no ambiente de trabalho, com plano de ação estruturado e atualização periódica conforme NR 1.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    tag: 'NR 7',
    title: 'PCMSO',
    fullTitle: 'Programa de Controle Médico de Saúde Ocupacional',
    desc: 'Promoção e preservação da saúde dos trabalhadores através de exames médicos ocupacionais (admissional, periódico, demissional) e monitoramento clínico contínuo.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    tag: 'Ergonomia',
    title: 'AET',
    fullTitle: 'Análise Ergonômica do Trabalho',
    desc: 'Avaliação detalhada das condições ergonômicas dos postos de trabalho, identificando fatores de risco e propondo melhorias para o bem-estar e produtividade dos colaboradores.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
  },
  {
    tag: 'Previdência',
    title: 'PPP',
    fullTitle: 'Perfil Profissiográfico Previdenciário',
    desc: 'Documento histórico-laboral do trabalhador que registra exposição a agentes nocivos para fins previdenciários, aposentadoria especial e reconhecimento de direitos trabalhistas.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="SERVIÇOS"
          subtitle="Soluções completas em Segurança e Saúde do Trabalho, desenvolvidas por especialistas para manter sua empresa em conformidade."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div key={s.title} className="card-service group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-astro-green to-astro-green-light transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div className="w-14 h-14 bg-astro-green/10 group-hover:bg-astro-green rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300">
                <span className="text-astro-green group-hover:text-white transition-colors duration-300">
                  {s.icon}
                </span>
              </div>

              <span className="inline-block bg-astro-yellow/30 text-astro-green text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                {s.tag}
              </span>

              <h3 className="text-2xl font-black text-astro-green mb-1">{s.title}</h3>
              <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wide leading-tight">{s.fullTitle}</p>

              <div className="w-8 h-0.5 bg-astro-yellow mb-3 rounded-full group-hover:w-full transition-all duration-500" />

              <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>

              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-astro-green hover:text-astro-green-light transition-colors"
              >
                Saiba mais
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
