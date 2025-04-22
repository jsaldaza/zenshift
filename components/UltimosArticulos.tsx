// app/components/UltimosArticulos.tsx
export default function UltimosArticulos() {
  return (
    <section className="py-20 bg-gray-100 dark:bg-zinc-800">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Últimos artículos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-zinc-700 p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">🧠 Mejora tu flujo de desarrollo</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Tips para optimizar tu productividad como dev moderno.
            </p>
          </div>
          <div className="bg-white dark:bg-zinc-700 p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">🚀 Deploy gratis con Vercel</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Guía para subir tu web a producción sin pagar un peso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
