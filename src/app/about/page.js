import Image from "next/image";

export default function About() {
  return (
    <>
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="w-64 h-64 mx-auto mb-6 relative">
                <Image
                  src="/me.jpeg"
                  alt="Profile photo"
                  fill
                  className="rounded-full object-cover"
                  sizes="256px"
                  priority
                />
              </div>
            </div>

            <div className="text-gray-700 dark:text-gray-300 space-y-4">
              <p>
                Welcome to my corner of the internet! I&apos;m a passionate developer, designer, and creative thinker who loves building things that make a difference.
              </p>
              <p>
                With a background in web development and a keen eye for user experience, I enjoy creating digital solutions that are both functional and beautiful. When I&apos;m not coding, you can find me exploring new technologies, reading about design trends, or working on personal projects.
              </p>
              <p>
                I believe in continuous learning and am always excited to take on new challenges that push me to grow both professionally and personally.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}