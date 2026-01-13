'use client'

import { useState } from 'react'

export default function Home() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center">
        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-light tracking-tight text-black mb-8">
          Sara Arsenio
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-600 font-light mb-12 leading-relaxed">
          Mechatronics Engineering & Mathematical AI at UQ.
          <br />
          Probably out building something & being delusionally optimistic.
        </p>

        {/* Links */}
        <div className="flex flex-wrap justify-center items-center gap-8 text-base md:text-lg">
          <a
            href="mailto:saraarsenio123@gmail.com"
            className={`text-black font-light transition-all duration-200 ease-in-out relative ${
              hoveredLink === 'email' ? 'opacity-50' : 'opacity-100'
            }`}
            onMouseEnter={() => setHoveredLink('email')}
            onMouseLeave={() => setHoveredLink(null)}
          >
            Email
          </a>
          
          <span className="text-gray-300">·</span>
          
          <a
            href="https://www.linkedin.com/in/sara-arsenio"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-black font-light transition-all duration-200 ease-in-out relative ${
              hoveredLink === 'linkedin' ? 'opacity-50' : 'opacity-100'
            }`}
            onMouseEnter={() => setHoveredLink('linkedin')}
            onMouseLeave={() => setHoveredLink(null)}
          >
            LinkedIn
          </a>
          
          <span className="text-gray-300">·</span>
          
          <a
            href="https://github.com/s4raaga"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-black font-light transition-all duration-200 ease-in-out relative ${
              hoveredLink === 'github' ? 'opacity-50' : 'opacity-100'
            }`}
            onMouseEnter={() => setHoveredLink('github')}
            onMouseLeave={() => setHoveredLink(null)}
          >
            GitHub
          </a>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-400 font-light">
            Brisbane, QLD
          </p>
        </div>
      </div>
    </main>
  )
}

