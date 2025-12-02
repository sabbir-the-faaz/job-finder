import { JobPosting, JobType, CompanyTag } from "../types";

const COMPANIES = [
  { name: 'Pathao', tags: [CompanyTag.Unicorn, CompanyTag.Startup] },
  { name: 'bKash', tags: [CompanyTag.Unicorn, CompanyTag.LocalGiant] },
  { name: 'ShopUp', tags: [CompanyTag.Startup, CompanyTag.Unicorn] },
  { name: 'Grameenphone', tags: [CompanyTag.MNC, CompanyTag.LocalGiant] },
  { name: 'British American Tobacco', tags: [CompanyTag.MNC] },
  { name: 'Chaldal', tags: [CompanyTag.Startup] },
  { name: 'Berger Paints', tags: [CompanyTag.MNC] },
  { name: 'Brain Station 23', tags: [CompanyTag.LocalGiant] },
  { name: 'TigerIT', tags: [CompanyTag.LocalGiant] },
  { name: 'Foodpanda', tags: [CompanyTag.MNC] },
];

const ROLES = [
  'Senior Software Engineer', 'Product Manager', 'Data Analyst', 
  'DevOps Engineer', 'QA Automation Engineer', 'Frontend Developer',
  'Business Development Manager', 'HR Executive', 'Supply Chain Associate'
];

const LOCATIONS = [
  { city: 'Dhaka', area: 'Gulshan 1' },
  { city: 'Dhaka', area: 'Banani' },
  { city: 'Dhaka', area: 'Motijheel' },
  { city: 'Dhaka', area: 'Kawran Bazar' },
  { city: 'Dhaka', area: 'Mirpur DOHS' },
  { city: 'Chittagong', area: 'Agrabad' },
];

const SOURCES = ['LinkedIn', 'Bdjobs', 'Kormo', 'Glassdoor', 'Company Site'];

export const generateMockJob = (): JobPosting => {
  const company = COMPANIES[Math.floor(Math.random() * COMPANIES.length)];
  const role = ROLES[Math.floor(Math.random() * ROLES.length)];
  const loc = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
  const type = Math.random() > 0.7 ? JobType.Remote : (Math.random() > 0.5 ? JobType.Hybrid : JobType.OnSite);
  
  const minSal = Math.floor(Math.random() * 50) * 1000 + 30000; // 30k to 80k base
  
  return {
    id: crypto.randomUUID(),
    fingerprint: crypto.randomUUID(),
    title: role,
    normalized_title: role.toLowerCase(),
    company: {
      name: company.name,
      tags: company.tags,
      logo_url: `https://picsum.photos/seed/${company.name.replace(' ', '')}/40/40`
    },
    location: {
      city: loc.city,
      area: loc.area,
      type: type
    },
    salary: {
      min: minSal,
      max: minSal + (Math.floor(Math.random() * 20) * 1000),
      currency: 'BDT',
      is_negotiable: Math.random() > 0.5
    },
    dates: {
      posted: new Date().toISOString()
    },
    sources: [
      { provider: SOURCES[Math.floor(Math.random() * SOURCES.length)], url: '#', is_primary: true },
      ...(Math.random() > 0.8 ? [{ provider: 'Google Search', url: '#', is_primary: false }] : [])
    ]
  };
};

export const getInitialJobs = (count: number = 15): JobPosting[] => {
  return Array.from({ length: count }, generateMockJob);
};
