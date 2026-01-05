export default function Home() {
  return (
    <>
      <main className="max-w-4xl mx-auto px-6 py-20">
        {/* Hero Section */}
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Hi, I&apos;m Andrew
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            I&apos;m passionate about creating meaningful digital experiences and sharing my journey through technology, design, and innovation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/about"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Learn More About Me
            </a>
            <a
              href="/contact"
              className="inline-block border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition-colors font-medium"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Projects Section */}
        <div className="mt-24">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-0">
              Featured Work
            </h3>
          </div>

          <a
            href="/projects"
            className="block bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] border border-blue-100 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                  View All Projects
                </h4>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
                  Discover my portfolio of work showcasing skills in development, design, and innovation. Each project represents a unique challenge and creative solution.
                </p>
              </div>
              <svg
                className="w-8 h-8 text-blue-600 dark:text-blue-400 flex-shrink-0 ml-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </a>
        </div>
      </main>
    </>
  );
}
