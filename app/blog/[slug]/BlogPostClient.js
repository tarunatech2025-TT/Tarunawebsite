'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { resolveMediaUrl } from '@/lib/apiClient';
import { useBlogPostQuery } from '@/lib/useSiteData';
import BlogContentRenderer from '@/components/BlogContentRenderer';

export default function BlogPostClient() {
  const params = useParams();
  const slug = params?.slug;
  const { data, isLoading } = useBlogPostQuery(slug);
  const post = data?.post;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080818] py-32 site-container">
        <div className="glass-card rounded-3xl h-96 animate-pulse border border-white/10" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#080818] text-white flex items-center justify-center px-6">
        <div className="glass-card rounded-2xl p-8 text-center max-w-md border border-white/10">
          <h1 className="text-xl font-bold mb-2">Article Not Found</h1>
          <p className="text-sm text-gray-400 mb-6">This blog post may have been moved or unpublished.</p>
          <Link href="/blog" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 text-sm font-semibold">
            <ArrowLeft size={15} /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-[#080818] text-white py-20 lg:py-28">
      <div className="site-container max-w-3xl mx-auto space-y-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-semibold text-purple-300 hover:text-white">
          <ArrowLeft size={14} /> All Articles
        </Link>

        <div className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-xs font-semibold text-purple-200">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black leading-tight">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
            <span className="inline-flex items-center gap-1.5">
              <User size={13} className="text-purple-400" /> {post.authorName}
              {post.authorRole ? ` · ${post.authorRole}` : ''}
            </span>
            {post.publishedAt && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={13} className="text-pink-400" />{' '}
                {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            )}
            {post.readTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} className="text-cyan-400" /> {post.readTime}
              </span>
            )}
          </div>
        </div>

        {post.coverImageUrl && (
          <div className="rounded-3xl overflow-hidden border border-white/10 max-h-[420px]">
            <img src={resolveMediaUrl(post.coverImageUrl)} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}

        <BlogContentRenderer content={post.content} />
      </div>
    </article>
  );
}
