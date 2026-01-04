import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../utils/LanguageContext'
import { projects, getProjectsByCategory } from '../data/projects'

const Projects: React.FC = () => {
  const { t } = useLanguage()
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { key: 'all', label: t('projects.filter.all'), icon: '🎨' },
    { key: 'canva', label: t('projects.filter.canva'), icon: '🎨' },
    { key: 'photoshop', label: t('projects.filter.photoshop'), icon: '🖼️' },
    { key: 'powerpoint', label: t('projects.filter.powerpoint'), icon: '📊' }
  ]

  const filteredProjects = getProjectsByCategory(activeFilter === 'all' ? undefined : activeFilter)

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'canva':
        return 'from-blue-500 to-purple-500'
      case 'photoshop':
        return 'from-purple-500 to-pink-500'
      case 'powerpoint':
        return 'from-orange-500 to-red-500'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'canva':
        return '🎨'
      case 'photoshop':
        return '🖼️'
      case 'powerpoint':
        return '📊'
      default:
        return '🎯'
    }
  }

  return (
    <div className="container mx-auto py-12 animate-fade-in">
      {/* Header */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-gradient mb-6 animate-slide-in-left">
          {t('projects.title')}
        </h1>
        <p className="text-xl text-purple-300 mb-8 animate-slide-in-right">
          {t('projects.subtitle')}
        </p>
      </section>

      {/* Tools Section */}
      <section className="mb-12">
        <h3 className="text-2xl font-semibold text-white text-center mb-8">
          Mes outils de création
        </h3>
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="card w-32 h-32 flex flex-col items-center justify-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-2xl mb-3">
              🎨
            </div>
            <span className="text-white font-medium">Canva</span>
          </div>
          <div className="card w-32 h-32 flex flex-col items-center justify-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-2xl mb-3">
              🖼️
            </div>
            <span className="text-white font-medium">Photoshop</span>
          </div>
          <div className="card w-32 h-32 flex flex-col items-center justify-center">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-2xl mb-3">
              📊
            </div>
            <span className="text-white font-medium">PowerPoint</span>
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="mb-12">
        <div className="flex flex-wrap justify-center gap-4">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
                activeFilter === filter.key
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
              }`}
            >
              <span>{filter.icon}</span>
              <span>{filter.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section>
        <div className="project-grid">
          {filteredProjects.map((project, index) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="card group cursor-pointer overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(project.category)} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl opacity-50 group-hover:opacity-70 transition-opacity duration-300">
                    {getCategoryIcon(project.category)}
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getCategoryColor(project.category)} text-white`}>
                    {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                  </span>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-white/70 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-purple-300 text-sm font-medium">
                    {project.client}
                  </span>
                  <div className="flex items-center space-x-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${i < project.feedback.rating ? 'fill-current' : 'fill-gray-600'}`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-white mb-2">Aucun projet trouvé</h3>
            <p className="text-white/70">Essayez un autre filtre pour voir plus de projets.</p>
          </div>
        )}
      </section>

      {/* Categories Description */}
      <section className="mt-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              🎨
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">Projets Canva</h4>
            <p className="text-white/70 text-sm">
              Visuels pour réseaux sociaux, flyers d'événements et designs créatifs avec Canva Pro.
            </p>
          </div>
          
          <div className="card text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              🖼️
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">Projets Photoshop</h4>
            <p className="text-white/70 text-sm">
              Retouches photo professionnelles, identités visuelles et créations graphiques avancées.
            </p>
          </div>
          
          <div className="card text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              📊
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">Projets PowerPoint</h4>
            <p className="text-white/70 text-sm">
              Présentations animées, formations interactives et supports de communication corporate.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Projects
