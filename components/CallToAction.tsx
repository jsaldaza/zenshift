// app/components/CallToAction.tsx
export default function CallToAction() {
  return (
    <section className="py-20 bg-zinc-900 text-white text-center">
      <h2 className="text-3xl font-bold mb-4">¿Listo para construir con intención?</h2>
      <p className="mb-6 text-gray-300">
        Suscríbete para recibir ideas, herramientas y contenido de alto valor.
      </p>
      <button className="bg-white text-zinc-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
        Unirme al boletín
      </button>
    </section>
  );
}
