import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogList from '@/components/BlogList';

export const metadata = { title: 'Blog', alternates: { canonical: '/blog' } };

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24">
        <BlogList heading="h1" />
      </div>
      <Footer />
    </main>
  );
}
