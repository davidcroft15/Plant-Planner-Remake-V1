export interface User {
  id: string;
  email: string;
  password: string;
  role: 'admin';
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface Benefit {
  title: string;
  description: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  limitations: string[];
  ctaText: string;
  ctaLink: string;
  popular: boolean;
}

export interface DetailedFeature {
  title: string;
  description: string;
  image: string;
  benefits: string[];
}

export interface HeroSection {
  headline: string;
  subheading: string;
  ctaText: string;
  ctaLink: string;
}

export interface FeaturesSection {
  title: string;
  items: Feature[];
}

export interface BenefitsSection {
  title: string;
  subtitle: string;
  items: string[];
}

export interface Content {
  homepage: {
    hero: HeroSection;
    features: FeaturesSection;
    benefits: BenefitsSection;
  };
  features: {
    title: string;
    subtitle: string;
    features: DetailedFeature[];
  };
  pricing: {
    title: string;
    subtitle: string;
    tiers: PricingTier[];
  };
  about: {
    title: string;
    mission: string;
    story: string;
    values: Benefit[];
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    phone: string;
    address: string;
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  newsletter?: boolean;
}