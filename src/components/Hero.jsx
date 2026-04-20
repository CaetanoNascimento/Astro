import React from 'react'

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 flex items-center overflow-hidden pt-20">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-astro-yellow/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 bg-astro-green/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-astro-green/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh] py-12">
          {/* Left — Copy */}
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-astro-green/10 text-astro-green font-semibold text-xs px-4 py-2 rounded-full w-fit">
              <span className="w-2 h-2 bg-astro-green rounded-full animate-pulse" />
              SST — Saúde e Segurança do Trabalho
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-black leading-tight uppercase tracking-tight text-balance">
              TRANSFORMANDO{' '}
              <span className="text-astro-yellow drop-shadow-sm">
                NOSSOS CLIENTES E PARCEIROS
              </span>{' '}
              EM EMPRESAS{' '}
              <span className="text-astro-green-light">
                REGULAMENTADAS E SEGURAS
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-medium max-w-xl">
              Aprimoramos sua empresa de acordo com as normas regulamentadoras vigentes, promovendo a saúde, a segurança e o bem-estar de todos os colaboradores.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 py-2">
              {[
                { value: '+500', label: 'Empresas atendidas' },
                { value: '+30', label: 'Treinamentos NR' },
                { value: '100%', label: 'Conformidade legal' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-2xl font-black text-astro-green">{s.value}</span>
                  <span className="text-xs text-gray-500 font-medium">{s.label}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <a href="#servicos" className="btn-green text-sm sm:text-base">
                Conheça nossos serviços
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#treinamentos"
                className="inline-flex items-center gap-2 border-2 border-astro-green text-astro-green font-bold px-7 py-3.5 rounded-lg transition-all duration-300 hover:bg-astro-green hover:text-white hover:-translate-y-0.5 text-sm sm:text-base"
              >
                Ver Treinamentos
              </a>
            </div>
          </div>

          {/* Right — Photo */}
          <div className="relative flex items-center justify-center order-1 lg:order-2">
            {/* Green background shape */}
            <div className="absolute bottom-0 right-0 w-4/5 h-4/5 bg-astro-green rounded-tl-[80px] rounded-br-3xl -z-10" />

            {/* Main photo */}
            <div className="relative w-full max-w-sm mx-auto">
              <img
                src="/muie.png"
                alt="Profissional de Segurança do Trabalho com EPI"
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute top-4 right-0 bg-astro-yellow rounded-2xl p-4 shadow-lg text-center w-28">
              <span className="block text-3xl font-black text-astro-green">NR</span>
              <span className="text-xs font-bold text-astro-green uppercase">Certified</span>
            </div>

            {/* Bottom floating card */}
            <div className="absolute bottom-6 left-0 bg-white rounded-xl p-4 shadow-xl flex items-center gap-3 max-w-[200px]">
              <div className="w-10 h-10 bg-astro-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-astro-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-black text-astro-green">100% Seguro</p>
                <p className="text-xs text-gray-500">Em conformidade legal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
