import Image from 'next/image';

export default function Projects() {
  const projects = [
    {
      title: "Productive Penny",
      company: "Personal Project",
      year: "2020 - 2026",
      description: "Personal finance and productivity tracking application.",
      impact: [
        "A useful guide for personal finance tips and information",
        "Full-stack application demonstrating modern web development practices"
      ],
      tags: ["React", "Node.js", "Full-stack", "Nest.js"],
      link: "https://www.productivepenny.com/",
      github: {
        frontend: "https://github.com/agood012/productive-penny-web",
        backend: "https://github.com/agood012/blog-api-hub"
      },
      image: "/productive-penny-logo.png",
      imageAlt: "Productive Penny Logo"
    },
    {
      title: "Personal Website",
      company: "Personal Project",
      year: "2026",
      description: "This portfolio site showcasing my work and experience.",
      impact: [
        "Built with Next.js for optimal performance and SEO",
        "Clean, responsive design focused on user experience"
      ],
      tags: ["Next.js", "React", "Tailwind CSS"],
      link: "https://andrewgood.dev",
      github: "https://github.com/agood012/personal-website-web",
      image: "/icon.svg",
      imageAlt: "Personal Logo"
    },
    {
      title: "Real-Time Shot Metrics Dashboard",
      company: "Professional Sports League",
      year: "2025",
      description: "Built a dashboard providing real-time shot metrics for quick analysis during games and post-game review.",
      impact: [
        "Enabled data-driven decision making with live performance analytics",
        "Streamlined coaching workflows with instant metric visualization"
      ],
      tags: ["React", "Node.js", "Express", "Real-time Analytics",],
      icon: "📊",
      iconBg: "bg-gray-100 dark:bg-gray-700"
    },
    {
      title: "Environmental Markets Platform",
      company: "Environmental Restoration Company",
      year: "2025",
      description: "React application for visualizing complex environmental markets and facilitating conservation actions.",
      impact: [
        "Simplified market analysis through intuitive data visualization",
        "Empowered users to take informed environmental action"
      ],
      tags: ["React", "Vite", "Python", "Django", "Data Visualization"],
      icon: "🌍",
      iconBg: "bg-gray-100 dark:bg-gray-700"
    },
    {
      title: "Cloud Modernization Initiative",
      company: "Financial Services Company",
      year: "2023 - 2025",
      description: "Architected key components of a complex modernization effort to reduce dependencies and migrate to AWS.",
      impact: [
        "Reduced third-party dependencies and operational costs",
        "Implemented critical sync process for seamless data transition between legacy and modern systems",
        "Enabled cloud-native infrastructure for improved scalability"
      ],
      tags: ["AWS", "Cloud Architecture", "System Migration", "Java", "Go"],
      icon: "☁️",
      iconBg: "bg-gray-100 dark:bg-gray-700"
    },
    {
      title: "Player & Agent Portal",
      company: "Professional Sports Organization",
      year: "2019 - 2021",
      description: "Led front-end development of customer-facing platform for event management and data interaction.",
      impact: [
        "Built comprehensive React portal for event registration and partner selection",
        "Developed internal approval workflow application",
        "Led database migration from DB2 to SQL Server with zero downtime"
      ],
      tags: ["React", "Redux", "Java", "SQL Server", "Grails"],
      icon: "⚽",
      iconBg: "bg-gray-100 dark:bg-gray-700"
    },
    {
      title: "Math Education Platform",
      company: "EdTech Company",
      year: "2020 - 2025",
      description: "Developed interactive curriculum content and enhanced student/teacher experience.",
      impact: [
        "Created dynamic math problems using JavaScript generators for worksheets and assessments",
        "Improved React front-end for better learning outcomes"
      ],
      tags: ["React", "JavaScript", "Education Tech"],
      icon: "📐",
      iconBg: "bg-gray-100 dark:bg-gray-700"
    }
  ];

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Featured Projects
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          A selection of recent work spanning financial services, sports technology, environmental tech, and personal projects.
        </p>
      </div>

      <div className="grid gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow"
          >
            <div className="mb-4">
              {/* Mobile: Icon and Title together, Links below */}
              {/* Desktop: Icon and Title on left, Links on right */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                {/* Icon and Title Section */}
                <div className="flex items-start gap-3 md:gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    {project.image ? (
                      <div className="relative w-16 h-16 md:w-18 md:h-18">
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          className="object-cover rounded-lg"
                        />
                      </div>
                    ) : (
                      <div className="text-5xl md:text-6xl opacity-75">
                        {project.icon}
                      </div>
                    )}
                  </div>

                  {/* Title and Company */}
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {project.title}
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 dark:text-gray-400">
                      {project.company} • {project.year}
                    </p>
                  </div>
                </div>

                {/* Links Section */}
                <div className="flex flex-col gap-2 items-start md:ml-4 md:flex-shrink-0">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                    >
                      View Project →
                    </a>
                  )}
                  {project.github && (
                    <div className="flex flex-wrap gap-3 text-sm">
                      {typeof project.github === 'string' ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                        >
                          GitHub →
                        </a>
                      ) : (
                        <>
                          {project.github.frontend && (
                            <a
                              href={project.github.frontend}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                            >
                              Frontend →
                            </a>
                          )}
                          {project.github.backend && (
                            <a
                              href={project.github.backend}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                            >
                              Backend →
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {project.description}
            </p>

            <div className="mb-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Key Achievements:
              </h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                {project.impact.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
