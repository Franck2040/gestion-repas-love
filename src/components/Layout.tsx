import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import BackgroundGrid from './BackgroundGrid'
import SocialLinks from './SocialLinks'
import ThemeToggle from './ThemeToggle'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarExpanded, setSidebarExpanded] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Grid */}
      <BackgroundGrid />
      
      {/* Sidebar */}
      <Sidebar 
        expanded={sidebarExpanded}
        onToggle={() => setSidebarExpanded(!sidebarExpanded)}
      />
      
      {/* Social Links */}
      <SocialLinks />
      
      {/* Theme Toggle */}
      <ThemeToggle />
      
      {/* Main Content */}
      <main 
        className={`transition-all duration-300 ease-in-out ${
          sidebarExpanded ? 'ml-64' : 'ml-20'
        } min-h-screen`}
      >
        <div className="container mx-auto px-6 py-8">
          {children}
        </div>
      </main>
    </div>
  )
}

export default Layout
