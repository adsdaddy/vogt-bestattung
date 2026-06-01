/**
 * Blog Overview Page – Premium Layout
 * Features: Hero with search, featured post, tag filter, card grid, pagination, CTA
 */
import { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar, Clock, ArrowRight, Search, ChevronRight,
  ChevronLeft, BookOpen, X, Sparkles, Filter, Star, Phone, Shield
} from "lucide-react";
import Layout, { C } from "@/components/Layout";
import SEO, { breadcrumbSchema, localBusinessSchema } from "@/components/SEO";
import { COMPANY, ASSETS } from "../../../../shared/company";

const ALL_TAG = "Alle";
const POSTS_PER_PAGE = 12;

// ── Helpers ─────────────────────────────────────────────────────────────────

function parseTags(tagsStr: string | null | undefined): string[] {
  return tagsStr ? tagsStr.split(",").map((t) => t.trim()).filter(Boolean) : [];
}

function formatDate(d: Date | string | null | undefined) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("de-DE", { day: "2-digit", month: "short", year: "numeric" });
}

// ── AnimatedCounter ─────────────────────────────────────────────────────────

function AnimatedCounter({ value, label }: { value: number; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const end = value;
        const duration = 1200;
        const step = Math.max(1, Math.floor(end / (duration / 16)));
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(start);
        }, 16);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl font-bold" style={{ color: C.gold }}>{count}+</div>
      <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>{label}</div>
    </div>
  );
}

// ── BlogCard ────────────────────────────────────────────────────────────────

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  imageUrl: string | null;
  tags: string | null;
  author: string;
  readingTime: number | null;
  isPublished: number;
  publishedAt: Date | string | null;
  createdAt: Date | string | null;
  updatedAt: Date | string | null;
}

function BlogCard({ post, index, onTagClick }: { post: BlogPost; index: number; onTagClick: (tag: string) => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group rounded-2xl border overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
      style={{ background: C.white, borderColor: "#E8E4DE" }}
    >
      <Link href={`/blog/${post.slug}`} className="block">
        {post.imageUrl ? (
          <div className="h-52 overflow-hidden shrink-0 relative">
            <img src={post.imageUrl} alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {post.readingTime && (
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm" style={{ color: C.stone }}>
                <Clock size={10} /> {post.readingTime} Min.
              </div>
            )}
          </div>
        ) : (
          <div className="h-52 flex items-center justify-center shrink-0 relative" style={{ background: `linear-gradient(135deg, ${C.navy}, ${C.navyLight})` }}>
            <BookOpen size={40} className="text-white/20" />
          </div>
        )}
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {parseTags(post.tags).slice(0, 2).map((tag) => (
            <button key={tag} onClick={(e) => { e.preventDefault(); onTagClick(tag); }}
              className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full transition-colors"
              style={{ background: "rgba(221,170,42,0.1)", color: C.gold }}>
              {tag}
            </button>
          ))}
        </div>
        <Link href={`/blog/${post.slug}`} className="block flex-1">
          <h2 className="font-bold text-base mb-2 leading-snug group-hover:opacity-80 transition-colors line-clamp-2" style={{ color: C.navy }}>
            {post.title}
          </h2>
          <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: C.stone }}>{post.excerpt}</p>
        </Link>
        <div className="flex items-center justify-between text-xs pt-3 border-t mt-auto" style={{ borderColor: "#F0EBE3", color: C.stoneLight }}>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full overflow-hidden border" style={{ borderColor: "#E8E4DE" }}>
              <img src={ASSETS.leonieHQ400w} alt={COMPANY.ceo} className="w-full h-full object-cover" />
            </div>
            <span className="flex items-center gap-1"><Calendar size={10} />{formatDate(post.publishedAt)}</span>
          </div>
          <Link href={`/blog/${post.slug}`}
            className="flex items-center gap-1 font-semibold hover:gap-2 transition-all text-xs" style={{ color: C.gold }}>
            Lesen <ArrowRight size={11} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

// ── FeaturedPostCard ────────────────────────────────────────────────────────

