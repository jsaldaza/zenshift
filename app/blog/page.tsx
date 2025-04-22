import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function BlogPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20">
      <h1 className="text-4xl font-bold mb-4">Blog técnico</h1>
      <p className="text-gray-600 dark:text-gray-300 max-w-xl">
        Aquí irán artículos sobre desarrollo, productividad, herramientas low-code y más.
      </p>
    </main>
  );
}
