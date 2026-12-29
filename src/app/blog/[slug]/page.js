import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { readingTime } from '@/components/BlogList';
import { blogPosts } from '@/data/blogData';

const findPost = (slug) => blogPosts.find((p) => p.slug === slug);

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.summary, alternates: { canonical: `/blog/${slug}` } };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <article className="max-w-3xl mx-auto px-6 pt-36 pb-20">
        <Link href="/blog" className="quick-btn inline-block font-bold">Back to all stories</Link>
        <header className="mt-8 mb-8">
          <h1 className="text-3xl md:text-5xl font-bold font-heading tracking-tight leading-tight text-on-background">{post.title}</h1>
          <p className="mt-4 text-on-surface-variant">{post.summary}</p>
          <p className="mt-3 text-xs font-bold text-primary dark:text-secondary">{readingTime(post)} min read</p>
          <div aria-hidden="true" className="mt-6 h-1 w-24 rounded-full bg-linear-to-r from-[#6366f1] to-[#2dd4bf]" />
        </header>
        <div className="glass-card p-6 md:p-10">
          {post.body.map((paragraph) => (
            <p key={paragraph} className="mb-5 last:mb-0 leading-8 text-on-surface-variant">{paragraph}</p>
          ))}
        </div>
      </article>
      <Footer />
    </main>
  );
}
