
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20">
      <h1 className="text-4xl font-bold mb-4">Sobre Zenshift</h1>
      <p className="text-gray-600 dark:text-gray-300 max-w-xl">
        Zenshift es un laboratorio digital para creadores técnicos que desean construir con claridad y propósito.
        Aquí encuentras contenido, herramientas y comunidad.
      </p>
    </main>
  );
}
