import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'fr' | 'en' | 'es' | 'de' | 'it'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

// Translations object
const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.projects': 'Projets',
    'nav.contact': 'Contact',
    
    // Home page
    'home.greeting': 'Bonjour, je suis',
    'home.name': 'Kenmeugne Calixte',
    'home.title': 'Designer Graphique',
    'home.subtitle': 'Visuels & Présentations',
    'home.description': 'Je crée des visuels percutants pour les réseaux sociaux, des flyers d\'événements mémorables et des présentations PowerPoint captivantes.',
    'home.cta.about': 'En savoir plus',
    'home.cta.projects': 'Voir mes projets',
    'home.cta.contact': 'Me contacter',
    'home.tools.title': 'Mes outils de création',
    'home.services.title': 'Mes services',
    'home.services.social': 'Visuels réseaux sociaux',
    'home.services.flyers': 'Flyers & affiches',
    'home.services.presentations': 'Présentations PowerPoint',
    
    // About page
    'about.title': 'À propos de moi',
    'about.intro': 'Designer graphique passionné avec une expertise en création de visuels impactants',
    'about.description': 'Avec plusieurs années d\'expérience dans le design graphique, je me spécialise dans la création de visuels pour les réseaux sociaux, de flyers d\'événements et de présentations PowerPoint animées. Mon approche combine créativité et stratégie pour livrer des designs qui captivent et convertissent.',
    'about.stats.clients': '+ de 50 clients satisfaits',
    'about.stats.projects': 'Projets réalisés',
    'about.stats.experience': 'Années d\'expérience',
    'about.process.title': 'Mon processus de travail',
    'about.process.step1': 'Analyse des besoins',
    'about.process.step2': 'Conception créative',
    'about.process.step3': 'Révisions & ajustements',
    'about.process.step4': 'Livraison finale',
    
    // Projects page
    'projects.title': 'Mes projets',
    'projects.subtitle': 'Découvrez mes créations organisées par catégorie',
    'projects.filter.all': 'Tous',
    'projects.filter.canva': 'Canva',
    'projects.filter.photoshop': 'Photoshop',
    'projects.filter.powerpoint': 'PowerPoint',
    'projects.back': 'Retour aux projets',
    'projects.client': 'Client',
    'projects.objective': 'Objectif',
    'projects.result': 'Résultat',
    'projects.tools': 'Outils utilisés',
    'projects.feedback': 'Retour client',
    'projects.other': 'Autres projets',
    
    // Contact page
    'contact.title': 'Contactez-moi',
    'contact.subtitle': 'Prêt à donner vie à vos idées ? Parlons de votre projet !',
    'contact.form.name': 'Nom complet',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Sujet',
    'contact.form.message': 'Message',
    'contact.form.send': 'Envoyer le message',
    'contact.info.title': 'Informations de contact',
    'contact.info.location': 'Localisation',
    'contact.info.phone': 'Téléphone',
    'contact.info.email': 'Email',
    'contact.services.title': 'Services disponibles',
    'contact.services.social': 'Création de visuels pour réseaux sociaux',
    'contact.services.events': 'Design de flyers et affiches d\'événements',
    'contact.services.presentations': 'Présentations PowerPoint professionnelles',
    
    // Footer
    'footer.design': 'Design par Kenmeugne Calixte',
    
    // Common
    'common.loading': 'Chargement...',
    'common.error': 'Une erreur est survenue',
    'common.success': 'Succès !',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    
    // Home page
    'home.greeting': 'Hello, I am',
    'home.name': 'Kenmeugne Calixte',
    'home.title': 'Graphic Designer',
    'home.subtitle': 'Visuals & Presentations',
    'home.description': 'I create impactful visuals for social media, memorable event flyers, and captivating PowerPoint presentations.',
    'home.cta.about': 'Learn more',
    'home.cta.projects': 'View my projects',
    'home.cta.contact': 'Contact me',
    'home.tools.title': 'My creative tools',
    'home.services.title': 'My services',
    'home.services.social': 'Social media visuals',
    'home.services.flyers': 'Flyers & posters',
    'home.services.presentations': 'PowerPoint presentations',
    
    // About page
    'about.title': 'About me',
    'about.intro': 'Passionate graphic designer with expertise in creating impactful visuals',
    'about.description': 'With several years of experience in graphic design, I specialize in creating visuals for social media, event flyers, and animated PowerPoint presentations. My approach combines creativity and strategy to deliver designs that captivate and convert.',
    'about.stats.clients': '50+ satisfied clients',
    'about.stats.projects': 'Completed projects',
    'about.stats.experience': 'Years of experience',
    'about.process.title': 'My work process',
    'about.process.step1': 'Needs analysis',
    'about.process.step2': 'Creative design',
    'about.process.step3': 'Revisions & adjustments',
    'about.process.step4': 'Final delivery',
    
    // Projects page
    'projects.title': 'My projects',
    'projects.subtitle': 'Discover my creations organized by category',
    'projects.filter.all': 'All',
    'projects.filter.canva': 'Canva',
    'projects.filter.photoshop': 'Photoshop',
    'projects.filter.powerpoint': 'PowerPoint',
    'projects.back': 'Back to projects',
    'projects.client': 'Client',
    'projects.objective': 'Objective',
    'projects.result': 'Result',
    'projects.tools': 'Tools used',
    'projects.feedback': 'Client feedback',
    'projects.other': 'Other projects',
    
    // Contact page
    'contact.title': 'Contact me',
    'contact.subtitle': 'Ready to bring your ideas to life? Let\'s talk about your project!',
    'contact.form.name': 'Full name',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.send': 'Send message',
    'contact.info.title': 'Contact information',
    'contact.info.location': 'Location',
    'contact.info.phone': 'Phone',
    'contact.info.email': 'Email',
    'contact.services.title': 'Available services',
    'contact.services.social': 'Social media visual creation',
    'contact.services.events': 'Event flyers and poster design',
    'contact.services.presentations': 'Professional PowerPoint presentations',
    
    // Footer
    'footer.design': 'Design by Kenmeugne Calixte',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.success': 'Success!',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.about': 'Acerca de',
    'nav.projects': 'Proyectos',
    'nav.contact': 'Contacto',
    
    // Home page
    'home.greeting': 'Hola, soy',
    'home.name': 'Kenmeugne Calixte',
    'home.title': 'Diseñador Gráfico',
    'home.subtitle': 'Visuales y Presentaciones',
    'home.description': 'Creo visuales impactantes para redes sociales, folletos de eventos memorables y presentaciones PowerPoint cautivadoras.',
    'home.cta.about': 'Saber más',
    'home.cta.projects': 'Ver mis proyectos',
    'home.cta.contact': 'Contactarme',
    'home.tools.title': 'Mis herramientas creativas',
    'home.services.title': 'Mis servicios',
    'home.services.social': 'Visuales para redes sociales',
    'home.services.flyers': 'Folletos y carteles',
    'home.services.presentations': 'Presentaciones PowerPoint',
    
    // About page
    'about.title': 'Acerca de mí',
    'about.intro': 'Diseñador gráfico apasionado con experiencia en crear visuales impactantes',
    'about.description': 'Con varios años de experiencia en diseño gráfico, me especializo en crear visuales para redes sociales, folletos de eventos y presentaciones PowerPoint animadas. Mi enfoque combina creatividad y estrategia para entregar diseños que cautivan y convierten.',
    'about.stats.clients': '+ de 50 clientes satisfechos',
    'about.stats.projects': 'Proyectos realizados',
    'about.stats.experience': 'Años de experiencia',
    'about.process.title': 'Mi proceso de trabajo',
    'about.process.step1': 'Análisis de necesidades',
    'about.process.step2': 'Diseño creativo',
    'about.process.step3': 'Revisiones y ajustes',
    'about.process.step4': 'Entrega final',
    
    // Projects page
    'projects.title': 'Mis proyectos',
    'projects.subtitle': 'Descubre mis creaciones organizadas por categoría',
    'projects.filter.all': 'Todos',
    'projects.filter.canva': 'Canva',
    'projects.filter.photoshop': 'Photoshop',
    'projects.filter.powerpoint': 'PowerPoint',
    'projects.back': 'Volver a proyectos',
    'projects.client': 'Cliente',
    'projects.objective': 'Objetivo',
    'projects.result': 'Resultado',
    'projects.tools': 'Herramientas utilizadas',
    'projects.feedback': 'Comentarios del cliente',
    'projects.other': 'Otros proyectos',
    
    // Contact page
    'contact.title': 'Contáctame',
    'contact.subtitle': '¿Listo para dar vida a tus ideas? ¡Hablemos de tu proyecto!',
    'contact.form.name': 'Nombre completo',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Asunto',
    'contact.form.message': 'Mensaje',
    'contact.form.send': 'Enviar mensaje',
    'contact.info.title': 'Información de contacto',
    'contact.info.location': 'Ubicación',
    'contact.info.phone': 'Teléfono',
    'contact.info.email': 'Email',
    'contact.services.title': 'Servicios disponibles',
    'contact.services.social': 'Creación de visuales para redes sociales',
    'contact.services.events': 'Diseño de folletos y carteles de eventos',
    'contact.services.presentations': 'Presentaciones PowerPoint profesionales',
    
    // Footer
    'footer.design': 'Diseño por Kenmeugne Calixte',
    
    // Common
    'common.loading': 'Cargando...',
    'common.error': 'Ocurrió un error',
    'common.success': '¡Éxito!',
  },
  de: {
    // Navigation
    'nav.home': 'Startseite',
    'nav.about': 'Über mich',
    'nav.projects': 'Projekte',
    'nav.contact': 'Kontakt',
    
    // Home page
    'home.greeting': 'Hallo, ich bin',
    'home.name': 'Kenmeugne Calixte',
    'home.title': 'Grafikdesigner',
    'home.subtitle': 'Visuals & Präsentationen',
    'home.description': 'Ich erstelle wirkungsvolle Visuals für soziale Medien, unvergessliche Event-Flyer und fesselnde PowerPoint-Präsentationen.',
    'home.cta.about': 'Mehr erfahren',
    'home.cta.projects': 'Meine Projekte ansehen',
    'home.cta.contact': 'Kontakt aufnehmen',
    'home.tools.title': 'Meine kreativen Tools',
    'home.services.title': 'Meine Dienstleistungen',
    'home.services.social': 'Social Media Visuals',
    'home.services.flyers': 'Flyer & Poster',
    'home.services.presentations': 'PowerPoint-Präsentationen',
    
    // About page
    'about.title': 'Über mich',
    'about.intro': 'Leidenschaftlicher Grafikdesigner mit Expertise in der Erstellung wirkungsvoller Visuals',
    'about.description': 'Mit mehreren Jahren Erfahrung im Grafikdesign spezialisiere ich mich auf die Erstellung von Visuals für soziale Medien, Event-Flyer und animierte PowerPoint-Präsentationen. Mein Ansatz kombiniert Kreativität und Strategie, um Designs zu liefern, die fesseln und konvertieren.',
    'about.stats.clients': '50+ zufriedene Kunden',
    'about.stats.projects': 'Abgeschlossene Projekte',
    'about.stats.experience': 'Jahre Erfahrung',
    'about.process.title': 'Mein Arbeitsprozess',
    'about.process.step1': 'Bedarfsanalyse',
    'about.process.step2': 'Kreatives Design',
    'about.process.step3': 'Überarbeitungen & Anpassungen',
    'about.process.step4': 'Finale Lieferung',
    
    // Projects page
    'projects.title': 'Meine Projekte',
    'projects.subtitle': 'Entdecken Sie meine nach Kategorien organisierten Kreationen',
    'projects.filter.all': 'Alle',
    'projects.filter.canva': 'Canva',
    'projects.filter.photoshop': 'Photoshop',
    'projects.filter.powerpoint': 'PowerPoint',
    'projects.back': 'Zurück zu Projekten',
    'projects.client': 'Kunde',
    'projects.objective': 'Ziel',
    'projects.result': 'Ergebnis',
    'projects.tools': 'Verwendete Tools',
    'projects.feedback': 'Kundenfeedback',
    'projects.other': 'Andere Projekte',
    
    // Contact page
    'contact.title': 'Kontaktieren Sie mich',
    'contact.subtitle': 'Bereit, Ihre Ideen zum Leben zu erwecken? Lassen Sie uns über Ihr Projekt sprechen!',
    'contact.form.name': 'Vollständiger Name',
    'contact.form.email': 'E-Mail',
    'contact.form.subject': 'Betreff',
    'contact.form.message': 'Nachricht',
    'contact.form.send': 'Nachricht senden',
    'contact.info.title': 'Kontaktinformationen',
    'contact.info.location': 'Standort',
    'contact.info.phone': 'Telefon',
    'contact.info.email': 'E-Mail',
    'contact.services.title': 'Verfügbare Dienstleistungen',
    'contact.services.social': 'Erstellung von Social Media Visuals',
    'contact.services.events': 'Design von Event-Flyern und Postern',
    'contact.services.presentations': 'Professionelle PowerPoint-Präsentationen',
    
    // Footer
    'footer.design': 'Design von Kenmeugne Calixte',
    
    // Common
    'common.loading': 'Laden...',
    'common.error': 'Ein Fehler ist aufgetreten',
    'common.success': 'Erfolg!',
  },
  it: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'Chi sono',
    'nav.projects': 'Progetti',
    'nav.contact': 'Contatto',
    
    // Home page
    'home.greeting': 'Ciao, sono',
    'home.name': 'Kenmeugne Calixte',
    'home.title': 'Graphic Designer',
    'home.subtitle': 'Visual e Presentazioni',
    'home.description': 'Creo visual d\'impatto per i social media, volantini per eventi memorabili e presentazioni PowerPoint accattivanti.',
    'home.cta.about': 'Scopri di più',
    'home.cta.projects': 'Vedi i miei progetti',
    'home.cta.contact': 'Contattami',
    'home.tools.title': 'I miei strumenti creativi',
    'home.services.title': 'I miei servizi',
    'home.services.social': 'Visual per social media',
    'home.services.flyers': 'Volantini e poster',
    'home.services.presentations': 'Presentazioni PowerPoint',
    
    // About page
    'about.title': 'Chi sono',
    'about.intro': 'Graphic designer appassionato con esperienza nella creazione di visual d\'impatto',
    'about.description': 'Con diversi anni di esperienza nel graphic design, mi specializzo nella creazione di visual per social media, volantini per eventi e presentazioni PowerPoint animate. Il mio approccio combina creatività e strategia per fornire design che catturano e convertono.',
    'about.stats.clients': '50+ clienti soddisfatti',
    'about.stats.projects': 'Progetti completati',
    'about.stats.experience': 'Anni di esperienza',
    'about.process.title': 'Il mio processo di lavoro',
    'about.process.step1': 'Analisi dei bisogni',
    'about.process.step2': 'Design creativo',
    'about.process.step3': 'Revisioni e aggiustamenti',
    'about.process.step4': 'Consegna finale',
    
    // Projects page
    'projects.title': 'I miei progetti',
    'projects.subtitle': 'Scopri le mie creazioni organizzate per categoria',
    'projects.filter.all': 'Tutti',
    'projects.filter.canva': 'Canva',
    'projects.filter.photoshop': 'Photoshop',
    'projects.filter.powerpoint': 'PowerPoint',
    'projects.back': 'Torna ai progetti',
    'projects.client': 'Cliente',
    'projects.objective': 'Obiettivo',
    'projects.result': 'Risultato',
    'projects.tools': 'Strumenti utilizzati',
    'projects.feedback': 'Feedback del cliente',
    'projects.other': 'Altri progetti',
    
    // Contact page
    'contact.title': 'Contattami',
    'contact.subtitle': 'Pronto a dare vita alle tue idee? Parliamo del tuo progetto!',
    'contact.form.name': 'Nome completo',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Oggetto',
    'contact.form.message': 'Messaggio',
    'contact.form.send': 'Invia messaggio',
    'contact.info.title': 'Informazioni di contatto',
    'contact.info.location': 'Posizione',
    'contact.info.phone': 'Telefono',
    'contact.info.email': 'Email',
    'contact.services.title': 'Servizi disponibili',
    'contact.services.social': 'Creazione di visual per social media',
    'contact.services.events': 'Design di volantini e poster per eventi',
    'contact.services.presentations': 'Presentazioni PowerPoint professionali',
    
    // Footer
    'footer.design': 'Design di Kenmeugne Calixte',
    
    // Common
    'common.loading': 'Caricamento...',
    'common.error': 'Si è verificato un errore',
    'common.success': 'Successo!',
  }
}

const detectBrowserLanguage = (): Language => {
  const browserLang = navigator.language.split('-')[0] as Language
  return Object.keys(translations).includes(browserLang) ? browserLang : 'fr'
}

interface LanguageProviderProps {
  children: React.ReactNode
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLang = localStorage.getItem('language') as Language
    return savedLang || detectBrowserLanguage()
  })

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language
  }, [language])

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
