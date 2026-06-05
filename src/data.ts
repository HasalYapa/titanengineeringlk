import { Service, Project, Milestone, SensorNode, TeamMember, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'house-design',
    title: 'Custom House Designs',
    category: 'design',
    description: 'We craft beautiful, modern, and perfectly laid-out house designs tailored to your lifestyle, land size, and budget in Sri Lanka.',
    iconName: 'Home',
    details: [
      'Personalized architectural concepts',
      'Optimal space utilization strategies',
      'Vastu and passive cooling integration',
      'Modern, minimalist, and luxury styles'
    ],
    metrics: { label: 'Design Revisions', value: 'Unlimited' }
  },
  {
    id: 'floor-plans',
    title: '2D & 3D Floor Plans',
    category: 'planning',
    description: 'Get precise and builder-ready 2D floor plans along with immersive 3D layout visualizations to fully understand your space before building.',
    iconName: 'LayoutGrid',
    details: [
      'Council-approved 2D drafting standards',
      'Furniture layout & spatial planning',
      'Detailed dimensioning and setouts',
      '3D top-down immersive visualizations'
    ],
    metrics: { label: 'Precision Accuracy', value: '100%' }
  },
  {
    id: '3d-elevation',
    title: '3D Exterior Elevations',
    category: 'design',
    description: 'Visualize the future of your home with our highly realistic 3D exterior renderings, complete with landscaping and lighting effects.',
    iconName: 'Image',
    details: [
      'Photorealistic exterior renderings',
      'Material & color scheme previews',
      'Day and night lighting setups',
      'Landscape and boundary wall visualization'
    ],
    metrics: { label: 'Visual Quality', value: '4K UltraHD' }
  },
  {
    id: 'boq-estimation',
    title: 'Detailed BOQ & Cost Estimation',
    category: 'planning',
    description: 'Accurate Bills of Quantities (BOQ) protecting you from contractor overcharging and budget blowouts during your house construction.',
    iconName: 'Calculator',
    details: [
      'Comprehensive material breakdown',
      'Accurate local labor cost estimates',
      'Phase-by-phase financial planning',
      'Bank loan approval documentation'
    ],
    metrics: { label: 'Cost Variance', value: '< 5%' }
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'modern-villa-colombo',
    title: 'Modern 2-Story Villa',
    category: 'Residential',
    location: 'Colombo, LK',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    description: 'A luxurious modern villa designed for a compact 10-perch block, featuring an open-plan living area, rooftop terrace, and passive cooling vents.',
    year: 2026,
    status: 'Completed',
    highlights: [
      'Optimal use of 10-perch land constraints',
      'Seamless indoor-outdoor courtyard integration',
      'Passive cross-ventilation design',
      'Complete BOQ delivery within budget limits'
    ],
    smartIntegrations: ['3D Walkthrough', 'Custom Floor Plan', 'Bank-Approved BOQ']
  },
  {
    id: 'kandy-eco-home',
    title: 'Eco-Friendly Split Level House',
    category: '3D Design',
    location: 'Kandy, LK',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
    description: 'Bespoke split-level house designed to match the sloping terrain of Kandy, featuring extensive timber accents and large viewing windows.',
    year: 2026,
    status: 'In Design',
    highlights: [
      'Minimal earth excavation design',
      'Expansive structural timber ceilings',
      'Panoramic glass frontage for valley views',
      'Detailed roof load structural calculations'
    ],
    smartIntegrations: ['Terrain Adjustment Plan', 'Photorealistic Render', 'Material Schedule']
  },
  {
    id: 'negombo-beach-retreat',
    title: 'Minimalist Beach Retreat',
    category: 'BOQ',
    location: 'Negombo, LK',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1200&auto=format&fit=crop',
    description: 'A compact 2-bedroom single-story holiday home focused on minimalism, robust materials, and a spacious outdoor entertaining deck.',
    year: 2025,
    status: 'Completed',
    highlights: [
      'Corrosion-resistant material specification',
      'Open concept kitchen and living space',
      'Efficient plumbing and electrical layouts',
      'Delivered 12% under local average budget'
    ],
    smartIntegrations: ['Council Approval Drawings', 'Accurate BOQ', 'Lighting Layout']
  },
  {
    id: 'tropical-single-story-galle',
    title: 'Tropical Single-Story Home',
    category: 'Residential',
    location: 'Galle, LK',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1200&auto=format&fit=crop',
    description: 'A cozy single-story home featuring an open-concept living space that flows into a lush tropical garden.',
    year: 2024,
    status: 'Completed',
    highlights: [
      'Seamless garden transition',
      'Large shaded verandas',
      'Natural stone finishes',
      'Optimized natural lighting'
    ],
    smartIntegrations: ['Floor Plan Layout', 'Landscaping Layout']
  },
  {
    id: 'luxury-3-story-nugegoda',
    title: 'Luxury 3-Story Residence',
    category: 'Residential',
    location: 'Nugegoda, LK',
    image: 'https://images.unsplash.com/photo-1542361345-89e58247f2d5?q=80&w=1200&auto=format&fit=crop',
    description: 'A premium 3-story family residence with a home theater, double-height living area, and a rooftop swimming pool.',
    year: 2026,
    status: 'In Design',
    highlights: [
      'Double-height ceiling in lounge',
      'Rooftop lifestyle area',
      'Integrated smart lighting system',
      'Advanced load-bearing structure'
    ],
    smartIntegrations: ['Smart Home Strategy', 'Complete BOQ', 'Full 3D Renders']
  },
  {
    id: 'minimalist-interior-malabe',
    title: 'Minimalist Interior Render',
    category: '3D Design',
    location: 'Malabe, LK',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
    description: 'A hyper-realistic 3D rendering of a modern minimalist living room showcasing neutral tones and bespoke timber furniture.',
    year: 2025,
    status: 'Completed',
    highlights: [
      'Accurate sunlight simulation',
      'Detailed texture mapping',
      'Custom furniture models',
      'High-resolution output'
    ],
    smartIntegrations: ['Interior Moodboard', 'Material Sourcing List']
  },
  {
    id: 'contemporary-exterior-kelaniya',
    title: 'Contemporary Exterior Render',
    category: '3D Design',
    location: 'Kelaniya, LK',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop',
    description: 'Stunning exterior visualization for a contemporary house featuring a striking sloped roof and large glass panels.',
    year: 2025,
    status: 'Completed',
    highlights: [
      'Twilight lighting setup',
      'Realistic landscaping generation',
      'Textured concrete and timber surfaces',
      'Boundary wall detailing'
    ],
    smartIntegrations: ['Exterior Elevation', 'Paint Color Scheme']
  },
  {
    id: 'multi-unit-costing-moratuwa',
    title: 'Multi-Unit Housing Costing',
    category: 'BOQ',
    location: 'Moratuwa, LK',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop',
    description: 'Comprehensive cost estimation for a stylish 4-unit residential building intended for rental income.',
    year: 2026,
    status: 'In Progress',
    highlights: [
      'Economy of scale material discounts',
      'Standardized plumbing metrics',
      'Labor cost optimization',
      'Phased payment structuring'
    ],
    smartIntegrations: ['Bank-Ready BOQ', 'ROI Estimation Model']
  },
  {
    id: 'renovation-boq-colombo',
    title: 'Suburban Annex Renovation',
    category: 'BOQ',
    location: 'Colombo 05, LK',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
    description: 'Detailed bill of quantities for the renovation and modern extension of an older suburban house annex.',
    year: 2024,
    status: 'Completed',
    highlights: [
      'Demolition cost factoring',
      'Retrofit plumbing estimates',
      'Roof repair and extension',
      'Interior finish upgrades'
    ],
    smartIntegrations: ['Renovation Budget Plan', 'Material Selection Schedule']
  }
];

