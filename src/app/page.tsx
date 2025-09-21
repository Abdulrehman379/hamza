"use client"
import React from "react"

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-blue-600 shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-between items-center max-w-6xl mx-auto p-4 text-white">
          <h1 className="text-2xl font-bold">Next.js Guide</h1>
          <a href="#features" className="hover:text-yellow-300 font-medium">Features</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 text-center px-6">
        <h2 className="text-5xl font-extrabold mb-6 text-indigo-700">
          Learn Next.js Easily
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Next.js ek React framework hai jo fast, scalable aur SEO-friendly web
          applications banane ke liye use hota hai.
        </p>
        <img
          src="/nextjs2.jpg"
          alt="Next.js Hero"
          className="mx-auto rounded-2xl shadow-lg w-full h-72 max-w-3xl border border-indigo-200"
        />
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12 text-indigo-700">
          Next.js Features
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-white rounded-xl shadow-md border hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3">⚡ Performance</h4>
            <p className="text-gray-600">
              Server-side rendering aur static site generation se blazing fast speed milti hai.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md border hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3">📱 Responsive</h4>
            <p className="text-gray-600">
              Har device par responsive aur user-friendly layouts banane mein easy hai.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md border hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3">🖼️ Image Optimization</h4>
            <p className="text-gray-600">
              Automatic image optimization jo website ko aur fast aur smooth banati hai.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md border hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3">🔗 API Routes</h4>
            <p className="text-gray-600">
              Same project ke andar backend APIs create karne ki facility milti hai.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-center text-sm py-6">
        © {new Date().getFullYear()} Next.js Guide. Built with ❤️ using Next.js + Tailwind.
      </footer>
    </div>
  )
}

export default HomePage
