import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { blogPosts } from "../data/blogsData";
import {
  BookOpen,
  Search,
  Clock,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Server,
  PhoneCall,
} from "lucide-react";

// Curved Underline in #af52de
const PurpleCurvedUnderline = ({ className = "" }) => (
  <svg
    className={`absolute left-0 bottom-[-10px] sm:bottom-[-13px] w-full h-[12px] sm:h-[15px] overflow-visible pointer-events-none ${className}`}
    viewBox="0 0 250 60"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="valexityAf52deCurveBlogs" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7e22ce" />
        <stop offset="50%" stopColor="#af52de" />
        <stop offset="100%" stopColor="#d978fc" />
      </linearGradient>
    </defs>
    <path
      d="M0,50 Q125,0 250,50"
      stroke="url(#valexityAf52deCurveBlogs)"
      strokeWidth="14"
      fill="transparent"
      strokeLinecap="round"
    />
  </svg>
);

export default function ValexityBlogs() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const categories = ["All", "Cyber Security", "Managed IT"];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCat =
      selectedCategory === "All" || post.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. SPLIT BLOGS HERO SECTION                               */}
      {/* ========================================================= */}
      <section className="relative px-6 md:px-12 lg:px-20 overflow-hidden bg-gradient-to-br from-[#faf5ff] via-[#fcfaff] to-[#ede9fe]/80 border-b border-[#edd5f8]">
        {/* Ambient Radial Glows */}
        <div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#af52de]/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-0 right-0 w-[440px] h-[440px] rounded-full bg-[#d978fc]/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
          {/* LEFT CONTENT (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6 space-y-5 text-center lg:text-left"
          >
            <div className="inline-flex items-center justify-center lg:justify-start gap-3">
              <div className="inline-flex items-center gap-2 bg-[#f3e8ff] border border-[#d8b4fe]/70 text-[#7e22ce] px-4 py-1.5 rounded-full text-xs font-bold shadow-2xs">
                <BookOpen className="w-3.5 h-3.5 text-[#9333ea]" />
                <span>Valexity Knowledge Hub</span>
              </div>
              <span className="w-10 h-[2px] bg-[#af52de] rounded-full hidden sm:inline-block" />
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black font-montserrat tracking-tight leading-[1.14] text-[#2a0942]">
              Insights in IT, Telecom,
              <br />
              and{" "}
              <span className="relative inline-block mt-1">
                <span className="bg-gradient-to-r from-[#7e22ce] via-[#af52de] to-[#9d3ee0] bg-clip-text text-transparent">
                  Digital Solutions
                </span>
                <PurpleCurvedUnderline />
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-slate-600 font-montserrat font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 pt-2">
              From security strategies to telecom solutions, Valexity shares
              knowledge that helps organizations adapt and thrive in today’s
              digital world.
            </p>

            {/* Quick Category Pills */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#af52de] text-white shadow-md shadow-[#af52de]/30"
                      : "bg-white border border-[#edd5f8] text-slate-700 hover:border-[#af52de] hover:text-[#7e22ce]"
                  }`}
                >
                  {cat === "All" ? "All Insights" : cat}
                </button>
              ))}
            </div>
          </motion.div>

          {/* RIGHT BANNER VISUAL (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            <div
              className="hidden sm:block absolute -inset-3 rounded-[36px] border border-[#af52de]/25 rotate-1 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative rounded-[28px] overflow-hidden shadow-2xl border-2 border-[#edd5f8] bg-[#170425]">
              <img
                src="https://www.valexity.com/assets/blogsBanner.png"
                alt="Insights in IT, Telecom, and Digital Solutions"
                className="w-full h-[250px] sm:h-[310px] lg:h-[340px] object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=85";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#170425]/55 via-transparent to-[#af52de]/20 pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto z-10 inline-flex items-center gap-2.5 bg-[#170425]/80 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2.5 text-white text-xs">
                <Sparkles className="w-4 h-4 text-[#d978fc] shrink-0" />
                <span>
                  Curated guides across <strong>Cybersecurity, Cloud &amp; Telecom</strong>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. SEARCH BAR & BLOG POSTS GRID                           */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-18 px-6 md:px-12 lg:px-20 bg-white relative">
        <div className="max-w-7xl mx-auto">
          {/* Header & Search Control */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#af52de]">
                Editorial Library
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat text-slate-900 mt-1">
                Latest{" "}
                <span className="text-[#af52de]">Articles</span>
              </h2>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#af52de] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search IT, security, cloud..."
                aria-label="Search blog articles"
                className="w-full pl-11 pr-4 py-3 rounded-full border border-[#edd5f8] bg-[#faf3fd]/40 focus:bg-white focus:border-[#af52de] focus:outline-none focus:ring-2 focus:ring-[#af52de]/20 text-xs sm:text-sm transition-all"
              />
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-3xl border border-[#edd5f8] bg-[#faf3fd]/50 p-12 text-center space-y-3">
              <p className="text-base font-bold text-slate-800">
                No matching articles found.
              </p>
              <p className="text-xs sm:text-sm text-slate-500">
                Try clearing your filter or search query to view all Valexity insights.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-2 px-5 py-2.5 rounded-full bg-[#af52de] text-white text-xs font-bold cursor-pointer hover:bg-[#9a35cc] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {filteredPosts.map((post, idx) => (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group bg-white rounded-[28px] border-2 border-[#edd5f8] hover:border-[#af52de] shadow-[0_10px_30px_-12px_rgba(175,82,222,0.16)] hover:shadow-[0_22px_48px_-12px_rgba(175,82,222,0.28)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Thumbnail Image */}
                    <Link
                      to={`/blogs/${post.slug}`}
                      className="block relative h-56 sm:h-64 w-full overflow-hidden bg-[#170425]"
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = post.fallbackImage;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#170425]/70 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#170425]/85 backdrop-blur-md text-[#e9d5ff] border border-white/20">
                          {post.category === "Cyber Security" ? (
                            <ShieldCheck className="w-3 h-3 text-[#d978fc]" />
                          ) : (
                            <Server className="w-3 h-3 text-[#d978fc]" />
                          )}
                          {post.category}
                        </span>
                      </div>
                    </Link>

                    {/* Content Body */}
                    <div className="p-6 sm:p-8 space-y-3">
                      <div className="flex items-center gap-3 text-[11px] font-bold text-[#af52de] uppercase tracking-wider">
                        <span>{post.publishedLabel}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Clock className="w-3.5 h-3.5 text-[#af52de]" />
                          {post.readTime}
                        </span>
                      </div>

                      <Link to={`/blogs/${post.slug}`} className="block">
                        <h3 className="text-xl sm:text-2xl font-black font-montserrat text-slate-900 group-hover:text-[#7e22ce] transition-colors leading-snug">
                          {post.title}
                        </h3>
                      </Link>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                    <Link
                      to={`/blogs/${post.slug}`}
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full border border-[#af52de] text-[#af52de] group-hover:bg-gradient-to-r group-hover:from-[#9d3ee0] group-hover:via-[#af52de] group-hover:to-[#7e22ce] group-hover:text-white group-hover:border-transparent font-bold text-xs sm:text-sm transition-all duration-300"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. BOTTOM CTA BANNER                                      */}
      {/* ========================================================= */}
      <section className="pb-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-8 sm:p-12 text-white shadow-2xl border border-[#af52de]/30 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#af52de]/25 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#d978fc]/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl text-center md:text-left space-y-3">
              <span className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#d978fc] bg-white/10 px-3.5 py-1 rounded-full border border-white/15">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Talk With Valexity Experts</span>
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-montserrat leading-tight">
                Want tailored security, cloud, or IT risk guidance?
              </h3>
              <p className="text-purple-100/85 text-sm sm:text-base font-montserrat">
                Reach out to our engineers to review your IT controls, cyber insurance readiness, or cloud modernization roadmap.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 shrink-0">
              <Link
                to="/contact"
                className="px-7 py-3.5 rounded-full bg-[#af52de] hover:bg-[#9a35cc] text-white font-bold text-sm shadow-lg shadow-[#af52de]/40 transition-all flex items-center gap-2 group"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="tel:+13123004207"
                className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm backdrop-blur-md transition-all inline-flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-[#d978fc]" />
                <span>(312) 300-4207</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
