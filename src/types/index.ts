export interface ServiceCard {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
  metric: string;
}

export interface CaseStudy {
  client: string;
  industry: string;
  challenge: string;
  result: string;
  metrics: { label: string; value: string }[];
}
