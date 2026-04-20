import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ContactBanner from './components/ContactBanner'
import Trainings from './components/Trainings'
import Services from './components/Services'
import Laudos from './components/Laudos'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import WhatsAppIcon from './components/icons/WhatsAppIcon'
import { WA_NUMBER } from './data/contact'

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <ContactBanner />
<Trainings />
        <Services />
        <Laudos />
        <Testimonials />
      </main>
      <Footer />

      {/* Floating WhatsApp button */}
      <a
        href={`https://wa.me/${WA_NUMBER}?text=Olá! Vim pelo site e gostaria de solicitar um orçamento.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-green-500/40 group"
        aria-label="Fale pelo WhatsApp"
      >
        <WhatsAppIcon className="w-7 h-7" />
        <span className="absolute inset-0 rounded-full bg-green-400 opacity-30 animate-ping" />
      </a>
    </div>
  )
}
