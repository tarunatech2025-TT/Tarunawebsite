'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar, Clock, Search } from 'lucide-react';
import { resolveMediaUrl } from '@/lib/apiClient';
import { useBlogQuery } from '@/lib/useSiteData';

function formatDate(d) {
  if (!d) return '';
  try {
    return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return '';
  }
}

export default function BlogClient() {
  const { data, isLoading } = useBlogQuery();
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const settings = data?.settings || {};
  const posts = data?.posts || [];

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchSearch =
        !q ||
        `${p.title} ${p.excerpt} ${p.category} ${p.authorName} ${(p.tags || []).join(' ')}`
          .toLowerCase()
          .includes(q);
      return matchCat && matchSearch;
    });
  }, [posts, category, search]);

  return (
    <div className="min-h-screen bg-[#080818] text-white">
      <section className="relative py-24 lg:py-32 overflow-hidden bg-[#04040f]">
        {settings.blogHeroBgVideoUrl ? (
          <video
            src={resolveMediaUrl(settings.blogHeroBgVideoUrl)}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-b from-[#04040f]/75 via-[#080818]/75 to-[#080818]" />

        <div className="relative z-10 site-container text-center max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-purple-500/30 text-xs font-semibold text-purple-300 mb-6">
              <BookOpen size={13} className="text-pink-400" />
              {settings.blogHeroBadge || 'ENGINEERING & TECH INSIGHTS'}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-5">
              {settings.blogHeroTitle || 'Taruna Tech'}{' '}
              <span className="text-gradient">{settings.blogHeroTitleHighlight || 'Journal & Blog'}</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
              {settings.blogHeroSubtitle ||
                'Deep dives into custom ERP architecture, AI automation, mobile engineering, and digital growth.'}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 site-container">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  category === cat
                    ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg shadow-purple-900/30'
                    : 'glass-card text-gray-300 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-400"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass-card rounded-2xl h-80 animate-pulse border border-white/10" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center border border-white/10">
            <p className="text-gray-400 text-sm">No articles found.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-purple-400/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full"
                >
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-900/40 to-indigo-900/20 flex items-center justify-center">
                    {post.coverImageUrl ? (
                      <img
                        src={resolveMediaUrl(post.coverImageUrl)}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <BookOpen size={36} className="text-white/30" />
                    )}
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-purple-200">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={12} /> {formatDate(post.publishedAt)}
                        </span>
                        {post.readTime && (
                          <span className="inline-flex items-center gap-1">
                            <Clock size={12} /> {post.readTime}
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-400 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                      <span>{post.authorName}</span>
                      <ArrowRight size={15} className="text-purple-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
