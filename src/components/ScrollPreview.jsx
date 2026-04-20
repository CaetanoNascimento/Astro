import React from 'react'
import { ContainerScroll } from './ui/container-scroll-animation'

export default function ScrollPreview() {
  return (
    <section className="bg-white overflow-hidden">
      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center gap-4 px-4">
            <span className="inline-flex items-center gap-2 bg-astro-green/10 text-astro-green font-semibold text-xs px-4 py-2 rounded-full">
              <span className="w-2 h-2 bg-astro-green rounded-full animate-pulse" />
              Sua empresa em conformidade total
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-astro-green uppercase leading-tight text-center">
              Tudo que você precisa<br />
              <span className="text-astro-yellow">em um só lugar</span>
            </h2>
            <p className="text-gray-500 text-base max-w-lg text-center leading-relaxed">
              Treinamentos, laudos, programas e documentação — a Astro cuida de toda a sua gestão de SST.
            </p>
          </div>
        }
      >
        <PreviewDashboard />
      </ContainerScroll>
    </section>
  )
}

function PreviewDashboard() {
  const services = [
    { label: 'PGR', nr: 'NR 1', status: 'Ativo', color: 'bg-astro-green' },
    { label: 'PCMSO', nr: 'NR 7', status: 'Ativo', color: 'bg-astro-green' },
    { label: 'AET', nr: 'Ergonomia', status: 'Em andamento', color: 'bg-astro-yellow' },
    { label: 'PPP', nr: 'Previdência', status: 'Ativo', color: 'bg-astro-green' },
    { label: 'LTCAT', nr: 'Prev. Social', status: 'Ativo', color: 'bg-astro-green' },
    { label: 'LTINS', nr: 'NR 15', status: 'Ativo', color: 'bg-astro-green' },
  ]

  const stats = [
    { value: '500+', label: 'Empresas', icon: '🏢' },
    { value: '100%', label: 'Conformidade', icon: '✅' },
    { value: '30+', label: 'NRs', icon: '📋' },
    { value: '15+', label: 'Anos', icon: '⭐' },
  ]

  return (
    <div className="h-full w-full bg-gradient-to-br from-gray-50 to-white p-4 overflow-auto font-sans">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-black text-astro-green">Astro SST Dashboard</h3>
          <p className="text-xs text-gray-400">Painel de Gestão de Segurança</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-xs text-gray-500 font-medium">Sistema ativo</span>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 text-center">
            <div className="text-xl mb-1">{s.icon}</div>
            <p className="text-lg font-black text-astro-green">{s.value}</p>
            <p className="text-[10px] text-gray-400 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Services grid */}
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Documentos & Programas</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
        {services.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center gap-3">
            <div className={`w-8 h-8 ${s.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
              <span className="text-[10px] font-black text-white">{s.label}</span>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-800">{s.label}</p>
              <p className="text-[10px] text-gray-400">{s.nr}</p>
            </div>
            <span className={`ml-auto text-[9px] font-bold px-2 py-0.5 rounded-full ${s.color === 'bg-astro-yellow' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
              {s.status}
            </span>
          </div>
        ))}
      </div>

      {/* NR trainings bar */}
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Treinamentos NR — Conformidade</p>
      <div className="space-y-2">
        {[
          { nr: 'NR 10 — Eletricidade', pct: 100 },
          { nr: 'NR 35 — Trabalho em Altura', pct: 100 },
          { nr: 'NR 33 — Espaço Confinado', pct: 85 },
          { nr: 'NR 12 — Máquinas', pct: 92 },
        ].map((item) => (
          <div key={item.nr} className="flex items-center gap-3">
            <span className="text-[10px] text-gray-600 font-medium w-44 flex-shrink-0">{item.nr}</span>
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-astro-green rounded-full"
                style={{ width: `${item.pct}%` }}
              />
            </div>
            <span className="text-[10px] font-bold text-astro-green w-8 text-right">{item.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
