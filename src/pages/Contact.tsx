import React, { useState } from 'react'
import { useLanguage } from '../utils/LanguageContext'

const Contact: React.FC = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }
  }

  const services = [
    {
      title: t('contact.services.social'),
      description: 'Posts Instagram, LinkedIn, stories, carrousels',
      icon: '📱',
      color: 'from-pink-500 to-rose-500'
    },
    {
      title: t('contact.services.events'),
      description: 'Anniversaires, mariages, fêtes, événements corporate',
      icon: '🎉',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: t('contact.services.presentations'),
      description: 'Formations, conférences, pitchs, rapports',
      icon: '📈',
      color: 'from-green-500 to-emerald-500'
    }
  ]

  return (
    <div className="container-sm mx-auto py-12 animate-fade-in">
      {/* Header */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-gradient mb-6 animate-slide-in-left">
          {t('contact.title')}
        </h1>
        <p className="text-xl text-purple-300 mb-8 animate-slide-in-right">
          {t('contact.subtitle')}
        </p>
      </section>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <section className="animate-slide-in-left">
          <div className="card">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-medium mb-2">
                  {t('contact.form.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                  placeholder="Votre nom complet"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  {t('contact.form.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-white font-medium mb-2">
                  {t('contact.form.subject')}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                  placeholder="Sujet de votre message"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  {t('contact.form.message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 resize-none"
                  placeholder="Décrivez votre projet en détail..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="spinner w-5 h-5" />
                    <span>Envoi en cours...</span>
                  </>
                ) : (
                  <>
                    <span>{t('contact.form.send')}</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </>
                )}
              </button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg text-green-300 text-center">
                  ✅ Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-center">
                  ❌ Erreur lors de l'envoi. Veuillez réessayer ou me contacter directement.
                </div>
              )}
            </form>
          </div>
        </section>

        {/* Contact Info & Services */}
        <section className="animate-slide-in-right">
          {/* Contact Information */}
          <div className="card mb-8">
            <h3 className="text-xl font-semibold text-white mb-6">
              {t('contact.info.title')}
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  📍
                </div>
                <div>
                  <p className="text-white font-medium">{t('contact.info.location')}</p>
                  <p className="text-white/70">Nemours, 77140, France</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  📞
                </div>
                <div>
                  <p className="text-white font-medium">{t('contact.info.phone')}</p>
                  <a href="tel:+33603281406" className="text-purple-300 hover:text-white transition-colors duration-300">
                    +33 6 03 28 14 06
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  📧
                </div>
                <div>
                  <p className="text-white font-medium">{t('contact.info.email')}</p>
                  <a href="mailto:kenmeugnetchoupo@gmail.com" className="text-purple-300 hover:text-white transition-colors duration-300">
                    kenmeugnetchoupo@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="card">
            <h3 className="text-xl font-semibold text-white mb-6">
              {t('contact.services.title')}
            </h3>
            
            <div className="space-y-4">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className="flex items-start space-x-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center text-2xl flex-shrink-0`}>
                    {service.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">{service.title}</h4>
                    <p className="text-white/70 text-sm">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Call to Action */}
      <section className="text-center mt-16">
        <div className="card">
          <h3 className="text-2xl font-semibold text-white mb-4">
            Prêt à démarrer votre projet ?
          </h3>
          <p className="text-white/80 mb-6 max-w-2xl mx-auto">
            Que ce soit pour des visuels percutants, des présentations professionnelles ou une identité visuelle complète, 
            je suis là pour donner vie à vos idées créatives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+33603281406"
              className="btn-primary inline-flex items-center justify-center space-x-2"
            >
              <span>📞</span>
              <span>Appelez-moi</span>
            </a>
            <a
              href="mailto:kenmeugnetchoupo@gmail.com"
              className="btn-secondary inline-flex items-center justify-center space-x-2"
            >
              <span>📧</span>
              <span>Envoyez un email</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
