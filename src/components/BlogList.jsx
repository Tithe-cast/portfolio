import Link from 'next/link';
import { blogPosts } from '@/data/blogData';

export default function BlogList({ heading: Heading = 'h2' }) {
  return (
    <section id="blog" className="max-w-3xl mx-auto px-6 py-20">
      <Heading className="text-h2 font-heading text-on-background mb-8">Stories from my projects</Heading>
      <ul className="border-t border-primary/20">
        {blogPosts.map((post) => (
          <li key={post.slug} className="border-b border-primary/20">
            <Link href={`/blog/${post.slug}`} className="group block py-6">
              <h3 className="text-xl font-bold text-on-background group-hover:text-primary">{post.title}</h3>
              <p className="mt-2 text-on-surface-variant">{post.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
