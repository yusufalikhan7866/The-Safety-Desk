export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  content: string[];
};

export const blogs: Blog[] = [
  {
    slug: "what-is-risk-assessment",
    title: "What Is a Risk Assessment?",
    excerpt:
      "A practical guide to identifying hazards, evaluating risks, and implementing effective control measures in the workplace.",
    category: "Workplace Safety",
    date: "August 8, 2026",
    readTime: "6 min read",
    image: "/images/blog1.jpg",

    content: [
      "Risk assessment is one of the most important activities in workplace health and safety.",
      "It helps organizations identify hazards before they result in injury, illness, environmental damage, or property loss.",
      "The first step is to identify the hazards associated with the work activity. These may include machinery, electricity, chemicals, working at height, confined spaces, lifting operations, fire, noise, and environmental conditions.",
      "Once hazards are identified, determine who may be harmed and how serious the consequences could be.",
      "Appropriate control measures should then be selected using the hierarchy of controls.",
      "Risk assessments should be reviewed whenever there is a significant change in the workplace, equipment, process, materials, or personnel.",
    ],
  },

  {
    slug: "job-safety-analysis-jsa-guide",
    title: "Job Safety Analysis (JSA): Complete Guide",
    excerpt:
      "Learn how to break a job into steps, identify hazards, and establish effective control measures using a Job Safety Analysis.",
    category: "Risk Management",
    date: "August 8, 2026",
    readTime: "7 min read",
    image: "/images/blog2.jpg",

    content: [
      "A Job Safety Analysis, commonly known as JSA, is a structured method for identifying hazards associated with individual steps of a job.",
      "The process normally begins by selecting the job to be analyzed. High-risk and non-routine activities should receive particular attention.",
      "The job is divided into logical steps. For each step, the team identifies potential hazards and determines appropriate control measures.",
      "A good JSA should involve the people who actually perform the work because their practical experience can reveal hazards that may otherwise be missed.",
      "Before work begins, the JSA should be communicated to everyone involved.",
      "If working conditions change, the JSA should be reviewed and updated.",
    ],
  },

  {
    slug: "effective-toolbox-talk",
    title: "How to Conduct an Effective Toolbox Talk",
    excerpt:
      "Practical tips for delivering short, focused toolbox talks that workers can understand and apply.",
    category: "Safety Training",
    date: "August 8, 2026",
    readTime: "5 min read",
    image: "/images/blog3.jpg",

    content: [
      "A toolbox talk is a short safety discussion normally conducted before work begins or before a specific task starts.",
      "The best toolbox talks are simple, relevant, and focused on the actual hazards workers may encounter during the day's activities.",
      "Topics can include PPE, working at height, lifting operations, electrical safety, housekeeping, heat stress, chemical handling, and emergency procedures.",
      "Encourage workers to participate by asking questions and discussing examples from their own experience.",
      "Record attendance and important discussion points.",
      "A toolbox talk should create understanding and awareness rather than becoming only a routine signature exercise.",
    ],
  },

  {
    slug: "near-miss-reporting",
    title: "Near Miss Reporting: Why It Matters",
    excerpt:
      "Discover how effective near-miss reporting can help organizations prevent serious incidents before they happen.",
    category: "Incident Prevention",
    date: "August 8, 2026",
    readTime: "6 min read",
    image: "/images/blog4.jpg",

    content: [
      "A near miss is an unplanned event that did not result in injury, illness, environmental damage, or property loss but had the potential to do so.",
      "Near misses provide organizations with valuable warning signs.",
      "Workers should be encouraged to report near misses without fear of blame or punishment.",
      "After a near miss is reported, the organization should investigate the underlying causes and implement appropriate corrective actions.",
      "Near-miss data can also be reviewed for trends.",
      "Repeated reports involving the same hazard may indicate that existing controls are not effective.",
    ],
  },

  {
    slug: "incident-investigation-guide",
    title: "Incident Investigation: Step-by-Step Guide",
    excerpt:
      "Understand the essential steps involved in conducting an effective workplace incident investigation.",
    category: "Incident Investigation",
    date: "August 8, 2026",
    readTime: "8 min read",
    image: "/images/blog5.jpg",

    content: [
      "Incident investigation is a systematic process used to understand what happened, why it happened, and how similar events can be prevented.",
      "The investigation should begin as soon as reasonably possible.",
      "The scene should be secured and important evidence preserved.",
      "Investigators should collect information through photographs, documents, interviews, equipment records, procedures, permits, and other relevant evidence.",
      "The investigation should go beyond identifying the immediate cause.",
      "Root causes and underlying organizational factors should also be examined.",
      "Corrective actions should address the identified causes and be assigned to responsible persons with appropriate completion dates.",
    ],
  },

  {
    slug: "hierarchy-of-controls",
    title: "Hierarchy of Controls in Workplace Safety",
    excerpt:
      "Learn the five levels of the hierarchy of controls and how they can be used to reduce workplace risk.",
    category: "Safety Management",
    date: "August 8, 2026",
    readTime: "6 min read",
    image: "/images/blog6.jpg",

    content: [
      "The hierarchy of controls is a fundamental principle used to select effective methods for controlling workplace hazards.",
      "The preferred approach is elimination, where the hazard is completely removed from the workplace or process.",
      "If elimination is not possible, substitution involves replacing the hazard with a safer alternative.",
      "Engineering controls isolate people from hazards.",
      "Administrative controls change the way people work through procedures, training, scheduling, or supervision.",
      "Personal protective equipment is the final level of the hierarchy.",
      "PPE is important, but it should not be relied upon as the only control when stronger measures are reasonably practicable.",
    ],
  },
];

export function getBlogBySlug(slug: string) {
  return blogs.find((blog) => blog.slug === slug);
}