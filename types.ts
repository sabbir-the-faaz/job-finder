export enum JobType {
  OnSite = 'On-site',
  Remote = 'Remote',
  Hybrid = 'Hybrid'
}

export enum CompanyTag {
  MNC = 'MNC',
  Unicorn = 'Unicorn',
  Startup = 'Startup',
  LocalGiant = 'Local Giant',
  Govt = 'Govt'
}

export interface JobSource {
  provider: string; // e.g., LinkedIn, Bdjobs
  url: string;
  is_primary: boolean;
}

export interface JobPosting {
  id: string;
  fingerprint: string;
  title: string;
  normalized_title: string;
  company: {
    name: string;
    logo_url?: string;
    tags: CompanyTag[];
  };
  location: {
    city: string;
    area: string;
    type: JobType;
  };
  salary: {
    min: number;
    max: number;
    currency: string;
    is_negotiable: boolean;
  };
  dates: {
    posted: string; // ISO string
  };
  sources: JobSource[];
  description?: string; // Short summary
}

export interface FilterState {
  search: string;
  types: JobType[];
  tags: CompanyTag[];
  minSalary: number;
}
