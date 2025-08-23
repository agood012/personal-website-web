export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto py-8 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            © {currentYear} Andrew Good. All rights reserved.
          </p>
          <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-500">
            <span>Built with</span>
            <a 
              href="https://nextjs.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Next.js
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}