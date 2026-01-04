import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLanguage } from '../utils/LanguageContext'
import { getProjectById, getRelatedProjects } from '../data/projects'
import MindMap from '../components/MindMap'

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { t } = useLanguage()
  
  const project = id ? getProjectById(id) : null
  const relatedProjects = id ? getRelatedProjects(id) : []

  if (!project) {
    return (
      <div className="container-sm mx-auto py-12 text-center">
        <div className="text-6xl mb-4">😕</div>
        <h1 className="text-2xl font-bold text-white mb-4">Projet non trouvé</h1>
        <p className="text-white/70 mb-8">Le projet que vous recherchez n'existe pas.</p>
        <Link to="/projects" className="btn-primary">
          Retour aux projets
        </Link>
      </div>
    )
  }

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
    <div className="container-sm mx-auto py-12 animate-fade-in">
      {/* Back Button */}
      <div className="mb-8">
        <Link
          to="/projects"
          className="inline-flex items-center space-x-2 text-purple-300 hover:text-white transition-colors duration-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>{t('projects.back')}</span>
        </Link>
      </div>

      {/* Project Header */}
      <section className="mb-12">
        <div className="flex items-center space-x-4 mb-6">
          <div className={`w-16 h-16 bg-gradient-to-br ${getCategoryColor(project.category)} rounded-xl flex items-center justify-center text-3xl`}>
            {getCategoryIcon(project.category)}
          </div>
          <div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${getCategoryColor(project.category)} text-white`}>
              {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mt-2">
              {project.title}
            </h1>
          </div>
        </div>
        
        <p className="text-xl text-white/80 leading-relaxed">
          {project.description}
        </p>
      </section>

      {/* Project Info Grid */}
      <section className="mb-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <span>👤</span>
              <span>{t('projects.client')}</span>
            </h3>
            <p className="text-white/80">{project.client}</p>
          </div>
          
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <span>🎯</span>
              <span>{t('projects.objective')}</span>
            </h3>
            <p className="text-white/80">{project.objective}</p>
          </div>
          
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <span>🛠️</span>
              <span>{t('projects.tools')}</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
          
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <span>📈</span>
              <span>{t('projects.result')}</span>
            </h3>
            <p className="text-white/80">{project.result}</p>
          </div>
        </div>
      </section>

      {/* Mind Map Section */}
      <section className="mb-12">
        <div className="card">
          <h3 className="text-2xl font-semibold text-white text-center mb-8">
            Processus de création
          </h3>
          <MindMap center={project.mindMap.center} nodes={project.mindMap.nodes} />
        </div>
      </section>

      {/* Project Images */}
      <section className="mb-12">
        <h3 className="text-2xl font-semibold text-white text-center mb-8">
          Aperçu du projet
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {project.images.map((image, index) => (
            <div
              key={index}
              className="relative h-64 rounded-lg overflow-hidden bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-6xl opacity-50">
                {getCategoryIcon(project.category)}
              </div>
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white text-sm">Image {index + 1}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Client Feedback */}
      <section className="mb-12">
        <div className="card text-center">
          <h3 className="text-2xl font-semibold text-white mb-6">
            {t('projects.feedback')}
          </h3>
          
          <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-6 h-6 ${i < project.feedback.rating ? 'text-yellow-400' : 'text-gray-600'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          
          <blockquote className="text-lg text-white/80 italic mb-4 max-w-2xl mx-auto">
            "{project.feedback.text}"
          </blockquote>
          
          <cite className="text-purple-300 font-medium">
            — {project.feedback.author}
          </cite>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section>
          <div className="border-t border-white/10 pt-12">
            <h3 className="text-2xl font-semibold text-white text-center mb-8">
              {t('projects.other')}
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {relatedProjects.map((relatedProject, index) => (
                <Link
                  key={relatedProject.id}
                  to={`/projects/${relatedProject.id}`}
                  className="card group cursor-pointer animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-32 mb-4 rounded-lg overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(relatedProject.category)} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-4xl opacity-50 group-hover:opacity-70 transition-opacity duration-300">
                        {getCategoryIcon(relatedProject.category)}
                      </div>
                    </div>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">
                    {relatedProject.title}
                  </h4>
                  <p className="text-white/70 text-sm">
                    {relatedProject.client}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default ProjectDetail
