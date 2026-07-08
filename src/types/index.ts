export type Feature = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type Testimonial = {
  id: string;
  name: string;
  company: string;
  review: string;
  rating: number;
};

export type PricingPlan = {
  id: string;
  name: string;
  price: string;
  highlighted: boolean;
  features: string[];
};

export type ResourceItem = {
  id: string;
  title: string;
  description: string;
};

export type CompanyValue = {
  id: string;
  title: string;
  description: string;
};
