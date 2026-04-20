import React from 'react'
import SectionHeader from './SectionHeader'
import WhatsAppIcon from './icons/WhatsAppIcon'
import { WA_NUMBER } from '../data/contact'

const STARS = Array.from({ length: 5 }, (_, i) => (
  <svg key={i} className="w-4 h-4 text-astro-yellow" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
))

const testimonials = [
  {
    name: 'Carlos Mendes',
    company: 'Construtora CM Ltda.',
    role: 'Diretor de Operações',
    text: 'A Astro Segurança transformou completamente a nossa gestão de SST. Todos os nossos documentos estão em dia, os treinamentos foram realizados com excelência e nossa equipe está muito mais consciente sobre segurança.',
    initials: 'CM',
    avatarBg: 'bg-astro-green',
    avatarText: 'text-white',
  },
  {
    name: 'Ana Paula Ferreira',
    company: 'Indústria Metal SP',
    role: 'Gerente de RH',
    text: 'Excelente empresa! Atendimento rápido, profissionais altamente qualificados e laudos entregues dentro do prazo. Recomendo para qualquer empresa que busca estar em conformidade com as NRs.',
    initials: 'AP',
    avatarBg: 'bg-astro-yellow',
    avatarText: 'text-astro-green',
  },
  {
    name: 'Roberto Silva',
    company: 'Transportadora RS',
    role: 'Proprietário',
    text: 'O PGR e PCMSO que a Astro elaborou para nós foram fundamentais para passar na fiscalização do MTE sem nenhuma irregularidade. Profissionais comprometidos e muito competentes.',
    initials: 'RS',
    avatarBg: 'bg-astro-green-light',
    avatarText: 'text-white',
  },
]

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block w-12 h-1.5 bg-astro-yellow rounded-full mb-4" />
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-astro-yellow">
            DEIXE VOCÊ TAMBÉM SEU RECADO
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
            Veja o que nossos clientes dizem sobre os serviços da Astro Segurança do Trabalho. Sua satisfação é nossa maior conquista.
          </p>
          <a
            href={`https://wa.me/${WA_NUMBER}?text=Olá! Gostaria de deixar meu depoimento sobre os serviços da Astro.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 bg-astro-yellow text-astro-green font-bold px-6 py-2.5 rounded-full text-sm transition-all duration-300 hover:bg-astro-yellow-dark hover:shadow-md hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Enviar meu depoimento
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card group flex flex-col">
              <svg className="w-8 h-8 text-astro-yellow/50 mb-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <p className="text-sm text-gray-600 leading-relaxed flex-1 italic">"{t.text}"</p>

              <div className="flex gap-0.5 my-4">{STARS}</div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className={`w-11 h-11 ${t.avatarBg} rounded-full flex items-center justify-center flex-shrink-0 shadow-md`}>
                  <span className={`text-sm font-black ${t.avatarText}`}>{t.initials}</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role} · {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
