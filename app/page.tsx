'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    // Toyota's official logo URL
    const toyotaLogoUrl = 'https://www.toyota.com/content/dam/toyota/brand/global/logos/toyota-logo-desktop.svg';
    setLogoUrl(toyotaLogoUrl);
    setLoading(false);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-red-50 to-gray-100">
      <main className="flex flex-col items-center justify-center gap-8 p-8">
        <h1 className="text-4xl font-bold text-gray-800">Toyota Logo</h1>

        {loading && (
          <div className="text-lg text-gray-600">Loading Toyota logo...</div>
        )}

        {error && (
          <div className="text-lg text-red-600">{error}</div>
        )}

        {logoUrl && !loading && (
          <div className="flex flex-col items-center gap-6">
            <div className="bg-white p-8 rounded-2xl shadow-2xl">
              <img
                src={logoUrl}
                alt="Toyota Logo"
                className="w-64 h-auto"
              />
            </div>

            <div className="flex gap-4">
              <a
                href={logoUrl}
                download="toyota-logo.svg"
                className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
              >
                Download Logo
              </a>

              <a
                href={logoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors"
              >
                View Full Size
              </a>
            </div>

            <div className="text-center text-gray-600 mt-4">
              <p className="text-sm">Official Toyota Logo</p>
              <p className="text-xs mt-1">Source: toyota.com</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