export const MILESTONES: Milestone[] = [
  {
    year: '2023',
    title: 'Our Startup Journey Begins',
    description: 'Established the design studio with a vision to make high-end house designs accessible and affordable for local Sri Lankan families.',
    badge: 'Founding'
  },
  {
    year: '2024',
    title: 'First 20 Houses Designed',
    description: 'Reached our first major milestone of delivering 20 completed house designs spanning multiple provinces.',
    badge: 'Growth'
  },
  {
    year: '2025',
    title: 'Virtual 3D Integration',
    description: 'Upgraded our delivery pipeline to include photorealistic 4K 3D elevations and fully immersive layout renders for all clients.',
    badge: 'Tech Upgrade'
  },
  {
    year: '2026',
    title: 'Top Local Rising Design Startup',
    description: 'Recognized for excellent client satisfaction, hyper-accurate BOQs, and beautifully crafted modern domestic architecture.',
    badge: 'Award'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote: 'Titan Engineering made designing our dream home so easy. The 3D elevations looked exactly like what was built, and the BOQ helped us secure our bank loan without any stress.',
    author: 'Sunil & Malkanthi',
    role: 'Homeowners',
    company: 'Colombo District'
  },
  {
    id: 'test-2',
    quote: 'We had a tight 7-perch block and didn\'t know how to fit 3 bedrooms. The team provided a brilliant 2D floor plan that maximized every inch without feeling cramped.',
    author: 'Kushan Wijeratne',
    role: 'First-time Builder',
    company: 'Gampaha District'
  }
];

