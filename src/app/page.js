export default function Home() {
  return (
    <>

      <main className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Welcome to My Website
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            I'm passionate about creating meaningful digital experiences and sharing my journey through technology, design, and innovation.
          </p>
          <div className="space-x-4">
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

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <a href="/projects" className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Projects</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Explore my latest work and creative projects that showcase my skills and passion.
            </p>
          </a>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Experience</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Discover my professional journey and the experiences that have shaped my career.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Insights</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Read my thoughts on industry trends, technology, and lessons learned along the way.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
