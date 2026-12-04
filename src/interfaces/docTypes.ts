export type Blog = {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  dateModified?: string;
  picture: string;
  pictureAlt?: string;
  time: string;
  description: string;
  content: string;
  llm?: string;
  faq?: Array<{ q: string; a: string }>;
  schemaType?: "BlogPosting" | "TechArticle";
};

export type Portfolio = {
  slug: string;
  title: string;
  type: string;
  date: string;
  categories: string[];
  link: string;
  picture: string;
  url: string;
  extra: string;
  description: string;
  content: string;
  llm?: string;
  relatedServices?: string[];
};

export type Service = {
  category?: "engineering" | "design" | "marketing";
  slug: string;
  title: string;
  seoTitle?: string;
  draft?: boolean;
  market?: "cyprus" | "uk" | "australia";
  parentService?: string;
  relatedServices?: string[];
  type: string;
  date: string;
  picture: string;
  time: string;
  description: string;
  content: string;
  llm?: string;
  faq?: Array<{ q: string; a: string }>;
  serviceType?: string;
  areaServed?: string;
  relatedPortfolio?: string[];
  portfolioContext?: string;
};

export type Member = {
  slug: string;
  name: string;
  email?: string;
  title: string;
  subtitle: string;
  type: string;
  date: string;
  picture: string;
  time: string;
  description: string;
  content: string;
  llm?: string;
};