export const MOCK_SENSORS: SensorNode[] = [
  {
    id: 'sn-01',
    name: 'Foundation Progress',
    type: 'strain',
    status: 'optimal',
    reading: 100,
    unit: '%',
    location: 'Design Status',
    coordinates: { x: 50, y: 45 },
    history: [10, 25, 40, 60, 75, 90, 100, 100, 100, 100]
  },
  {
    id: 'sn-02',
    name: 'Wall Layout Drafts',
    type: 'vibration',
    status: 'optimal',
    reading: 100,
    unit: '%',
    location: 'Client Approval',
    coordinates: { x: 12, y: 72 },
    history: [10, 20, 30, 50, 70, 80, 90, 100, 100, 100]
  },
  {
    id: 'sn-03',
    name: '3D Render Revisions',
    type: 'thermal',
    status: 'warning',
    reading: 2,
    unit: 'revs',
    location: 'Exterior Elevations',
    coordinates: { x: 88, y: 68 },
    history: [0, 0, 1, 1, 2, 2, 2, 2, 2, 2]
  },
  {
    id: 'sn-04',
    name: 'BOQ Calculation Status',
    type: 'displacement',
    status: 'optimal',
    reading: 100,
    unit: '%',
    location: 'Final Documentation',
    coordinates: { x: 65, y: 32 },
    history: [0, 10, 30, 45, 60, 85, 95, 100, 100, 100]
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Kasun De Silva',
    role: 'Lead Architectural Designer',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=250&auto=format&fit=crop',
    bio: 'Specialist in modern tropical house designs with 8 years of experience turning complex client requirements into beautiful living spaces.'
  },
  {
    name: 'Dilhani Fonseka',
    role: 'Senior Quantity Surveyor',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=250&auto=format&fit=crop',
    bio: 'An expert in residential costing, Dilhani ensures every BOQ is meticulously detailed to prevent hidden construction costs.'
  },
  {
    name: 'Ashan Perera',
    role: '3D Visualization Artist',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=250&auto=format&fit=crop',
    bio: 'Crafts stunning photorealistic renders that help clients vividly see their future home before a single brick is laid.'
  }
];

export const STATS = [
  { id: 'stat-1', label: 'Custom Houses Designed', value: '50+' },
  { id: 'stat-2', label: 'Detailed BOQs Delivered', value: '120+' },
  { id: 'stat-3', label: 'Client Satisfaction Rate', value: '99%' },
  { id: 'stat-4', label: 'Average Delivery Time', value: '14 Days' }
];

export const CLIENT_LOGOS = [
  { name: 'Happy Homeowners Sri Lanka', text: '50+ Families' },
  { name: 'National Building Guild', text: 'Local Builders' },
  { name: 'Approved Council Plans', text: 'City Councils' },
  { name: 'Bank Loan Accepted BOQs', text: 'Major Banks' },
  { name: 'Modern House Sri Lanka', text: 'Modern Living' },
  { name: 'Titan Design Community', text: 'Titan Group' }
];
