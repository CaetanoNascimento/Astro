import React from 'react'
import Logo from './Logo'
import WhatsAppIcon from './icons/WhatsAppIcon'
import { PHONES, NAV_LINKS, WA_NUMBER } from '../data/contact'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-astro-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {/* Col 1 — Logo + Mission */}
          <div className="flex flex-col gap-5">
            <Logo className="h-14 w-auto" />
            <p className="text-astro-green/80 text-sm leading-relaxed font-medium max-w-xs">
              Nossa missão é transformar empresas em ambientes de trabalho regulamentados e seguros, promovendo saúde, bem-estar e conformidade legal por meio de soluções especializadas em SST.
            </p>
            <div className="flex gap-3">
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-astro-green rounded-lg flex items-center justify-center text-white hover:bg-astro-green-light transition-all hover:-translate-y-0.5 duration-200"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>


            </div>
          </div>

          {/* Col 2 — Links */}
          <div>
            <h4 className="text-astro-green font-black text-sm uppercase tracking-wider mb-5">Navegação</h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-astro-green/80 hover:text-astro-green text-sm font-medium transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-0 h-0.5 bg-astro-green group-hover:w-3 transition-all duration-300 rounded-full" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — CTA */}
          <div className="bg-astro-green rounded-2xl p-7">
            <p className="text-astro-yellow text-xs font-semibold uppercase tracking-wider mb-1">Entre em contato</p>
            <h4 className="text-white font-black text-xl uppercase mb-5 leading-tight">
              SOLICITE UM ORÇAMENTO
            </h4>
            <div className="flex flex-col gap-3">
              {PHONES.map((p) => (
                <a
                  key={p.number}
                  href={`https://wa.me/${p.wa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-3 rounded-xl transition-all duration-300 hover:-translate-y-0.5 text-sm"
                >
                  <WhatsAppIcon className="w-5 h-5 text-green-400 flex-shrink-0" />
                  {p.number}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-astro-green/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-astro-green/70 text-xs text-center sm:text-left">
            © {YEAR} Astro Segurança do Trabalho. Todos os direitos reservados.
          </p>
          <p className="text-astro-green/50 text-xs text-center">
            Desenvolvido com excelência · CNPJ: XX.XXX.XXX/0001-XX
          </p>
        </div>
      </div>
    </footer>
  )
}
