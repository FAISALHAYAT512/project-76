export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-center px-6">
        <h1 className="text-5xl font-bold">Hi, I'm Faisal Hayat 👋</h1>
        <p className="mt-4 text-xl">Web Developer | AI Enthusiast | IR Student</p>
        <a
          href="#about"
          className="mt-6 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-gray-200 transition"
        >
          Learn More
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white text-center">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-700">
          I am an International Relations student with a passion for technology, AI, 
          and web development. I want to blend tradition with modern innovations 
          and build impactful digital products for the future.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-12">My Projects</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-white shadow-lg rounded-xl p-6">
            <h3 className="text-xl font-semibold">🌍 Climate Change Awareness</h3>
            <p className="mt-2 text-gray-600">
              A Next.js website to raise awareness about global warming.
            </p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6">
            <h3 className="text-xl font-semibold">💼 Digital Business Card</h3>
            <p className="mt-2 text-gray-600">
              A professional online business card with social links.
            </p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6">
            <h3 className="text-xl font-semibold">📊 AI Portfolio</h3>
            <p className="mt-2 text-gray-600">
              A portfolio website showcasing AI and automation projects.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 bg-indigo-600 text-white text-center">
        <p>© {new Date().getFullYear()} Faisal Hayat. All rights reserved.</p>
      </footer>
    </main>
  );
}
