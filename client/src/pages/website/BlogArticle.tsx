/**
 * Blog Article Page – Premium Layout
 * Features: Reading progress, TOC, markdown parser, sidebar, author box,
 *           share buttons, related posts, FAQ accordion, SEO structured data
 */
import { useState, useEffect, useMemo } from "react";
import { Link, useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar, Clock, ArrowRight, ArrowUp, Phone, Star, Shield,
  BookOpen, CheckCircle2, ChevronDown, Share2, Facebook, Linkedin,
  Copy, Check, X, Mail, Tag, Info,
  Lightbulb, Zap, Award, Play, MessageCircle, ArrowLeft
} from "lucide-react";
import Layout, { C } from "@/components/Layout";
import SEO, { breadcrumbSchema } from "@/components/SEO";
import { COMPANY, ASSETS } from "../../../../shared/company";

// ── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(d: Date | string | null | undefined) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" });
}

function parseTags(tagsStr: string | null | undefined): string[] {
  return tagsStr ? tagsStr.split(",").map((t) => t.trim()).filter(Boolean) : [];
}

function estimateReadingTime(content: string): number {
  const words = content.replace(/<[^>]*>/g, "").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

// ── Content Block Types ─────────────────────────────────────────────────────

type ContentBlock =
  | { type: "html"; html: string }
  | { type: "youtube"; videoId: string; title: string }
  | { type: "image"; src: string; alt: string; isFirst?: boolean }
  | { type: "cta_placeholder" }
  | { type: "faq"; items: { question: string; answer: string }[] }
  | { type: "profi_tipp"; text: string }
  | { type: "key_takeaway"; items: string[] };

// ── Markdown Parser (Block-Grouping Approach) ───────────────────────────────

function convertInlineMarkdown(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-link">$1</a>');
}

function parseTableBlock(tableLines: string[]): string {
  // Filter out separator lines (|---|---|---| etc)
  const dataLines = tableLines.filter(l => !/^\|?[\s-:|]+\|?$/.test(l.replace(/\|/g, '|')));
  if (dataLines.length === 0) return '';

  // Split each line into cells
  const rows = dataLines.map(line =>
    line.replace(/^\|\s*/, '').replace(/\s*\|$/, '').split('|').map(cell => cell.trim())
  );

  if (rows.length === 0) return '';

  let html = '<table>';
  // First row is header
  html += '<thead><tr>';
  rows[0].forEach(cell => {
    html += `<th>${convertInlineMarkdown(cell)}</th>`;
  });
  html += '</tr></thead>';

  // Remaining rows are body
  if (rows.length > 1) {
    html += '<tbody>';
    for (let i = 1; i < rows.length; i++) {
      html += '<tr>';
      rows[i].forEach(cell => {
        html += `<td>${convertInlineMarkdown(cell)}</td>`;
      });
      html += '</tr>';
    }
    html += '</tbody>';
  }
  html += '</table>';
  return html;
}

function parseTldrBlock(blockquoteLines: string[]): string {
  // Combine all lines, strip > prefix
  const contentLines = blockquoteLines.map(l => l.replace(/^>\s?/, ''));
  // Check if it's a TLDR block
  const firstContent = contentLines.join(' ').trim();
  const isTldr = /^\*\*TL;DR:?\*\*/.test(firstContent) || /^TL;DR/i.test(firstContent);

  if (isTldr) {
    // Extract content after TL;DR label
    let items: string[] = [];
    let inList = false;
    for (const line of contentLines) {
      const trimmed = line.trim();
      if (!trimmed || /^\*\*TL;DR:?\*\*\s*$/.test(trimmed)) continue;
      if (/^[-*]\s/.test(trimmed)) {
        inList = true;
        items.push(trimmed.replace(/^[-*]\s/, ''));
      } else if (inList) {
        // Continuation of previous item
        if (items.length > 0) {
          items[items.length - 1] += ' ' + trimmed;
        }
      } else {
        // Non-list TLDR content
        const cleaned = trimmed.replace(/^\*\*TL;DR:?\*\*:?\s*/, '');
        if (cleaned) items.push(cleaned);
      }
    }

    let html = '<div class="tldr-box"><span class="tldr-label">TL;DR</span>';
    if (items.length > 1 || (items.length === 1 && inList)) {
      html += '<ul>';
      items.forEach(item => {
        html += `<li>${convertInlineMarkdown(item)}</li>`;
      });
      html += '</ul>';
    } else if (items.length === 1) {
      html += `<p>${convertInlineMarkdown(items[0])}</p>`;
    }
    html += '</div>';
    return html;
  }

  // Regular blockquote
  const content = contentLines.filter(l => l.trim()).map(l => `<p>${convertInlineMarkdown(l.trim())}</p>`).join('');
  return `<blockquote>${content}</blockquote>`;
}

function parseMarkdownToBlocks(markdown: string): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  const lines = markdown.split("\n");
  let htmlBuffer = "";
  let paragraphCount = 0;
  let ctaInserted = false;
  let inFaq = false;
  let faqItems: { question: string; answer: string }[] = [];
  let currentFaqQ = "";
  let currentFaqA = "";
  let skipToc = false;
  let inRecommendation = false;
  let recommendationLinks: string[] = [];

  function flushHtml() {
    if (htmlBuffer.trim()) {
      blocks.push({ type: "html", html: htmlBuffer });
      htmlBuffer = "";
    }
  }

  function flushFaq() {
    if (currentFaqQ) {
      faqItems.push({ question: currentFaqQ, answer: currentFaqA.trim() });
      currentFaqQ = "";
      currentFaqA = "";
    }
    if (faqItems.length > 0) {
      flushHtml();
      blocks.push({ type: "faq", items: [...faqItems] });
      faqItems = [];
    }
    inFaq = false;
  }

  function flushRecommendation() {
    if (recommendationLinks.length > 0) {
      let html = '<div class="recommendation-links"><h2>Empfehlung</h2><ul>';
      recommendationLinks.forEach(link => {
        html += `<li>${convertInlineMarkdown(link)}</li>`;
      });
      html += '</ul></div>';
      htmlBuffer += html;
      recommendationLinks = [];
    }
    inRecommendation = false;
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Skip HTML comments (jsonld etc)
    if (line.trim().startsWith('<!--')) {
      // Skip until end of comment
      if (!line.includes('-->')) {
        while (i + 1 < lines.length && !lines[i + 1].includes('-->')) { i++; }
        i++; // skip the closing line
      }
      continue;
    }

    // Skip TOC sections
    if (/^##?\s*Inhaltsverzeichnis/i.test(line)) { skipToc = true; continue; }
    if (skipToc) {
      if (/^##?\s/.test(line) && !/Inhaltsverzeichnis/i.test(line)) { skipToc = false; }
      else continue;
    }

    // Recommendation section detection
    if (/^##\s*Empfehlung/i.test(line)) {
      if (inFaq) flushFaq();
      inRecommendation = true;
      continue;
    }

    if (inRecommendation) {
      if (/^##\s/.test(line) && !/Empfehlung/i.test(line)) {
        flushRecommendation();
        // fall through to process this line
      } else if (/^[-*]\s/.test(line)) {
        recommendationLinks.push(line.replace(/^[-*]\s/, ''));
        continue;
      } else if (line.trim() === '') {
        continue;
      } else {
        recommendationLinks.push(line.trim());
        continue;
      }
    }

    // FAQ detection
    if (/^##\s*H[aä]ufig gestellte Fragen/i.test(line) || /^##\s*FAQ/i.test(line)) {
      flushHtml();
      inFaq = true;
      continue;
    }

    if (inFaq) {
      if (/^###\s/.test(line)) {
        if (currentFaqQ) faqItems.push({ question: currentFaqQ, answer: currentFaqA.trim() });
        currentFaqQ = line.replace(/^###\s*/, "").replace(/\*\*/g, "");
        currentFaqA = "";
        continue;
      }
      if (/^##\s/.test(line) && !/FAQ/i.test(line)) {
        flushFaq();
        // fall through to process this line normally
      } else {
        currentFaqA += line + "\n";
        continue;
      }
    }

    // YouTube embed
    const ytMatch = line.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
    if (ytMatch && !line.startsWith('[') && !line.startsWith('!')) {
      flushHtml();
      blocks.push({ type: "youtube", videoId: ytMatch[1], title: "Video" });
      continue;
    }

    // Image (standalone on its own line)
    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      flushHtml();
      blocks.push({ type: "image", src: imgMatch[2], alt: imgMatch[1], isFirst: blocks.filter(b => b.type === "image").length === 0 });
      continue;
    }

    // Profi-Tipp blockquote (special styled)
    if (/^>\s*\*\*(?:💡\s*)?Profi-Tipp/i.test(line)) {
      flushHtml();
      let tippText = line.replace(/^>\s*\*\*[^*]+\*\*:?\s*/, "");
      while (i + 1 < lines.length && lines[i + 1].startsWith(">")) {
        i++;
        tippText += " " + lines[i].replace(/^>\s*/, "");
      }
      blocks.push({ type: "profi_tipp", text: tippText.trim() });
      continue;
    }

    // Key Takeaway blockquote
    if (line.startsWith("> **Wichtige Erkenntnisse") || line.startsWith("> **🔑")) {
      flushHtml();
      const items: string[] = [];
      while (i + 1 < lines.length && lines[i + 1].startsWith(">")) {
        i++;
        const cleaned = lines[i].replace(/^>\s*[-•]\s*/, "").replace(/^>\s*/, "").trim();
        if (cleaned) items.push(cleaned);
      }
      blocks.push({ type: "key_takeaway", items });
      continue;
    }

    // Blockquote block (group consecutive > lines)
    if (line.startsWith(">")) {
      const blockquoteLines: string[] = [line];
      while (i + 1 < lines.length && (lines[i + 1].startsWith(">") || lines[i + 1].trim() === '')) {
        i++;
        if (lines[i].trim() === '' && (i + 1 >= lines.length || !lines[i + 1].startsWith(">"))) break;
        if (lines[i].startsWith(">")) blockquoteLines.push(lines[i]);
      }
      htmlBuffer += parseTldrBlock(blockquoteLines) + '\n';
      continue;
    }

    // Horizontal rule (*** or --- or ___)
    if (/^(\*{3,}|-{3,}|_{3,})$/.test(line.trim())) {
      htmlBuffer += `<hr />\n`;
      continue;
    }

    // Table block (group consecutive | lines)
    if (line.trim().startsWith('|') || (line.includes('|') && /^\s*\|/.test(line))) {
      const tableLines: string[] = [line];
      while (i + 1 < lines.length && (lines[i + 1].trim().startsWith('|') || /^\|?[\s-:|]+\|$/.test(lines[i + 1].trim()))) {
        i++;
        tableLines.push(lines[i]);
      }
      htmlBuffer += parseTableBlock(tableLines) + '\n';
      continue;
    }

    // H1 heading (strip first H1 as it's used in the page title, render subsequent ones)
    if (line.startsWith("# ") && !line.startsWith("## ")) {
      // Skip the first H1 (it's the article title shown in the header)
      if (blocks.length === 0 && !htmlBuffer.trim()) continue;
      const text = line.replace(/^# /, "").replace(/\*\*/g, "");
      htmlBuffer += `<h1>${convertInlineMarkdown(text)}</h1>\n`;
      continue;
    }

    // H2 heading → add ID for TOC
    if (line.startsWith("## ")) {
      if (inFaq) flushFaq();
      const text = line.replace(/^## /, "").replace(/\*\*/g, "");
      const id = text.toLowerCase().replace(/[^a-z0-9äöüß\s]/g, "").replace(/\s+/g, "-");
      flushHtml();
      htmlBuffer += `<h2 id="${id}" class="scroll-mt-24">${convertInlineMarkdown(text)}</h2>\n`;
      continue;
    }

    // H3 heading
    if (line.startsWith("### ") && !inFaq) {
      const text = line.replace(/^### /, "").replace(/\*\*/g, "");
      htmlBuffer += `<h3>${convertInlineMarkdown(text)}</h3>\n`;
      continue;
    }

    // Unordered list (group consecutive - or * items)
    if (/^[-*]\s/.test(line)) {
      const listItems: string[] = [line.replace(/^[-*]\s/, '')];
      while (i + 1 < lines.length && /^[-*]\s/.test(lines[i + 1])) {
        i++;
        listItems.push(lines[i].replace(/^[-*]\s/, ''));
      }
      htmlBuffer += '<ul>';
      listItems.forEach(item => {
        htmlBuffer += `<li>${convertInlineMarkdown(item)}</li>`;
      });
      htmlBuffer += '</ul>\n';
      continue;
    }

    // Ordered list (group consecutive numbered items)
    if (/^\d+\.\s/.test(line)) {
      const listItems: string[] = [line.replace(/^\d+\.\s/, '')];
      while (i + 1 < lines.length && /^\d+\.\s/.test(lines[i + 1])) {
        i++;
        listItems.push(lines[i].replace(/^\d+\.\s/, ''));
      }
      htmlBuffer += '<ol>';
      listItems.forEach(item => {
        htmlBuffer += `<li>${convertInlineMarkdown(item)}</li>`;
      });
      htmlBuffer += '</ol>\n';
      continue;
    }

    // Empty line – skip
    if (!line.trim()) continue;

    // Detect bold-only lines as H3 subheadings (e.g., **Bestattungsvorsorgevertrag mit Treuhandkonto**)
    const boldOnlyMatch = line.match(/^\*\*([^*]+)\*\*\s*$/);
    if (boldOnlyMatch) {
      const text = boldOnlyMatch[1].trim();
      // Only treat as H3 if it looks like a heading (not too long, not a Profi-Tipp)
      if (text.length > 3 && text.length < 120 && !/^Profi-Tipp/i.test(text)) {
        htmlBuffer += `<h3>${convertInlineMarkdown(text)}</h3>\n`;
        continue;
      }
    }

    // Detect Profi-Tipp without blockquote prefix (standalone bold label + italic text)
    if (/^\*\*(?:💡\s*)?Profi-Tipp:?\*\*/.test(line)) {
      let tippText = line.replace(/^\*\*[^*]+\*\*:?\s*/, "");
      // Remove surrounding italics if present
      tippText = tippText.replace(/^\*(.*)\*$/, '$1').replace(/^_(.*)_$/, '$1');
      // Collect continuation lines (next non-empty lines that don't start a new block)
      while (i + 1 < lines.length && lines[i + 1].trim() && !/^[#>|\-*\d]/.test(lines[i + 1]) && !/^\*\*/.test(lines[i + 1])) {
        i++;
        let cont = lines[i].trim();
        cont = cont.replace(/^\*(.*)\*$/, '$1').replace(/^_(.*)_$/, '$1');
        tippText += " " + cont;
      }
      flushHtml();
      blocks.push({ type: "profi_tipp", text: tippText.trim() });
      continue;
    }

    // Paragraph (default)
    htmlBuffer += `<p>${convertInlineMarkdown(line)}</p>\n`;
    paragraphCount++;

    // Insert CTA after 3rd paragraph
    if (paragraphCount === 3 && !ctaInserted) {
      flushHtml();
      blocks.push({ type: "cta_placeholder" });
      ctaInserted = true;
    }
  }

  if (inFaq) flushFaq();
  if (inRecommendation) flushRecommendation();
  flushHtml();
  return blocks;
}

// ── ReadingProgressBar ──────────────────────────────────────────────────────

function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-1.5" style={{ background: "rgba(240,235,227,0.8)" }}>
      <motion.div className="h-full shadow-sm" style={{ width: `${progress}%`, background: `linear-gradient(to right, ${C.gold}, ${C.goldLight})` }}
        transition={{ duration: 0.1 }} />
      {progress > 5 && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="absolute right-4 top-2 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg"
          style={{ background: C.navy }}>
          {Math.round(progress)}%
        </motion.div>
      )}
    </div>
  );
}

// ── BackToTop ───────────────────────────────────────────────────────────────

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-5 z-50 w-12 h-12 text-white rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl transition-all duration-300 group"
          style={{ background: C.navy }}>
          <ArrowUp size={18} className="group-hover:-translate-y-0.5 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ── StickyMobileArticleCTA ──────────────────────────────────────────────────

function StickyMobileArticleCTA() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <motion.div initial={{ y: 100 }} animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 lg:hidden backdrop-blur-md border-t px-4 py-3 flex gap-3 shadow-2xl"
      style={{ background: "rgba(255,255,255,0.95)", borderColor: "#E8E4DE" }}>
      <a href={`tel:${COMPANY.phoneTel}`}
        className="flex-1 flex items-center justify-center gap-2 text-white font-semibold text-sm py-3 rounded-full"
        style={{ background: C.navy }}>
        <Phone size={14} /> Anrufen
      </a>
      <Link href="/kontakt"
        className="flex-1 flex items-center justify-center gap-2 text-white font-semibold text-sm py-3 rounded-full"
        style={{ background: C.gold }}>
        Kontakt
      </Link>
    </motion.div>
  );
}

// ── TableOfContents ─────────────────────────────────────────────────────────

function TableOfContents({ content }: { content: string }) {
  const [activeId, setActiveId] = useState("");
  const [readSections, setReadSections] = useState<Set<string>>(new Set());

  const headings = useMemo(() => content.split("\n")
    .filter(line => line.startsWith("## "))
    .filter(line => !/Inhaltsverzeichnis/i.test(line))
    .map(line => ({
      text: line.replace(/^## /, "").replace(/\*\*/g, ""),
      id: line.replace(/^## /, "").replace(/\*\*/g, "").toLowerCase().replace(/[^a-z0-9äöüß\s]/g, "").replace(/\s+/g, "-"),
    })), [content]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
          setReadSections(prev => { const next = new Set(Array.from(prev)); next.add(entry.target.id); return next; });
        }
      });
    }, { rootMargin: "-20% 0% -70% 0%", threshold: 0 });
    headings.forEach(h => { const el = document.getElementById(h.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [content, headings]);

  const progressPct = headings.length > 0 ? (readSections.size / headings.length) * 100 : 0;

  if (headings.length < 2) return null;

  return (
    <div className="rounded-2xl p-5 mb-6 border shadow-sm" style={{ background: `linear-gradient(135deg, ${C.warmWhite}, rgba(221,170,42,0.05))`, borderColor: "#E8E4DE" }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BookOpen size={14} style={{ color: C.gold }} />
          <h3 className="font-bold text-sm" style={{ color: C.navy }}>Inhaltsverzeichnis</h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: "#E8E4DE" }}>
            <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(to right, ${C.gold}, ${C.goldLight})` }}
              animate={{ width: `${progressPct}%` }} />
          </div>
          <span className="text-[10px] font-semibold" style={{ color: C.stoneLight }}>{readSections.size}/{headings.length}</span>
        </div>
      </div>
      <ol className="space-y-1.5">
        {headings.map((h, i) => {
          const isRead = readSections.has(h.id);
          const isActive = activeId === h.id;
          return (
            <li key={i} className="flex gap-2 items-start">
              <span className="shrink-0 mt-0.5" style={{ color: isRead ? C.green : isActive ? C.gold : C.stoneLight }}>
                {isRead ? <CheckCircle2 size={14} /> : <span className="w-3.5 h-3.5 rounded-full border-2 inline-block" style={{ borderColor: "currentColor" }} />}
              </span>
              <a href={`#${h.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" }); }}
                className="text-sm leading-snug transition-all"
                style={{ color: isActive ? C.gold : isRead ? C.stone : C.stoneDark, fontWeight: isActive ? 600 : 400 }}>
                {h.text}
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// ── SidebarCTACard ──────────────────────────────────────────────────────────

function SidebarCTACard() {
  return (
    <div className="rounded-2xl overflow-hidden shadow-xl mb-6 group hover:shadow-2xl transition-shadow duration-500">
      <div className="p-6 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${C.navy}, #1a2940, ${C.navyLight})` }}>
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" style={{ background: "rgba(221,170,42,0.1)" }} />
        <div className="relative">
          <img src={ASSETS.logoHeartPng} alt="Vogt Bestattungen" className="h-6 brightness-0 invert mb-4" />
          <h3 className="text-lg font-bold leading-tight mb-2">Persönliche Beratung</h3>
          <p className="text-white/60 text-xs mb-4">Einfühlsam, individuell und rund um die Uhr erreichbar.</p>
          <a href={`tel:${COMPANY.phoneTel}`}
            className="block w-full text-center font-bold py-3 rounded-full text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ background: C.gold, color: C.white }}>
            <Phone size={14} className="inline mr-2" />{COMPANY.phone}
          </a>
          <Link href="/kontakt"
            className="block w-full text-center font-semibold py-2.5 rounded-full text-sm mt-2 border transition-colors hover:bg-white/10"
            style={{ borderColor: "rgba(255,255,255,0.2)", color: C.white }}>
            Kontakt aufnehmen
          </Link>
          <div className="flex items-center justify-center gap-1 mt-3">
            <span className="text-white/50 text-xs">Bewertung</span>
            <span className="text-white text-xs font-semibold ml-1">5,0</span>
            {[1,2,3,4,5].map(s => <Star key={s} size={11} style={{ fill: "#FBBC04", color: "#FBBC04" }} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── SidebarRecentPosts ──────────────────────────────────────────────────────

function SidebarRecentPosts({ currentSlug }: { currentSlug: string }) {
  const { data } = trpc.blog.getLatest.useQuery({ limit: 5 });
  const posts = (data ?? []).filter((p: any) => p.slug !== currentSlug).slice(0, 4);

  if (posts.length === 0) return null;

  return (
    <div className="rounded-2xl p-5 mb-6 border" style={{ background: C.white, borderColor: "#E8E4DE" }}>
      <h3 className="font-bold text-sm mb-4 flex items-center gap-2" style={{ color: C.navy }}>
        <Sparkles size={14} style={{ color: C.gold }} /> Neueste Beiträge
      </h3>
      <div className="space-y-3">
        {posts.map((p: any) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="flex gap-3 group">
            {p.imageUrl && (
              <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0">
                <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold line-clamp-2 group-hover:opacity-80 transition-colors" style={{ color: C.navy }}>{p.title}</p>
              <p className="text-[10px] mt-1 flex items-center gap-1" style={{ color: C.stoneLight }}>
                <Calendar size={9} />{formatDate(p.publishedAt)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ── SidebarContact ──────────────────────────────────────────────────────────

function SidebarContact() {
  return (
    <div className="rounded-2xl p-5 border" style={{ background: C.white, borderColor: "#E8E4DE" }}>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 shadow-md" style={{ borderColor: "rgba(221,170,42,0.3)" }}>
          <img src={ASSETS.leonieHQ400w} alt={COMPANY.ceo} className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="font-bold text-sm" style={{ color: C.navy }}>{COMPANY.ceo}</p>
          <p className="text-[10px]" style={{ color: C.stone }}>Bestatterin & Trauerbegleiterin</p>
        </div>
      </div>
      <p className="text-xs leading-relaxed mb-3" style={{ color: C.stone }}>
        Bei Fragen bin ich jederzeit für Sie da – persönlich und einfühlsam.
      </p>
      <a href={`tel:${COMPANY.phoneTel}`} className="flex items-center gap-2 text-xs font-semibold" style={{ color: C.gold }}>
        <Phone size={12} /> {COMPANY.phone}
      </a>
    </div>
  );
}

// ── InContentCTA ────────────────────────────────────────────────────────────

function InContentCTA() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="my-8 rounded-2xl overflow-hidden shadow-lg border" style={{ borderColor: "rgba(221,170,42,0.2)" }}>
      <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5" style={{ background: C.warmWhite }}>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg"
          style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})` }}>
          <Shield size={24} className="text-white" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-lg mb-1" style={{ color: C.navy }}>Persönliche Beratung gewünscht?</p>
          <p className="text-sm" style={{ color: C.stone }}>Leonie Vogt berät Sie <strong>einfühlsam und unverbindlich</strong> – 24/7 erreichbar.</p>
        </div>
        <Link href="/kontakt"
          className="shrink-0 text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-all flex items-center gap-2 hover:scale-105 active:scale-95 shadow-lg"
          style={{ background: C.gold }}>
          Kontakt <ArrowRight size={14} />
        </Link>
      </div>
    </motion.div>
  );
}

// ── ShareButtons ────────────────────────────────────────────────────────────

function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";

  return (
    <div className="flex flex-wrap items-center gap-2.5 py-6 border-t border-b my-8" style={{ borderColor: "#E8E4DE" }}>
      <span className="text-sm font-medium shrink-0 mr-1 flex items-center gap-1.5" style={{ color: C.stone }}>
        <Share2 size={14} /> Teilen:
      </span>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-1.5 bg-[#1877F2] text-white text-xs font-medium px-3.5 py-2 rounded-full hover:opacity-90 hover:scale-105 transition-all">
        <Facebook size={12} /> Facebook
      </a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-1.5 bg-[#0A66C2] text-white text-xs font-medium px-3.5 py-2 rounded-full hover:opacity-90 hover:scale-105 transition-all">
        <Linkedin size={12} /> LinkedIn
      </a>
      <a href={`https://wa.me/?text=${encodeURIComponent(title + " " + url)}`} target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-1.5 bg-[#25D366] text-white text-xs font-medium px-3.5 py-2 rounded-full hover:opacity-90 hover:scale-105 transition-all">
        <MessageCircle size={12} /> WhatsApp
      </a>
      <a href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`}
        className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-full hover:scale-105 transition-all"
        style={{ background: C.cream, color: C.stone }}>
        <Mail size={12} /> E-Mail
      </a>
      <button onClick={() => { navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
        className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-full hover:scale-105 transition-all"
        style={{ background: C.cream, color: C.stone }}>
        {copied ? <><Check size={12} style={{ color: C.green }} /> Kopiert!</> : <><Copy size={12} /> Link kopieren</>}
      </button>
    </div>
  );
}

// ── AuthorBox ───────────────────────────────────────────────────────────────

function AuthorBox() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="border rounded-2xl p-6 sm:p-8 mt-10 flex flex-col sm:flex-row gap-5 hover:shadow-lg transition-all duration-300"
      style={{ borderColor: "#E8E4DE" }}>
      <div className="shrink-0">
        <div className="w-20 h-20 rounded-full overflow-hidden border-4 mx-auto sm:mx-0 shadow-lg" style={{ borderColor: "rgba(221,170,42,0.2)" }}>
          <img src={ASSETS.leonieHQ400w} alt={COMPANY.ceo} className="w-full h-full object-cover" />
        </div>
      </div>
      <div className="flex-1">
        <p className="font-bold text-lg" style={{ color: C.navy }}>{COMPANY.ceo}</p>
        <p className="text-xs" style={{ color: C.stone }}>Bestatterin & zertifizierte Trauerbegleiterin, {COMPANY.name}</p>
        <p className="text-sm leading-relaxed mb-4 mt-2" style={{ color: C.stone }}>
          Leonie Vogt begleitet Familien in der Region Kirchheim unter Teck mit Herz und Einfühlungsvermögen. Als zertifizierte Trauerbegleiterin liegt ihr besonders die persönliche Betreuung am Herzen.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link href="/blog" className="text-xs border px-3 py-1.5 rounded-full transition-colors" style={{ borderColor: "#E8E4DE", color: C.stone }}>
            Alle Beiträge
          </Link>
          <Link href="/kontakt" className="text-xs text-white px-3 py-1.5 rounded-full" style={{ background: C.gold }}>
            Kontaktieren
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

// ── FAQAccordion ────────────────────────────────────────────────────────────

function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="my-8 rounded-2xl border overflow-hidden shadow-sm" style={{ borderColor: "#E8E4DE" }}>
      <div className="p-5 text-white" style={{ background: `linear-gradient(to right, ${C.navy}, #1a2940)` }}>
        <div className="flex items-center gap-2">
          <Info size={18} />
          <h3 className="font-bold text-base">Häufig gestellte Fragen</h3>
        </div>
      </div>
      <div className="divide-y" style={{ borderColor: "#F0EBE3" }}>
        {items.map((item, idx) => (
          <div key={idx} style={{ background: C.white }}>
            <button onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
              <span className="font-semibold text-sm pr-4" style={{ color: C.navy }}>{item.question}</span>
              <motion.div animate={{ rotate: openIndex === idx ? 180 : 0 }}>
                <ChevronDown size={18} style={{ color: C.stoneLight }} />
              </motion.div>
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                  <div className="px-5 pb-5 text-sm leading-relaxed" style={{ color: C.stone }}>{item.answer}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ── YouTubeEmbed ────────────────────────────────────────────────────────────

function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <motion.div className="my-8 rounded-2xl overflow-hidden shadow-lg border bg-black" style={{ borderColor: "#E8E4DE" }}>
      {playing ? (
        <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
          <iframe className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen title={title} />
        </div>
      ) : (
        <div className="relative cursor-pointer group" style={{ paddingBottom: "56.25%" }} onClick={() => setPlaying(true)}>
          <img src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt={title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
              <Play size={28} className="text-white ml-1" fill="white" />
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

// ── ProfiTipp ───────────────────────────────────────────────────────────────

function ProfiTipp({ text }: { text: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="my-8 rounded-2xl overflow-hidden shadow-md border" style={{ borderColor: "rgba(45,106,79,0.2)" }}>
      <div className="p-5 sm:p-6" style={{ background: `linear-gradient(to right, rgba(45,106,79,0.08), rgba(82,183,136,0.05))` }}>
        <div className="flex gap-4">
          <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
            style={{ background: `linear-gradient(135deg, ${C.green}, ${C.greenLight})` }}>
            <Lightbulb size={18} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5" style={{ color: C.green }}>
              <Zap size={10} /> Profi-Tipp
            </p>
            <p className="text-sm leading-relaxed" style={{ color: C.stoneDark }}>{text}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── KeyTakeaway ─────────────────────────────────────────────────────────────

function KeyTakeaway({ items }: { items: string[] }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="my-8 rounded-2xl overflow-hidden shadow-lg">
      <div className="p-5 text-white" style={{ background: `linear-gradient(to right, ${C.navy}, #1a2940)` }}>
        <div className="flex items-center gap-2">
          <Award size={18} />
          <h3 className="font-bold text-base">Wichtige Erkenntnisse</h3>
        </div>
      </div>
      <div className="border border-t-0 rounded-b-2xl p-5 space-y-3" style={{ background: C.white, borderColor: "#E8E4DE" }}>
        {items.map((item, i) => (
          <div key={i} className="flex gap-3 items-start">
            <div className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5" style={{ background: "rgba(221,170,42,0.1)" }}>
              <CheckCircle2 size={14} style={{ color: C.gold }} />
            </div>
            <p className="text-sm leading-relaxed" style={{ color: C.stoneDark }}>{item}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ── ImageLightbox ───────────────────────────────────────────────────────────

function ImageLightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4 cursor-pointer"
      onClick={onClose}>
      <button className="absolute top-4 right-4 text-white/80 hover:text-white z-10"><X size={28} /></button>
      <img src={src} alt={alt} className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" onClick={(e) => e.stopPropagation()} />
    </motion.div>
  );
}

// ── RelatedPostsSection ─────────────────────────────────────────────────────

function RelatedPostsSection({ currentSlug }: { currentSlug: string }) {
  const { data } = trpc.blog.getLatest.useQuery({ limit: 5 });
  const posts = (data ?? []).filter((p: any) => p.slug !== currentSlug).slice(0, 4);

  if (posts.length === 0) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-14">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold" style={{ color: C.navy }}>Weitere Beiträge</h2>
        <Link href="/blog" className="text-sm font-medium flex items-center gap-1" style={{ color: C.gold }}>
          Alle Artikel <ArrowRight size={13} />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {posts.map((p: any, idx: number) => (
          <motion.div key={p.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}>
            <Link href={`/blog/${p.slug}`}
              className="group border rounded-2xl overflow-hidden hover:shadow-xl transition-all block"
              style={{ background: C.white, borderColor: "#E8E4DE" }}>
              {p.imageUrl && (
                <div className="h-40 overflow-hidden">
                  <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="p-5">
                <p className="font-semibold text-sm line-clamp-2 mb-2 group-hover:opacity-80 transition-colors" style={{ color: C.navy }}>{p.title}</p>
                <div className="flex items-center gap-3 text-xs" style={{ color: C.stoneLight }}>
                  <span className="flex items-center gap-1"><Calendar size={11} />{formatDate(p.publishedAt)}</span>
                  {p.readingTime && <span className="flex items-center gap-1"><Clock size={11} />{p.readingTime} Min.</span>}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ── ArticleBody ─────────────────────────────────────────────────────────────

function ArticleBody({ content }: { content: string }) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const blocks = useMemo(() => parseMarkdownToBlocks(content), [content]);

  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "html":
            return <div key={i} className="prose-vogt" dangerouslySetInnerHTML={{ __html: block.html }} />;
          case "youtube":
            return <YouTubeEmbed key={i} videoId={block.videoId} title={block.title} />;
          case "image":
            return (
              <motion.figure key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="my-8 cursor-pointer" onClick={() => setLightboxSrc(block.src)}>
                <div className="rounded-2xl overflow-hidden shadow-lg border" style={{ borderColor: "#E8E4DE" }}>
                  <img src={block.src} alt={block.alt} className="w-full h-auto hover:scale-[1.02] transition-transform duration-500" loading="lazy" />
                </div>
                {block.alt && <figcaption className="text-center text-xs mt-2" style={{ color: C.stoneLight }}>{block.alt}</figcaption>}
              </motion.figure>
            );
          case "cta_placeholder":
            return <InContentCTA key={i} />;
          case "faq":
            return <FAQAccordion key={i} items={block.items} />;
          case "profi_tipp":
            return <ProfiTipp key={i} text={block.text} />;
          case "key_takeaway":
            return <KeyTakeaway key={i} items={block.items} />;
          default:
            return null;
        }
      })}
      <AnimatePresence>
        {lightboxSrc && <ImageLightbox src={lightboxSrc} alt="" onClose={() => setLightboxSrc(null)} />}
      </AnimatePresence>
    </>
  );
}

// ── Sparkles icon (for sidebar) ─────────────────────────────────────────────
function Sparkles(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" />
    </svg>
  );
}

// ── Main Blog Article Page ──────────────────────────────────────────────────

export default function BlogArticle() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug ?? "";

  const { data: post, isLoading, error } = trpc.blog.getBySlug.useQuery({ slug }, { enabled: !!slug });

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center" style={{ background: C.warmWhite }}>
          <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: C.gold }} />
        </div>
      </Layout>
    );
  }

  if (error || !post) {
    return (
      <Layout>
        <SEO title="Artikel nicht gefunden | Vogt Bestattungen" description="Der angeforderte Artikel wurde nicht gefunden." canonical={`/blog/${slug}`} noindex />
        <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: C.warmWhite }}>
          <BookOpen size={48} className="mb-4" style={{ color: C.stoneLight }} />
          <h1 className="text-2xl font-bold mb-2" style={{ color: C.navy }}>Artikel nicht gefunden</h1>
          <p className="text-sm mb-6" style={{ color: C.stone }}>Dieser Beitrag existiert nicht oder wurde entfernt.</p>
          <Link href="/blog" className="text-sm font-medium text-white px-6 py-2.5 rounded-full" style={{ background: C.gold }}>
            Zurück zum Blog
          </Link>
        </div>
      </Layout>
    );
  }

  const readingTime = post.readingTime ?? estimateReadingTime(post.content);
  const tags = parseTags(post.tags);

  const seoSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt ?? "",
      "image": post.imageUrl ?? "",
      "datePublished": post.publishedAt ? new Date(post.publishedAt).toISOString() : "",
      "dateModified": post.updatedAt ? new Date(post.updatedAt).toISOString() : "",
      "author": { "@type": "Person", "name": post.author ?? COMPANY.ceo },
      "publisher": { "@type": "Organization", "name": COMPANY.name, "logo": { "@type": "ImageObject", "url": ASSETS.logoPng } },
      "wordCount": post.content.split(/\s+/).length,
      "mainEntityOfPage": { "@type": "WebPage", "@id": `https://www.vogtbestattung.de/blog/${slug}` },
    },
    breadcrumbSchema([
      { name: "Startseite", url: "/" },
      { name: "Blog", url: "/blog" },
      { name: post.title, url: `/blog/${slug}` },
    ]),
  ];

  return (
    <Layout>
      <SEO
        title={`${post.title} | Vogt Bestattungen Blog`}
        description={post.excerpt ?? post.title}
        canonical={`/blog/${slug}`}
        ogType="article"
        ogImage={post.imageUrl ?? undefined}
        jsonLd={seoSchemas}
      />
      <ReadingProgressBar />

      {/* ── Article Header ─────────────────────────────────────────── */}
      <header className="pt-8 pb-6 px-4 border-b" style={{ background: `linear-gradient(to bottom, ${C.warmWhite}, ${C.white})`, borderColor: "#E8E4DE" }}>
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs mb-5 flex-wrap" style={{ color: C.stoneLight }}>
            <Link href="/" className="hover:underline" style={{ color: C.stone }}>Startseite</Link>
            <ChevronDown size={10} className="-rotate-90" />
            <Link href="/blog" className="hover:underline" style={{ color: C.stone }}>Blog</Link>
            <ChevronDown size={10} className="-rotate-90" />
            <span className="line-clamp-1" style={{ color: C.gold }}>{post.title}</span>
          </nav>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {tags.map(tag => (
                <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`}
                  className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1"
                  style={{ background: "rgba(221,170,42,0.1)", color: C.gold }}>
                  <Tag size={9} />{tag}
                </Link>
              ))}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight mb-4" style={{ color: C.navy }}>
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: C.stoneLight }}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full overflow-hidden border" style={{ borderColor: "#E8E4DE" }}>
                <img src={ASSETS.leonieHQ400w} alt={COMPANY.ceo} className="w-full h-full object-cover" />
              </div>
              <span className="font-medium" style={{ color: C.navy }}>{post.author ?? COMPANY.ceo}</span>
            </div>
            <span className="flex items-center gap-1"><Calendar size={12} />{formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1"><Clock size={12} />{readingTime} Min. Lesezeit</span>
          </div>
        </div>
      </header>

      {/* ── Hero Image ─────────────────────────────────────────────── */}
      {post.imageUrl && (
        <div className="max-w-5xl mx-auto px-4 -mt-2 mb-4">
          <div className="rounded-2xl overflow-hidden shadow-xl" style={{ aspectRatio: "21/9" }}>
            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
          </div>
        </div>
      )}

      {/* ── Main Content Area ──────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          {/* Article Body */}
          <article>
            {/* Excerpt / TL;DR */}
            {post.excerpt && (
              <div className="rounded-2xl p-6 mb-8 border" style={{ background: C.warmWhite, borderColor: "#E8E4DE" }}>
                <p className="text-sm font-medium italic leading-relaxed" style={{ color: C.stoneDark }}>
                  <strong style={{ color: C.navy }}>Zusammenfassung:</strong> {post.excerpt}
                </p>
              </div>
            )}

            <ArticleBody content={post.content} />
            <ShareButtons title={post.title} />
            <AuthorBox />
            <RelatedPostsSection currentSlug={slug} />
          </article>

          {/* Sticky Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-6 space-y-0">
              <TableOfContents content={post.content} />
              <SidebarCTACard />
              <SidebarRecentPosts currentSlug={slug} />
              <SidebarContact />
            </div>
          </aside>
        </div>
      </div>

      {/* ── Bottom CTA Section ─────────────────────────────────────── */}
      <section className="text-white py-16 px-4 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${C.navy}, #1a2940)` }}>
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-64 h-64 rounded-full blur-3xl" style={{ background: "rgba(221,170,42,0.08)" }} />
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <div className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center shadow-lg"
            style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})` }}>
            <Shield size={24} className="text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Haben Sie Fragen?</h2>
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
        </div>
      </section>

      <BackToTop />
      <StickyMobileArticleCTA />
    </Layout>
  );
}
