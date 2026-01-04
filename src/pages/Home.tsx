import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../utils/LanguageContext'

const Home: React.FC = () => {
  const { t } = useLanguage()

  const tools = [
    { name: 'Canva', icon: '🎨', color: 'from-blue-500 to-purple-500' },
    { name: 'Photoshop', icon: '🖼️', color: 'from-purple-500 to-pink-500' },
    { name: 'PowerPoint', icon: '📊', color: 'from-orange-500 to-red-500' }
  ]

  const services = [
    {
      title: t('home.services.social'),
      description: 'Posts Instagram, LinkedIn, stories et carrousels',
      icon: '📱',
      color: 'from-pink-500 to-rose-500'
    },
    {
      title: t('home.services.flyers'),
      description: 'Événements, anniversaires, mariages, fêtes',
      icon: '🎉',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: t('home.services.presentations'),
      description: 'Formations, conférences, éducation, IA, santé',
      icon: '📈',
      color: 'from-green-500 to-emerald-500'
    }
  ]

  const recentProjects = [
    {
      id: 'canva-social-media-campaign',
      title: 'Campagne Réseaux Sociaux',
      category: 'Canva',
      image: '/projects/canva-social-1.jpg'
    },
    {
      id: 'photoshop-brand-identity',
      title: 'Identité Visuelle Startup',
      category: 'Photoshop',
      image: '/projects/photoshop-brand-1.jpg'
    },
    {
      id: 'powerpoint-corporate-presentation',
      title: 'Présentation Corporate',
      category: 'PowerPoint',
      image: '/projects/powerpoint-corporate-1.jpg'
    },
    {
      id: 'canva-event-flyer',
      title: 'Flyer Festival Musique',
      category: 'Canva',
      image: '/projects/canva-flyer-1.jpg'
    },
    {
      id: 'photoshop-product-visuals',
      title: 'Visuels E-commerce',
      category: 'Photoshop',
      image: '/projects/photoshop-product-1.jpg'
    }
  ]

  return (
    <div className="container-sm mx-auto py-12 animate-fade-in">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <div className="mb-8">
          <p className="text-lg text-white/70 mb-4 animate-slide-in-left">
            {t('home.greeting')}
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-gradient mb-4 animate-slide-in-right">
            {t('home.name')}
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2 animate-fade-in">
            {t('home.title')}
          </h2>
          <p className="text-xl text-purple-300 mb-8 animate-fade-in">
            {t('home.subtitle')}
          </p>
        </div>

        <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in">
          {t('home.description')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in">
          <Link
            to="/about"
            className="btn-primary inline-flex items-center justify-center space-x-2"
          >
            <span>{t('home.cta.about')}</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            to="/projects"
            className="btn-secondary inline-flex items-center justify-center space-x-2"
          >
            <span>{t('home.cta.projects')}</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </Link>
          <Link
            to="/contact"
            className="btn-primary inline-flex items-center justify-center space-x-2"
          >
            <span>{t('home.cta.contact')}</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Tools Section */}
      <section className="mb-16">
        <h3 className="text-2xl font-semibold text-white text-center mb-8">
          {t('home.tools.title')}
        </h3>
        <div className="flex flex-wrap justify-center gap-6">
          {tools.map((tool, index) => (
            <div
              key={tool.name}
              className="card w-32 h-32 flex flex-col items-center justify-center animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${tool.color} rounded-lg flex items-center justify-center text-2xl mb-3`}>
                {tool.icon}
              </div>
              <span className="text-white font-medium">{tool.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="mb-16">
        <h3 className="text-2xl font-semibold text-white text-center mb-8">
          {t('home.services.title')}
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="card text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-full flex items-center justify-center text-3xl mx-auto mb-4`}>
                {service.icon}
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">{service.title}</h4>
              <p className="text-white/70 text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Projects Bento Grid */}
      <section>
        <h3 className="text-2xl font-semibold text-white text-center mb-8">
          Projets récents
        </h3>
        <div className="bento-grid">
          {recentProjects.map((project, index) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="bento-item card group cursor-pointer overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-300" />
                <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                  <span className="text-xs text-purple-300 mb-2">{project.category}</span>
                  <h4 className="text-white font-semibold text-lg">{project.title}</h4>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
