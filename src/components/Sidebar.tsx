import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../utils/LanguageContext'
import { useTheme } from '../utils/ThemeContext'

interface SidebarProps {
  expanded: boolean
  onToggle: () => void
}

const Sidebar: React.FC<SidebarProps> = ({ expanded, onToggle }) => {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const location = useLocation()

  const navItems = [
    { path: '/', label: t('nav.home'), icon: '🏠' },
    { path: '/about', label: t('nav.about'), icon: '👨‍💼' },
    { path: '/projects', label: t('nav.projects'), icon: '💼' },
    { path: '/contact', label: t('nav.contact'), icon: '📧' }
  ]

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <>
      {/* Sidebar */}
      <aside 
        className={`fixed left-0 top-0 h-full bg-white/10 backdrop-blur-lg border-r border-white/20 transition-all duration-300 ease-in-out z-50 ${
          expanded ? 'w-64' : 'w-20'
        } ${theme === 'dark' ? 'bg-black/20' : 'bg-white/20'}`}
        onMouseEnter={() => !expanded && onToggle()}
        onMouseLeave={() => expanded && onToggle()}
      >
        <div className="flex flex-col h-full">
          {/* Profile Section */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center space-x-4">
              {/* Profile Image */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg overflow-hidden">
                <img 
                  src="/profile-photo.jpg" 
                  alt="Kenmeugne Calixte"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    target.nextElementSibling!.style.display = 'flex'
                  }}
                />
                <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg" style={{display: 'none'}}>
                  KC
                </div>
              </div>
              
              {/* Profile Info */}
              <div className={`transition-all duration-300 ${expanded ? 'opacity-100 w-auto' : 'opacity-0 w-0'} overflow-hidden`}>
                <h3 className="text-white font-semibold text-sm">Kenmeugne Calixte</h3>
                <p className="text-white/70 text-xs">{t('home.title')}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 group ${
                      isActive(item.path)
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className={`transition-all duration-300 ${expanded ? 'opacity-100 w-auto' : 'opacity-0 w-0'} overflow-hidden whitespace-nowrap`}>
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-white/10">
            <div className={`transition-all duration-300 ${expanded ? 'opacity-100' : 'opacity-0'}`}>
              <p className="text-white/50 text-xs text-center">
                {t('footer.design')}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {expanded && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
    </>
  )
}

export default Sidebar