function FeaturedPostCard({ post }: { post: BlogPost }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Link href={`/blog/${post.slug}`}>
        <div className="group grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-2xl overflow-hidden border hover:shadow-2xl transition-all duration-500 cursor-pointer"
          style={{ background: C.white, borderColor: "#E8E4DE" }}>
          {post.imageUrl && (
            <div className="lg:col-span-2 h-64 lg:h-auto overflow-hidden relative">
              <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 left-4 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg"
                style={{ background: C.gold }}>
                <Sparkles size={10} /> Empfohlen
              </div>
            </div>
          )}
          <div className="lg:col-span-3 p-8 lg:p-10 flex flex-col justify-center">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {parseTags(post.tags).slice(0, 3).map((tag) => (
                <span key={tag} className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(221,170,42,0.1)", color: C.gold }}>
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold mb-3 leading-tight group-hover:opacity-80 transition-colors" style={{ color: C.navy }}>
              {post.title}
            </h2>
            <p className="leading-relaxed mb-5 line-clamp-3" style={{ color: C.stone }}>{post.excerpt}</p>
            <div className="flex items-center gap-4 text-xs" style={{ color: C.stoneLight }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full overflow-hidden border" style={{ borderColor: "#E8E4DE" }}>
                  <img src={ASSETS.leonieHQ400w} alt={COMPANY.ceo} className="w-full h-full object-cover" />
                </div>
                <span className="font-medium" style={{ color: C.navy }}>{post.author}</span>
              </div>
              <span className="flex items-center gap-1"><Calendar size={11} />{formatDate(post.publishedAt)}</span>
              {post.readingTime && <span className="flex items-center gap-1"><Clock size={11} />{post.readingTime} Min. Lesezeit</span>}
            </div>
            <div className="mt-5 flex items-center gap-2 font-semibold text-sm group-hover:gap-3 transition-all" style={{ color: C.gold }}>
              Jetzt lesen <ArrowRight size={14} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ── Main Blog Overview ──────────────────────────────────────────────────────

export default function Blog() {
  const [page, setPage] = useState(1);
  const [activeTag, setActiveTag] = useState(ALL_TAG);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const { data, isLoading } = trpc.blog.getAll.useQuery({
    page,
    limit: POSTS_PER_PAGE,
    tag: activeTag === ALL_TAG ? undefined : activeTag,
    search: searchQuery || undefined,
  });

  const { data: allTagsData } = trpc.blog.getAllTags.useQuery();
  const tags = useMemo(() => [ALL_TAG, ...(allTagsData ?? [])], [allTagsData]);

  const posts = (data?.posts ?? []) as BlogPost[];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;

  const isFirstPageNoFilter = page === 1 && activeTag === ALL_TAG && !searchQuery;
  const featuredPost = isFirstPageNoFilter && posts.length > 0 ? posts[0] : null;
  const gridPosts = featuredPost ? posts.slice(1) : posts;

  function handleTagChange(tag: string) {
    setActiveTag(tag);
    setPage(1);
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setSearchQuery(searchInput.trim());
    setPage(1);
    setActiveTag(ALL_TAG);
  }

  function clearSearch() {
    setSearchInput("");
    setSearchQuery("");
    setPage(1);
  }

  // Pagination logic
  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const maxVisible = 7;
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      let start = Math.max(2, page - 1);
      let end = Math.min(totalPages - 1, page + 1);
      if (page <= 3) { start = 2; end = 5; }
      if (page >= totalPages - 2) { start = totalPages - 4; end = totalPages - 1; }
      if (start > 2) pages.push(-1); // ellipsis
      for (let i = start; i <= end; i++) pages.push(i);
      if (end < totalPages - 1) pages.push(-2); // ellipsis
      pages.push(totalPages);
    }
    return pages;
  }, [page, totalPages]);

  const seoSchemas = [
    localBusinessSchema,
    breadcrumbSchema([
      { name: "Startseite", url: "/" },
      { name: "Blog", url: "/blog" },
    ]),
  ];

  return (
    <Layout>
      <SEO
        title="Ratgeber & Blog | Vogt Bestattungen – Dettingen"
        description="Hilfreiche Artikel rund um Bestattung, Trauerbegleitung, Vorsorge und mehr. Expertenwissen von Leonie Vogt, Ihrer Bestatterin mit Herz."
        canonical="/blog"
        keywords="Bestattung Ratgeber, Trauerbegleitung Blog, Bestattungsvorsorge Tipps, Vogt Bestattungen"
        jsonLd={seoSchemas}
      />

      {/* ── Hero Section ─────────────────────────────────────────────── */}
      <section className="text-white py-20 lg:py-24 px-4 relative overflow-hidden" style={{ background: C.navy }}>
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl" style={{ background: "rgba(221,170,42,0.08)" }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full blur-3xl" style={{ background: "rgba(221,170,42,0.04)" }} />
        </div>
        <div className="max-w-6xl mx-auto relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs font-medium tracking-[0.2em] uppercase mb-4 flex items-center gap-2" style={{ color: C.gold }}>
              <BookOpen size={14} /> Ratgeber & Wissen
            </p>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">Blog & Ratgeber</h1>
                <p className="max-w-xl leading-relaxed text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                  Hilfreiche Artikel, Ratgeber und Wissenswertes rund um Bestattung, Trauerbegleitung und Vorsorge – von Leonie Vogt.
                </p>
              </div>
              {total > 0 && (
                <div className="flex gap-8 shrink-0">
                  <AnimatedCounter value={total} label="Artikel" />
                  <div className="w-px" style={{ background: "rgba(255,255,255,0.1)" }} />
                  <AnimatedCounter value={tags.length - 1} label="Themen" />
                </div>
              )}
            </div>
          </motion.div>

          {/* Search bar */}
          <motion.form onSubmit={handleSearch} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="mt-10 relative max-w-2xl">
            <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,255,255,0.4)" }} />
            <input type="text" placeholder="Artikel durchsuchen..." value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-12 pr-32 py-4 text-sm border rounded-full text-white placeholder:text-white/40 focus:outline-none transition-all backdrop-blur-sm"
              style={{ background: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.2)" }} />
            {searchInput && (
              <button type="button" onClick={clearSearch} className="absolute right-24 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                <X size={16} />
              </button>
            )}
            <button type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
              style={{ background: C.gold }}>
              Suchen
            </button>
          </motion.form>
        </div>
      </section>

      {/* ── Content Area ─────────────────────────────────────────────── */}
      <section className="py-14 px-4" style={{ background: C.warmWhite }}>
        <div className="max-w-6xl mx-auto">

          {/* Featured Post */}
          {featuredPost && (
            <div className="mb-12">
              <FeaturedPostCard post={featuredPost} />
            </div>
          )}

          {/* Tag Filter */}
          <div className="flex flex-col gap-5 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-sm" style={{ color: C.stone }}>
                <span className="font-medium" style={{ color: C.navy }}>{total} Artikel</span>
                {activeTag !== ALL_TAG && <span> in „{activeTag}"</span>}
                {searchQuery && <span> für „{searchQuery}"</span>}
              </p>
              <button onClick={() => setShowFilters(!showFilters)}
                className="sm:hidden flex items-center gap-2 text-sm border px-4 py-2 rounded-full"
                style={{ color: C.stone, borderColor: "#E8E4DE" }}>
                <Filter size={14} /> Themen filtern
              </button>
            </div>
            <div className={`flex-wrap gap-2 ${showFilters ? "flex" : "hidden sm:flex"}`}>
              {tags.map((tag) => (
                <button key={tag} onClick={() => handleTagChange(tag)}
                  className="text-xs px-4 py-2 rounded-full font-medium transition-all duration-200"
                  style={activeTag === tag
                    ? { background: C.gold, color: C.white, boxShadow: "0 4px 12px rgba(221,170,42,0.3)", transform: "scale(1.05)" }
                    : { background: C.cream, color: C.stone }
                  }>
                  {tag}
                </button>
              ))}
              {(activeTag !== ALL_TAG || searchQuery) && (
                <button onClick={() => { setActiveTag(ALL_TAG); setSearchQuery(""); setSearchInput(""); setPage(1); }}
                  className="text-xs px-4 py-2 rounded-full font-medium flex items-center gap-1"
                  style={{ color: C.stone, border: `1px solid ${C.stoneLight}` }}>
                  <X size={12} /> Zurücksetzen
                </button>
              )}
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-2xl border overflow-hidden animate-pulse" style={{ borderColor: "#E8E4DE" }}>
                  <div className="h-52" style={{ background: C.cream }} />
                  <div className="p-6 space-y-3">
                    <div className="h-3 rounded-full w-20" style={{ background: C.cream }} />
                    <div className="h-5 rounded-full w-3/4" style={{ background: C.cream }} />
                    <div className="h-3 rounded-full w-full" style={{ background: C.cream }} />
                    <div className="h-3 rounded-full w-2/3" style={{ background: C.cream }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && posts.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-center py-20">
              <BookOpen size={48} className="mx-auto mb-4" style={{ color: C.stoneLight }} />
              <h3 className="text-xl font-bold mb-2" style={{ color: C.navy }}>Keine Artikel gefunden</h3>
              <p className="text-sm mb-6" style={{ color: C.stone }}>
                {searchQuery ? `Keine Ergebnisse für „${searchQuery}".` : "Bald erscheinen hier neue Beiträge."}
              </p>
              {(searchQuery || activeTag !== ALL_TAG) && (
                <button onClick={() => { setActiveTag(ALL_TAG); setSearchQuery(""); setSearchInput(""); setPage(1); }}
                  className="text-sm font-medium px-6 py-2.5 rounded-full text-white" style={{ background: C.gold }}>
                  Alle Artikel anzeigen
                </button>
              )}
            </motion.div>
          )}

          {/* Blog Card Grid */}
          {!isLoading && gridPosts.length > 0 && (
            <AnimatePresence mode="wait">
              <motion.div key={`${page}-${activeTag}-${searchQuery}`}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gridPosts.map((post, index) => (
                  <BlogCard key={post.id} post={post} index={index} onTagClick={handleTagChange} />
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-14">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-full border disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                style={{ borderColor: "#E8E4DE", color: C.stone }}>
                <ChevronLeft size={14} /> Zurück
              </button>
              <div className="flex items-center gap-1">
                {pageNumbers.map((pageNum, idx) =>
                  pageNum < 0 ? (
                    <span key={`ellipsis-${idx}`} className="w-10 h-10 flex items-center justify-center text-sm" style={{ color: C.stoneLight }}>…</span>
                  ) : (
                    <button key={pageNum} onClick={() => setPage(pageNum)}
                      className="w-10 h-10 text-sm font-medium rounded-full transition-all duration-200"
                      style={pageNum === page
                        ? { background: C.gold, color: C.white, boxShadow: "0 4px 12px rgba(221,170,42,0.3)" }
                        : { color: C.stone }
                      }>
                      {pageNum}
                    </button>
                  )
                )}
              </div>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-full border disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                style={{ borderColor: "#E8E4DE", color: C.stone }}>
                Weiter <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────────────────── */}
      <section className="text-white py-16 px-4 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${C.navy}, #1a2940)` }}>
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-64 h-64 rounded-full blur-3xl" style={{ background: "rgba(221,170,42,0.08)" }} />
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <div className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center shadow-lg"
            style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})` }}>
            <Shield size={24} className="text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Persönliche Beratung gewünscht?</h2>
          <p className="text-sm mb-8" style={{ color: "rgba(255,255,255,0.6)" }}>
            Leonie Vogt berät Sie einfühlsam und unverbindlich – 24 Stunden am Tag, 7 Tage die Woche.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${COMPANY.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 font-semibold text-sm px-7 py-3.5 rounded-full transition-all hover:scale-105 active:scale-95"
              style={{ background: C.gold, color: C.white }}>
              <Phone size={16} /> {COMPANY.phone}
            </a>
            <Link href="/kontakt"
              className="inline-flex items-center justify-center gap-2 font-semibold text-sm px-7 py-3.5 rounded-full border transition-all hover:bg-white/10"
              style={{ borderColor: "rgba(255,255,255,0.3)", color: C.white }}>
              Kontakt aufnehmen <ArrowRight size={14} />
            </Link>
          </div>
          <div className="flex items-center justify-center gap-1 mt-6">
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>Bewertung</span>
            <span className="text-xs font-semibold text-white ml-1">5,0</span>
            {[1,2,3,4,5].map(s => <Star key={s} size={11} style={{ fill: "#FBBC04", color: "#FBBC04" }} />)}
            <span className="text-xs ml-1" style={{ color: "rgba(255,255,255,0.5)" }}>(61 Google-Bewertungen)</span>
          </div>
        </div>
      </section>
    </Layout>
  );
}
