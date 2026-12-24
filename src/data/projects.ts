import type { Project } from '../types/project';

export const PROJECTS: Project[] = [
  {
    id: '4',
    title: 'Stockseyes Market Data API',
    subtitle: 'Developer-First Real-Time & Historical Market Data',
    description: 'A product concept for a developer-friendly market-data API that brings real-time quotes, historical queries, API controls, and scalable ingestion into one clear experience.',
    role: 'Product Concept & Platform Architecture',
    yearRange: '2026',
    techStack: ['Market Data API', 'REST', 'Kafka', 'Redis'],
    links: { live: 'https://stockseyes-light.vercel.app/' },
    featured: true
  },
  {
    id: '1',
    title: 'RAG Universities',
    subtitle: 'AI-Powered Research Discovery',
    description: 'A focused university research discovery app that turns curiosity and subject interests into clear, evidence-backed PhD leads.',
    role: 'Product Design & Engineering',
    yearRange: '2026',
    techStack: ['RAG', 'Web App', 'Research Discovery'],
    links: { live: 'https://rag-universities-for-p.vercel.app/' },
    featured: true
  },
  {
    id: '2',
    title: 'CRM Operations Dashboard',
    subtitle: 'Organization Workspace & Analytics',
    description: 'A modern CRM dashboard for managing organization operations, customer data, and day-to-day performance from one focused workspace.',
    role: 'Frontend Product Engineering',
    yearRange: '2026',
    techStack: ['CRM', 'Dashboard', 'Web App'],
    links: { live: 'https://crmfrontend-6w737dd3t-gvipul-294s-projects.vercel.app/o/7d0f6a2e-0000-4000-8000-000000000001/dashboard' },
    featured: true
  }
];
