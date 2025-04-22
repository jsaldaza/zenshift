// app/page.tsx

import Hero from '@/components/Hero'
import UltimosArticulos from '@/components/UltimosArticulos'
import CallToAction from '@/components/CallToAction'
import Footer from '@/components/Footer'


export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero principal */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6 bg-zinc-900 text-white">
        <h1 className="text-5xl font-bold mb-4">
          Bienvenido a <span className="text-indigo-400">Zenshift</span>
        </h1>
        <p className="text-lg text-gray-300 max-w-xl">
          Un espacio para desarrolladores que buscan construir con claridad, intención y fluidez.
        </p>
        <button className="mt-6 px-6 py-3 rounded-full bg-white text-zinc-900 font-semibold hover:bg-gray-200 transition">
          Explorar contenido
        </button>
      </section>

      {/* Bloques extra */}
      <UltimosArticulos />
      <CallToAction />
      <Footer />
    </main>
  )
}
