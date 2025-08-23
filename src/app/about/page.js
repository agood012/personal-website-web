import Image from "next/image";

export default function About() {
  return (
    <>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-64 h-64 mx-auto mb-6 relative">
                <Image
                  src="/me.jpeg"
                  alt="Profile photo"
                  fill
                  className="rounded-full object-cover"
                  sizes="256px"
                />
              </div>
            </div>
            
            <div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Welcome to my corner of the internet! I'm a passionate developer, designer, and creative thinker 
                who loves building things that make a difference.
              </p>
              
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                With a background in web development and a keen eye for user experience, I enjoy creating 
                digital solutions that are both functional and beautiful. When I'm not coding, you can find 
                me exploring new technologies, reading about design trends, or working on personal projects.
              </p>
              
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                I believe in continuous learning and am always excited to take on new challenges that push 
                me to grow both professionally and personally.
              </p>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
              Skills & Expertise
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Frontend Development</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  React, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS
                </p>
              </div>
              
              <div className="text-center">
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Backend Development</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Node.js, Python, APIs, Databases, Server Architecture
                </p>
              </div>
              
              <div className="text-center">
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Design & Tools</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  UI/UX Design, Figma, Git, Project Management, Problem Solving
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Let's Connect
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              I'm always interested in new opportunities and collaborations.
            </p>
            <a 
              href="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </main>
    </>
  );
}