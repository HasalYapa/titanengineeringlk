export interface Service {
  id: string;
  title: string;
  category: 'civil' | 'smart' | 'management';
  description: string;
  iconName: string;
  details: string[];
  metrics: { label: string; value: string };
}

export interface Project {
  id: string;
  title: string;
  category: 'Structural' | 'Smart Infrastructure' | 'Environmental' | 'Urban Dev';
  location: string;
  image: string;
  description: string;
  year: number;
  status: 'Completed' | 'In Progress' | 'Commissioning';
  highlights: string[];
  smartIntegrations?: string[];
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  badge?: string;
}

export interface SensorNode {
  id: string;
  name: string;
  type: 'strain' | 'vibration' | 'thermal' | 'displacement';
  status: 'optimal' | 'warning' | 'critical';
  reading: number;
  unit: string;
  location: string;
  coordinates: { x: number; y: number }; // Percentage coords on visual bridge mockup
  history: number[]; // Last 10 values for visual sparking sparks
}

export interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}
