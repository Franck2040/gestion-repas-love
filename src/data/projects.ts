export interface Project {
  id: string
  title: string
  category: 'canva' | 'photoshop' | 'powerpoint'
  client: string
  objective: string
  description: string
  tools: string[]
  images: string[]
  feedback: {
    text: string
    rating: number
    author: string
  }
  result: string
  mindMap: {
    center: string
    nodes: Array<{
      id: string
      text: string
      x: number
      y: number
      connections: string[]
    }>
  }
}

export const projects: Project[] = [
  // Canva Projects
  {
    id: 'canva-social-media-campaign',
    title: 'Campagne Réseaux Sociaux - Restaurant Bio',
    category: 'canva',
    client: 'Restaurant Green Garden',
    objective: 'Créer une identité visuelle cohérente pour promouvoir le nouveau menu bio sur Instagram et Facebook',
    description: 'Conception d\'une série de 15 visuels pour les réseaux sociaux, incluant des posts, stories et carrousels pour promouvoir le nouveau menu bio du restaurant.',
    tools: ['Canva Pro', 'Photoshop (retouches)', 'Figma (wireframes)'],
    images: [
      '/projects/canva-social-1.jpg',
      '/projects/canva-social-2.jpg',
      '/projects/canva-social-3.jpg'
    ],
    feedback: {
      text: "Travail exceptionnel ! Les visuels ont généré 40% d'engagement en plus sur nos réseaux sociaux. Kenmeugne a parfaitement saisi notre vision.",
      rating: 5,
      author: 'Marie Dubois, Responsable Marketing'
    },
    result: '+40% d\'engagement, +25% de réservations, identité visuelle cohérente établie',
    mindMap: {
      center: 'Campagne Bio',
      nodes: [
        { id: '1', text: 'Analyse de la marque', x: 100, y: 50, connections: ['2'] },
        { id: '2', text: 'Concept créatif', x: 200, y: 100, connections: ['3', '4'] },
        { id: '3', text: 'Posts Instagram', x: 150, y: 200, connections: ['5'] },
        { id: '4', text: 'Stories Facebook', x: 250, y: 200, connections: ['5'] },
        { id: '5', text: 'Résultats', x: 200, y: 300, connections: [] }
      ]
    }
  },
  {
    id: 'canva-event-flyer',
    title: 'Flyer Événement - Festival de Musique',
    category: 'canva',
    client: 'Association Musicale Harmony',
    objective: 'Concevoir un flyer attractif pour promouvoir le festival de musique annuel',
    description: 'Création d\'un flyer moderne et vibrant pour le festival de musique, décliné en plusieurs formats (A4, A5, format web).',
    tools: ['Canva Pro', 'Adobe Illustrator (logos)', 'InDesign (mise en page finale)'],
    images: [
      '/projects/canva-flyer-1.jpg',
      '/projects/canva-flyer-2.jpg',
      '/projects/canva-flyer-3.jpg'
    ],
    feedback: {
      text: "Le design a parfaitement capturé l'esprit festif de notre événement. Nous avons eu 30% de participants en plus cette année !",
      rating: 5,
      author: 'Thomas Martin, Directeur Artistique'
    },
    result: '+30% de participation, design viral sur les réseaux, identité événementielle forte',
    mindMap: {
      center: 'Festival Flyer',
      nodes: [
        { id: '1', text: 'Brief client', x: 80, y: 60, connections: ['2'] },
        { id: '2', text: 'Recherche visuelle', x: 180, y: 80, connections: ['3', '4'] },
        { id: '3', text: 'Concept coloré', x: 120, y: 180, connections: ['5'] },
        { id: '4', text: 'Typographie dynamique', x: 240, y: 180, connections: ['5'] },
        { id: '5', text: 'Déclinaisons formats', x: 180, y: 280, connections: [] }
      ]
    }
  },

  // Photoshop Projects
  {
    id: 'photoshop-brand-identity',
    title: 'Identité Visuelle - Startup Tech',
    category: 'photoshop',
    client: 'TechFlow Solutions',
    objective: 'Développer une identité visuelle complète pour une startup technologique innovante',
    description: 'Création d\'un logo, charte graphique, et supports de communication pour une startup spécialisée dans l\'IA.',
    tools: ['Adobe Photoshop', 'Illustrator', 'After Effects (animations)'],
    images: [
      '/projects/photoshop-brand-1.jpg',
      '/projects/photoshop-brand-2.jpg',
      '/projects/photoshop-brand-3.jpg'
    ],
    feedback: {
      text: "L'identité créée reflète parfaitement nos valeurs d'innovation. Nous avons levé 500k€ en partie grâce à cette image professionnelle.",
      rating: 5,
      author: 'Alexandre Chen, CEO'
    },
    result: 'Identité cohérente, levée de fonds réussie, reconnaissance de marque établie',
    mindMap: {
      center: 'Identité TechFlow',
      nodes: [
        { id: '1', text: 'Audit de marque', x: 90, y: 70, connections: ['2'] },
        { id: '2', text: 'Stratégie visuelle', x: 190, y: 90, connections: ['3', '4', '5'] },
        { id: '3', text: 'Logo design', x: 130, y: 190, connections: ['6'] },
        { id: '4', text: 'Charte graphique', x: 190, y: 190, connections: ['6'] },
        { id: '5', text: 'Applications', x: 250, y: 190, connections: ['6'] },
        { id: '6', text: 'Déploiement', x: 190, y: 290, connections: [] }
      ]
    }
  },
  {
    id: 'photoshop-product-visuals',
    title: 'Visuels Produit - E-commerce Mode',
    category: 'photoshop',
    client: 'Boutique Élégance',
    objective: 'Retoucher et optimiser les photos produits pour la boutique en ligne',
    description: 'Retouche professionnelle de 50+ photos produits, création de visuels promotionnels et bannières web.',
    tools: ['Adobe Photoshop', 'Lightroom', 'Capture One'],
    images: [
      '/projects/photoshop-product-1.jpg',
      '/projects/photoshop-product-2.jpg',
      '/projects/photoshop-product-3.jpg'
    ],
    feedback: {
      text: "La qualité des retouches a transformé notre boutique en ligne. Les ventes ont augmenté de 60% depuis la mise en ligne !",
      rating: 5,
      author: 'Sophie Laurent, Responsable E-commerce'
    },
    result: '+60% de ventes en ligne, taux de conversion amélioré, image de marque premium',
    mindMap: {
      center: 'E-commerce Mode',
      nodes: [
        { id: '1', text: 'Audit photos existantes', x: 100, y: 60, connections: ['2'] },
        { id: '2', text: 'Workflow retouche', x: 200, y: 100, connections: ['3', '4'] },
        { id: '3', text: 'Retouches produits', x: 150, y: 200, connections: ['5'] },
        { id: '4', text: 'Visuels promo', x: 250, y: 200, connections: ['5'] },
        { id: '5', text: 'Optimisation web', x: 200, y: 300, connections: [] }
      ]
    }
  },

  // PowerPoint Projects
  {
    id: 'powerpoint-corporate-presentation',
    title: 'Présentation Corporate - Rapport Annuel',
    category: 'powerpoint',
    client: 'Groupe Financier Avenir',
    objective: 'Créer une présentation PowerPoint professionnelle pour le rapport annuel aux actionnaires',
    description: 'Conception d\'une présentation de 45 slides avec animations, graphiques interactifs et design corporate.',
    tools: ['Microsoft PowerPoint', 'Adobe After Effects', 'Excel (graphiques)'],
    images: [
      '/projects/powerpoint-corporate-1.jpg',
      '/projects/powerpoint-corporate-2.jpg',
      '/projects/powerpoint-corporate-3.jpg'
    ],
    feedback: {
      text: "Présentation remarquable qui a impressionné nos actionnaires. Le design professionnel renforce notre crédibilité.",
      rating: 5,
      author: 'Jean-Pierre Moreau, Directeur Général'
    },
    result: 'Présentation réussie, confiance des actionnaires renforcée, template réutilisable créé',
    mindMap: {
      center: 'Rapport Annuel',
      nodes: [
        { id: '1', text: 'Analyse des données', x: 90, y: 80, connections: ['2'] },
        { id: '2', text: 'Structure narrative', x: 190, y: 100, connections: ['3', '4'] },
        { id: '3', text: 'Design slides', x: 140, y: 200, connections: ['5'] },
        { id: '4', text: 'Animations', x: 240, y: 200, connections: ['5'] },
        { id: '5', text: 'Présentation finale', x: 190, y: 300, connections: [] }
      ]
    }
  },
  {
    id: 'powerpoint-training-module',
    title: 'Module de Formation - Santé & Sécurité',
    category: 'powerpoint',
    client: 'Entreprise Industrielle SecurePro',
    objective: 'Développer un module de formation interactif sur la sécurité au travail',
    description: 'Création d\'une présentation pédagogique de 60 slides avec quiz interactifs, animations et vidéos intégrées.',
    tools: ['Microsoft PowerPoint', 'Articulate Storyline', 'Adobe Premiere (vidéos)'],
    images: [
      '/projects/powerpoint-training-1.jpg',
      '/projects/powerpoint-training-2.jpg',
      '/projects/powerpoint-training-3.jpg'
    ],
    feedback: {
      text: "Module de formation excellent ! Nos employés sont plus engagés et les incidents ont diminué de 40%.",
      rating: 5,
      author: 'Catherine Dubois, Responsable RH'
    },
    result: '-40% d\'incidents, engagement employés amélioré, formation standardisée',
    mindMap: {
      center: 'Formation Sécurité',
      nodes: [
        { id: '1', text: 'Analyse besoins formation', x: 100, y: 70, connections: ['2'] },
        { id: '2', text: 'Conception pédagogique', x: 200, y: 90, connections: ['3', '4'] },
        { id: '3', text: 'Contenu interactif', x: 150, y: 190, connections: ['5'] },
        { id: '4', text: 'Quiz & évaluations', x: 250, y: 190, connections: ['5'] },
        { id: '5', text: 'Déploiement formation', x: 200, y: 290, connections: [] }
      ]
    }
  }
]

export const getProjectsByCategory = (category?: string) => {
  if (!category || category === 'all') {
    return projects
  }
  return projects.filter(project => project.category === category)
}

export const getProjectById = (id: string) => {
  return projects.find(project => project.id === id)
}

export const getRelatedProjects = (currentProjectId: string, limit: number = 3) => {
  const currentProject = getProjectById(currentProjectId)
  if (!currentProject) return []
  
  return projects
    .filter(project => 
      project.id !== currentProjectId && 
      project.category === currentProject.category
    )
    .slice(0, limit)
}
