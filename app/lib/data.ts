export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
  date: string;
};

export const blogs: Blog[] = [
  {
    slug: "what-is-risk-assessment",
    title: "What Is a Risk Assessment?",
    excerpt:
      "A practical guide to identifying hazards, evaluating risks, and implementing effective control measures in the workplace.",
    category: "Workplace Safety",
    readTime: "6 min read",
    image: "/images/blog1.jpg",
    date: "August 8, 2026",
  },

  {
    slug: "job-safety-analysis-jsa-complete-guide",
    title: "Job Safety Analysis (JSA): Complete Guide",
    excerpt:
      "Learn how to break a job into steps, identify hazards, and establish safe procedures using Job Safety Analysis.",
    category: "Risk Management",
    readTime: "7 min read",
    image: "/images/blog2.jpg",
    date: "August 8, 2026",
  },

  {
    slug: "how-to-conduct-effective-toolbox-talk",
    title: "How to Conduct an Effective Toolbox Talk",
    excerpt:
      "Practical tips for delivering short, focused toolbox talks that workers can understand and apply.",
    category: "Safety Training",
    readTime: "5 min read",
    image: "/images/blog3.jpg",
    date: "August 8, 2026",
  },

  {
    slug: "near-miss-reporting-why-it-matters",
    title: "Near Miss Reporting: Why It Matters",
    excerpt:
      "Discover how effective near-miss reporting can help organizations prevent serious incidents before they happen.",
    category: "Incident Prevention",
    readTime: "6 min read",
    image: "/images/blog4.jpg",
    date: "August 8, 2026",
  },

  {
    slug: "incident-investigation-step-by-step-guide",
    title: "Incident Investigation: Step-by-Step Guide",
    excerpt:
      "Understand the essential steps involved in conducting an effective workplace incident investigation.",
    category: "Incident Investigation",
    readTime: "8 min read",
    image: "/images/blog5.jpg",
    date: "August 8, 2026",
  },

  {
    slug: "hierarchy-of-controls-workplace-safety",
    title: "Hierarchy of Controls in Workplace Safety",
    excerpt:
      "Learn the five levels of the hierarchy of controls and how they can be used to reduce workplace risk.",
    category: "Safety Management",
    readTime: "6 min read",
    image: "/images/blog6.jpg",
    date: "August 8, 2026",
  },
];

export function getBlogBySlug(slug: string) {
  return blogs.find((blog) => blog.slug === slug);
}