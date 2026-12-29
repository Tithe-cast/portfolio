import { blogPosts } from "@/data/blogData";

export default function sitemap() {
  const baseUrl = "https://syeda-sima-portfolio.vercel.app";
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...["/blog", ...blogPosts.map((p) => `/blog/${p.slug}`)].map((path) => ({ url: baseUrl + path })),
    // Add more URLs if you have blog pages or projects
  ];
}
