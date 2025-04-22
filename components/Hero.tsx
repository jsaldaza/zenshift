'use client'

export default function Hero() {
  return (
    <section className="w-full min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-5xl md:text-6xl font-bold text-zinc-900 dark:text-white mb-4">
        Bienvenido a Zenshift
      </h1>
      <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-300 max-w-xl mb-6">
        Un espacio para desarrolladores que buscan construir con claridad, intención y fluidez.
      </p>
      <button className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-6 py-3 rounded-full font-semibold hover:scale-105 transition-all duration-200">
        Explorar contenido
      </button>
    </section>
  )
}
