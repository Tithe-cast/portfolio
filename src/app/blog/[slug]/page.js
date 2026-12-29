import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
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
      <article className="max-w-2xl mx-auto px-6 pt-36 pb-20">
        <Link href="/blog" className="text-primary font-bold hover:underline">Back to blog</Link>
        <h1 className="text-h2 font-heading text-on-background mt-6 mb-8">{post.title}</h1>
        {post.body.map((paragraph) => (
          <p key={paragraph} className="mb-5 text-lg leading-8 text-on-surface-variant">{paragraph}</p>
        ))}
      </article>
      <Footer />
    </main>
  );
}
