'use client';

import Image from "next/image";
import { useState, useEffect } from "react";
import style from './about.module.css';

export default function About() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch('/api/auth/login', { method: 'POST' })
      .then(authResponse => {
        if (!authResponse.ok) {
          throw new Error('Failed to authenticate');
        }
        return authResponse.json();
      })
      .then(authData =>
        fetch('/api/docs/1BuvT2QuPQ3mymgyHZdl6QjGnKOFrvCUad_yMOd2X3CU', {
          headers: { 'Authorization': `Bearer ${authData.access_token}` },
        })
      )
      .then(docResponse => {
        if (!docResponse.ok) {
          throw new Error('Failed to fetch document');
        }
        return docResponse.json();
      })
      .then(doc => setContent(doc))
      .catch(err => {
        setError(err.message);
        console.error('Error fetching about content:', err);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <>
        <main className="max-w-4xl mx-auto px-6 py-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <div className="flex justify-center items-center min-h-[400px]">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">Loading about content...</p>
              </div>
            </div>
          </div>
        </main>
      </>
    );
  }

  if (error) {
    return (
      <>
        <main className="max-w-4xl mx-auto px-6 py-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                About Me
              </h2>
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
                <p className="text-red-800 dark:text-red-200 mb-4">
                  Unable to load content
                </p>
                <p className="text-red-600 dark:text-red-400 text-sm">
                  Error: {error}
                </p>
              </div>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            {content.title}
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
            
            <div>
              {content && content.htmlContent ? (
                <div 
                  className={style.docContent}
                  dangerouslySetInnerHTML={{ __html: content.htmlContent }}
                />
              ) : (
                <div className="text-gray-600 dark:text-gray-400">
                  <p>Content not available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}