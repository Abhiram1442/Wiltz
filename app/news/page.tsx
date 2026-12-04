'use client';

import { useState } from 'react';
import { MOCK_NEWS_ARTICLES, MOCK_VIDEOS } from '@/lib/mock-news';
import { PageHeader } from '@/components/layout/PageHeader';
import { Play, Clock, ArrowRight, Share2, Bookmark, X, Newspaper } from 'lucide-react';
import type { NewsArticle } from '@/types/f1';

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const categories = ['ALL', 'RACE REPORT', 'TECHNICAL', 'FEATURE', 'INTERVIEW', 'BREAKING'];

  const filteredArticles =
    activeCategory === 'ALL'
      ? MOCK_NEWS_ARTICLES
      : MOCK_NEWS_ARTICLES.filter((a) => a.category === activeCategory);

  const featured = MOCK_NEWS_ARTICLES.find((a) => a.featured) || MOCK_NEWS_ARTICLES[0];

  const toggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[var(--w-bg)] text-[var(--w-text)] pb-20">
      <PageHeader
        label="2026 Season Editorial & Newsroom"
        title="Headlines & Analysis"
        description="Real-time dispatches, technical breakdowns, driver interviews, and paddock debriefs."
        icon={Newspaper}
      >
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition shrink-0 border ${
                activeCategory === cat
                  ? 'bg-[var(--w-red)] text-white border-[var(--w-red)]'
                  : 'bg-[var(--w-bg)] text-[var(--w-text-secondary)] border-[var(--w-border)] hover:text-[var(--w-text)] hover:border-[var(--w-border-strong)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12">
        {/* Featured Big Article Card */}
        {activeCategory === 'ALL' && featured && (
          <article
            onClick={() => setSelectedArticle(featured)}
            className="relative rounded-2xl overflow-hidden bg-white border border-[var(--w-border)] shadow-sm hover:shadow-md hover:border-[var(--w-border-strong)] transition-all group cursor-pointer"
          >
            <div className="grid lg:grid-cols-12 min-h-[420px]">
              <div className="lg:col-span-7 relative h-72 lg:h-auto overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.imageUrl}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>

              <div className="lg:col-span-5 p-6 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-[var(--w-red)] text-white">
                      {featured.category}
                    </span>
                    <span className="text-xs text-[var(--w-text-muted)] flex items-center gap-1 font-mono">
                      <Clock size={13} /> {featured.readTime}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--w-text)] leading-[1.04] mb-4 group-hover:text-[var(--w-red)] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-sm text-[var(--w-text-secondary)] leading-relaxed">
                    {featured.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-[var(--w-border)] mt-6">
                  <span className="text-xs font-mono font-semibold text-[var(--w-text)] flex items-center gap-1.5">
                    Read Full Story <ArrowRight size={14} className="text-[var(--w-red)]" />
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => toggleSave(e, featured.id)}
                      className={`p-2 rounded-lg border transition-colors ${
                        savedIds[featured.id]
                          ? 'bg-[var(--w-red)] text-white border-[var(--w-red)]'
                          : 'bg-[var(--w-bg)] text-[var(--w-text-secondary)] border-[var(--w-border)] hover:text-[var(--w-text)]'
                      }`}
                      aria-label="Bookmark article"
                    >
                      <Bookmark size={14} />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 text-[var(--w-text-secondary)] hover:text-[var(--w-text)] rounded-lg bg-[var(--w-bg)] border border-[var(--w-border)]"
                      aria-label="Share article"
                    >
                      <Share2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Supporting News Articles Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[var(--w-text)]">
              {activeCategory === 'ALL' ? 'More Stories & Paddock Reports' : `${activeCategory} Stories`}
            </h2>
            <span className="text-xs font-mono text-[var(--w-text-muted)]">
              {filteredArticles.length} dispatches
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="bg-white border border-[var(--w-border)] rounded-xl overflow-hidden hover:border-[var(--w-border-strong)] hover:shadow-md transition-all duration-200 group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-[var(--w-raised)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-white/95 text-[var(--w-text)] border border-[var(--w-border)] shadow-sm">
                      {article.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="text-[11px] text-[var(--w-text-muted)] font-mono flex items-center gap-1 mb-2">
                      <Clock size={12} /> {article.readTime}
                    </div>
                    <h3 className="font-semibold text-base text-[var(--w-text)] leading-snug group-hover:text-[var(--w-red)] transition-colors mb-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[var(--w-text-secondary)] leading-relaxed line-clamp-2">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[var(--w-border)] bg-[var(--w-bg)]/50 flex items-center justify-between text-xs font-mono font-semibold text-[var(--w-text)]">
                  <span className="flex items-center gap-1.5 group-hover:text-[var(--w-red)] transition-colors">
                    Explore Article <ArrowRight size={12} />
                  </span>
                  <button
                    onClick={(e) => toggleSave(e, article.id)}
                    className={savedIds[article.id] ? 'text-[var(--w-red)]' : 'text-[var(--w-text-muted)] hover:text-[var(--w-text)]'}
                    aria-label="Bookmark"
                  >
                    <Bookmark size={13} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Must-Watch Videos Section */}
        <section className="pt-10 border-t border-[var(--w-border)]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="section-header">Broadcast Hub</div>
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[var(--w-text)]">
                Must-Watch Highlights
              </h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MOCK_VIDEOS.map((video) => (
              <div
                key={video.id}
                className="bg-white border border-[var(--w-border)] rounded-xl overflow-hidden group hover:border-[var(--w-border-strong)] hover:shadow-md transition-all cursor-pointer"
              >
                <div className="relative h-40 overflow-hidden bg-[#111216]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/15 transition-colors">
                    <div className="w-11 h-11 rounded-full bg-[var(--w-red)] text-white flex items-center justify-center shadow-lg">
                      <Play size={17} className="ml-0.5 fill-white" />
                    </div>
                  </div>
                  <span className="absolute bottom-2 right-2 bg-black/85 backdrop-blur px-2 py-0.5 rounded text-[11px] font-mono text-white">
                    {video.duration}
                  </span>
                </div>

                <div className="p-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--w-red)] block mb-1">
                    {video.category}
                  </span>
                  <h4 className="font-semibold text-xs text-[var(--w-text)] leading-snug line-clamp-2 group-hover:text-[var(--w-red)] transition-colors">
                    {video.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Article Reader Drawer */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="max-w-2xl w-full bg-white border border-[var(--w-border-strong)] rounded-2xl overflow-hidden shadow-2xl max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 shrink-0 bg-[#111216]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedArticle.imageUrl}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[var(--w-text)] hover:bg-white shadow"
                aria-label="Close reader"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-[var(--w-red)] text-white">
                  {selectedArticle.category}
                </span>
                <span className="text-xs font-mono text-[var(--w-text-muted)]">
                  {selectedArticle.readTime}
                </span>
              </div>
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[var(--w-text)] leading-tight">
                {selectedArticle.title}
              </h2>
              <p className="text-sm sm:text-base text-[var(--w-text-secondary)] leading-relaxed">
                {selectedArticle.summary}
              </p>
              <p className="text-sm text-[var(--w-text-secondary)] leading-relaxed pt-2 border-t border-[var(--w-border)]">
                With active aerodynamic configurations and 50/50 electric-combustion energy deployment defining every braking zone in 2026, teams continue iterating aero efficiency packages ahead of the final rounds of the championship.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
