import Link from 'next/link'
import Navbar from '@/components/mosala/Navbar'
import Footer from '@/components/mosala/Footer'
import { ArrowLeft, Home, Wrench } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-3xl border border-gray-100 shadow-sm p-8 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-[#f97316]/10 text-[#f97316] text-xs font-bold mb-4">
            Erreur 404
          </span>
          <h1
            className="text-3xl font-black text-[#0f1f4a] mb-3"
            style={{ fontFamily: 'Barlow, Inter, sans-serif' }}
          >
            Page introuvable
          </h1>
          <p className="text-gray-600 text-sm leading-relaxed mb-7">
            La page que vous recherchez n&apos;existe pas ou a été déplacée. Retrouvez nos services et artisans sur Kinshasa.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1f3d87] text-white text-sm font-semibold rounded-full hover:bg-[#152c63] transition-colors"
            >
              <Home size={15} />
              Accueil
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-gray-200 text-gray-700 text-sm font-semibold rounded-full hover:bg-gray-50 transition-colors"
            >
              <Wrench size={15} />
              Nos services
            </Link>
          </div>
          <div className="mt-6">
            <Link href="/contact" className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-[#1f3d87]">
              <ArrowLeft size={12} /> Besoin d&apos;aide ? Contactez-nous
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
