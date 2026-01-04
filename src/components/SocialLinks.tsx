import React from 'react'

const SocialLinks: React.FC = () => {
  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/kenmeugne-calixte',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    {
      name: 'Upwork',
      url: 'https://www.upwork.com/freelancers/~019c4407e45d874893?mp_source=share',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3.002-2.439-5.453-5.439-5.453z"/>
        </svg>
      )
    },
    {
      name: 'Behance',
      url: 'https://www.behance.net/franckkenmeugne',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M0 7.5v9c0 .825.675 1.5 1.5 1.5h21c.825 0 1.5-.675 1.5-1.5v-9c0-.825-.675-1.5-1.5-1.5h-21c-.825 0-1.5.675-1.5 1.5zm21.5-3h-6c-.275 0-.5.225-.5.5s.225.5.5.5h6c.275 0 .5-.225.5-.5s-.225-.5-.5-.5zm-18.5 3.5c0-.275.225-.5.5-.5h4c1.378 0 2.5 1.122 2.5 2.5s-1.122 2.5-2.5 2.5h-1.5v1.5c0 .275-.225.5-.5.5s-.5-.225-.5-.5v-5.5zm2 3.5h1.5c.827 0 1.5-.673 1.5-1.5s-.673-1.5-1.5-1.5h-1.5v3zm7.5-1.5c0-1.378 1.122-2.5 2.5-2.5h3c1.378 0 2.5 1.122 2.5 2.5v1c0 .275-.225.5-.5.5h-5v.5c0 .827.673 1.5 1.5 1.5h3c.275 0 .5.225.5.5s-.225.5-.5.5h-3c-1.378 0-2.5-1.122-2.5-2.5v-1.5zm1-1c0-.827.673-1.5 1.5-1.5h3c.827 0 1.5.673 1.5 1.5v.5h-6v-.5z"/>
        </svg>
      )
    }
  ]

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40">
      <div className="flex flex-col space-y-4">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-purple-500/20 hover:border-purple-500/30 transition-all duration-300 group"
            title={link.name}
          >
            {link.icon}
          </a>
        ))}
      </div>
    </div>
  )
}

export default SocialLinks
