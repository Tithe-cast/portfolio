import Link from 'next/link';
import { blogPosts } from '@/data/blogData';

const gradient = 'bg-linear-to-r from-[#6366f1] to-[#2dd4bf]';

export const readingTime = (post) =>
  Math.max(1, Math.ceil(post.body.join(' ').split(/\s+/).length / 200));

export default function BlogList({ heading: Heading = 'h2' }) {
  return (
    <section id="blog" className="max-w-[1280px] mx-auto px-6 py-20">
      <header className="text-center mb-12">
        <Heading className="text-4xl md:text-5xl font-bold text-on-background tracking-tight leading-none font-heading">
          Developer <span className={`${gradient} bg-clip-text text-transparent`}>Stories</span>
        </Heading>
        <p className="text-on-surface-variant text-sm mt-3">Notes from the projects I have worked on</p>
      </header>

      <ul className="flex flex-wrap justify-center gap-6">
        {blogPosts.map((post) => (
          <li key={post.slug} className="w-full md:w-[calc(50%-0.75rem)]">
            <Link
              href={`/blog/${post.slug}`}
              className="glass-card glow-hover group relative flex h-full flex-col overflow-hidden p-7"
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${gradient} origin-left scale-x-25 group-hover:scale-x-100 transition-transform duration-500`} />
              <h3 className="text-xl font-extrabold font-heading text-on-background group-hover:text-primary dark:group-hover:text-secondary transition-colors">
                {post.title}
              </h3>
              <p className="mt-3 mb-6 text-sm leading-relaxed text-on-surface-variant">{post.summary}</p>
              <span className="mt-auto flex justify-between text-xs font-bold">
                <span className="text-on-surface-variant">{readingTime(post)} min read</span>
                <span className="text-primary dark:text-secondary">Read story</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
