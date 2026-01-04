import React from 'react'
import { useLanguage } from '../utils/LanguageContext'

const About: React.FC = () => {
  const { t } = useLanguage()

  const stats = [
    { number: '50+', label: t('about.stats.clients') },
    { number: '100+', label: t('about.stats.projects') },
    { number: '3+', label: t('about.stats.experience') }
  ]

  const processSteps = [
    {
      step: '01',
      title: t('about.process.step1'),
      description: 'Comprendre vos besoins, votre marque et vos objectifs pour créer une stratégie visuelle adaptée.',
      icon: '🔍'
    },
    {
      step: '02',
      title: t('about.process.step2'),
      description: 'Développement des concepts créatifs en accord avec votre identité et vos attentes.',
      icon: '🎨'
    },
    {
      step: '03',
      title: t('about.process.step3'),
      description: 'Collaboration étroite pour affiner et perfectionner chaque détail du design.',
      icon: '🔄'
    },
    {
      step: '04',
      title: t('about.process.step4'),
      description: 'Livraison des fichiers finaux dans tous les formats nécessaires pour vos besoins.',
      icon: '✅'
    }
  ]

  const skills = [
    { name: 'Design Graphique', level: 95 },
    { name: 'Canva', level: 90 },
    { name: 'Adobe Photoshop', level: 85 },
    { name: 'PowerPoint', level: 92 },
    { name: 'Créativité', level: 98 },
    { name: 'Communication', level: 88 }
  ]

  return (
    <div className="container-sm mx-auto py-12 animate-fade-in">
      {/* Header */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-gradient mb-6 animate-slide-in-left">
          {t('about.title')}
        </h1>
        <p className="text-xl text-purple-300 mb-8 animate-slide-in-right">
          {t('about.intro')}
        </p>
      </section>

      {/* Profile Section */}
      <section className="mb-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <div className="relative">
              <div className="w-80 h-80 mx-auto rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center overflow-hidden">
                <img 
                  src="/profile-photo-large.jpg" 
                  alt="Kenmeugne Calixte"
                  className="w-full h-full object-cover rounded-2xl"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    target.nextElementSibling!.style.display = 'flex'
                  }}
                />
                <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-6xl rounded-2xl" style={{display: 'none'}}>
                  KC
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-3xl animate-float">
                🎨
              </div>
            </div>
          </div>
          
          <div className="animate-slide-in-right">
            <h2 className="text-3xl font-bold text-white mb-6">Kenmeugne Calixte</h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              {t('about.description')}
            </p>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  📍
                </div>
                <span className="text-white/70">Nemours, 77140, France</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  📞
                </div>
                <span className="text-white/70">+33 6 03 28 14 06</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  📧
                </div>
                <span className="text-white/70">kenmeugnetchoupo@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="mb-16">
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="card text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-4xl font-bold text-gradient mb-2">{stat.number}</div>
              <div className="text-white/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="mb-16">
        <h3 className="text-2xl font-semibold text-white text-center mb-8">
          Compétences
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-medium">{skill.name}</span>
                <span className="text-purple-300">{skill.level}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section>
        <h3 className="text-2xl font-semibold text-white text-center mb-12">
          {t('about.process.title')}
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          {processSteps.map((step, index) => (
            <div
              key={step.step}
              className="card animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold">
                    {step.step}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-2xl">{step.icon}</span>
                    <h4 className="text-lg font-semibold text-white">{step.title}</h4>
                  </div>
                  <p className="text-white/70 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
