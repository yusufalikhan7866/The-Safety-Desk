import groq from "groq";

/* ==========================================
   BLOGS
========================================== */

export const BLOGS_QUERY = groq`
*[_type=="blog"] | order(publishedAt desc){
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  author,
  category,
  readingTime,
  featured,
  publishedAt
}
`;

export const BLOG_QUERY = groq`
*[_type=="blog" && slug.current==$slug][0]{
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  author,
  category,
  readingTime,
  featured,
  publishedAt,
  body
}
`;

export const RELATED_BLOGS_QUERY = groq`
*[
  _type=="blog" &&
  category==$category &&
  slug.current!=$slug
] | order(publishedAt desc)[0...3]{
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  category,
  publishedAt
}
`;

/* ==========================================
   INCIDENTS
========================================== */

export const INCIDENTS_QUERY = groq`
*[_type=="incident"] | order(publishedAt desc){
  _id,
  title,
  slug,
  summary,
  severity,
  industry,
  incidentType,
  location,
  incidentDate,
  image,
  featured,
  publishedAt
}
`;

export const INCIDENT_QUERY = groq`
*[_type=="incident" && slug.current==$slug][0]{
  _id,
  title,
  slug,
  summary,
  severity,
  industry,
  incidentType,
  location,
  incidentDate,
  image,
  rootCause,
  correctiveActions,
  lessonsLearned,
  references,
  featured,
  publishedAt
}
`;

export const RELATED_INCIDENTS_QUERY = groq`
*[
  _type=="incident" &&
  industry==$industry &&
  slug.current!=$slug
]
| order(publishedAt desc)[0...3]{
  _id,
  title,
  slug,
  image,
  severity,
  incidentDate
}
`;

/* ==========================================
   RESOURCES
========================================== */

export const RESOURCES_QUERY = groq`
*[_type=="resource"] | order(publishedAt desc){
  _id,
  title,
  slug,
  description,
  category,
  thumbnail,
  downloadFile,
  featured,
  publishedAt
}
`;

export const RESOURCE_QUERY = groq`
*[_type=="resource" && slug.current==$slug][0]{
  _id,
  title,
  slug,
  description,
  category,
  thumbnail,
  downloadFile,
  featured,
  publishedAt
}
`;

/* ==========================================
   VIDEOS
========================================== */

export const VIDEOS_QUERY = groq`
*[_type=="video"] | order(publishedAt desc){
  _id,
  title,
  youtubeUrl,
  thumbnail,
  description,
  featured,
  publishedAt
}
`;

/* ==========================================
   ENVIRONMENT
========================================== */

export const ENVIRONMENT_QUERY = groq`
*[_type=="environment"] | order(publishedAt desc){
  _id,
  title,
  slug,
  image,
  excerpt,
  body,
  category,
  featured,
  publishedAt
}
`;

export const ENVIRONMENT_SINGLE_QUERY = groq`
*[_type=="environment" && slug.current==$slug][0]{
  _id,
  title,
  slug,
  image,
 excerpt,
  body,
  category,
  featured,
  publishedAt
}
`;