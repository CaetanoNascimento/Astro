import React from 'react'
import SectionHeader from './SectionHeader'
import { WA_NUMBER } from '../data/contact'

const laudos = [
  {
    acronym: 'LTCAT',
    title: 'Laudo Técnico das Condições Ambientais do Trabalho',
    nr: 'Previdência Social',
    desc: 'Documento técnico elaborado por Médico do Trabalho ou Engenheiro de Segurança que avalia as condições ambientais do trabalho para fins previdenciários. Comprova se o trabalhador está exposto a agentes nocivos que justifiquem a aposentadoria especial.',
    highlights: ['Aposentadoria Especial', 'Agentes Físicos, Químicos e Biológicos', 'Validade legal'],
    borderColor: 'border-l-astro-green',
    bgGradient: 'from-astro-green/5 to-transparent',
  },
  {
    acronym: 'LTINS',
    title: 'Laudo Técnico de Insalubridade',
    nr: 'NR 15',
    desc: 'Avaliação técnica das condições insalubres do ambiente de trabalho. Verifica a presença de agentes nocivos à saúde acima dos limites de tolerância, determinando o grau de insalubridade (mínimo, médio ou máximo) para pagamento do adicional.',
    highlights: ['Grau Mínimo, Médio ou Máximo', 'Adicional de Insalubridade', 'NR 15 compliant'],
    borderColor: 'border-l-astro-yellow',
    bgGradient: 'from-astro-yellow/5 to-transparent',
  },
  {
    acronym: 'LTPER',
    title: 'Laudo Técnico de Periculosidade',
    nr: 'NR 16',
    desc: 'Avaliação das atividades e operações perigosas que expõem o trabalhador a inflamáveis, explosivos, energia elétrica, radiações ionizantes ou substâncias radioativas, determinando o direito ao adicional de periculosidade de 30% sobre o salário.',
    highlights: ['Adicional de 30%', 'Energia Elétrica, Explosivos', 'NR 16 compliant'],
    borderColor: 'border-l-red-400',
    bgGradient: 'from-red-50 to-transparent',
  },
]

export default function Laudos() {
  return (
    <section id="laudos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="LAUDOS"
          subtitle="Laudos técnicos elaborados por profissionais habilitados, com validade legal e em conformidade com a legislação trabalhista e previdenciária vigente."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {laudos.map((l) => (
            <div
              key={l.acronym}
              className={`laudos-block border-l-4 ${l.borderColor} bg-gradient-to-br ${l.bgGradient} group`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl font-black text-astro-green/10 group-hover:text-astro-green/20 transition-colors leading-none select-none">
                  {l.acronym}
                </span>
                <span className="bg-astro-green/10 text-astro-green text-xs font-bold px-3 py-1 rounded-full flex-shrink-0 mt-1">
                  {l.nr}
                </span>
              </div>

              <h3 className="text-base font-black text-astro-green mb-3 uppercase leading-tight">
                {l.title}
              </h3>

              <div className="w-8 h-0.5 bg-astro-yellow mb-4 rounded-full group-hover:w-16 transition-all duration-500" />

              <p className="text-sm text-gray-600 leading-relaxed mb-5">{l.desc}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {l.highlights.map((h) => (
                  <span key={h} className="text-xs bg-white border border-gray-200 text-gray-700 font-medium px-2.5 py-1 rounded-full shadow-sm">
                    ✓ {h}
                  </span>
                ))}
              </div>

              <a
                href={`https://wa.me/${WA_NUMBER}?text=Olá! Preciso de um laudo técnico.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-astro-green hover:underline transition-all"
              >
                Solicitar este laudo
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
