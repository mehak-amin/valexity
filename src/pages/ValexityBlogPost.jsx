import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { blogPosts } from "../data/blogsData";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  PhoneCall,
  BookOpen,
} from "lucide-react";

export default function ValexityBlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen bg-white text-slate-800 font-montserrat">
        <Navbar />
        <section className="py-24 px-6 md:px-12 lg:px-20 text-center">
          <div className="max-w-7xl mx-auto space-y-5">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
              Article Not Found
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
              The article you requested could not be found. Browse our latest IT, Cyber Security, and Telecom insights below.
            </p>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#af52de] text-white font-bold text-xs shadow-md hover:bg-[#9a35cc] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Blogs</span>
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-montserrat selection:bg-[#af52de] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* ========================================================= */}
      {/* 1. ARTICLE HERO HEADER                                    */}
      {/* ========================================================= */}
      <section className="pt-8 sm:pt-12 pb-8 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-[#faf5ff] to-white border-b border-[#edd5f8]">
        <div className="max-w-7xl mx-auto space-y-6">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#7e22ce] hover:text-[#af52de] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to All Blogs</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                <span className="px-3.5 py-1 rounded-full bg-[#af52de] text-white uppercase tracking-wider text-[10px]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-[#af52de]" />
                  {post.readTime}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-600">{post.publishedLabel}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black font-montserrat text-slate-900 leading-tight">
                {post.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {post.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white px-3 py-1.5 rounded-full border border-[#edd5f8]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#af52de]" />
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl overflow-hidden shadow-xl border-2 border-[#edd5f8] bg-[#170425]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-60 sm:h-72 object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = post.fallbackImage;
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. ARTICLE CONTENT + SIDEBAR                              */}
      {/* ========================================================= */}
      <section className="py-12 sm:py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Article Body (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            {post.sections.map((sec, idx) => (
              <article
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-[#edd5f8] shadow-2xs space-y-3"
              >
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-montserrat">
                  {sec.heading}
                </h2>
                <div className="space-y-3">
                  {sec.body.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-[15px] text-slate-600 leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Right Sidebar (4 Cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-[#170425] via-[#2a0942] to-[#7e22ce] p-6 text-white shadow-xl border border-[#af52de]/30 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#d978fc] bg-white/10 px-3 py-1 rounded-full border border-white/15">
                <BookOpen className="w-3 h-3" />
                Valexity Advisory
              </span>
              <h3 className="text-lg font-extrabold leading-snug">
                Ready to Strengthen Your IT Posture?
              </h3>
              <p className="text-xs text-purple-100/90 leading-relaxed">
                Speak with a Valexity consultant about Managed IT, Cybersecurity assessments, or Cloud protection tailored to your organization.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#7e22ce] hover:bg-[#faf3fd] font-bold text-xs shadow-md transition-all"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="tel:+13123004207"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-xs transition-all"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#d978fc]" />
                  <span>(312) 300-4207</span>
                </a>
              </div>
            </div>

            {otherPosts.length > 0 && (
              <div className="rounded-3xl bg-[#faf3fd]/60 border border-[#edd5f8] p-6 space-y-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  More From Valexity Blogs
                </h4>
                {otherPosts.map((other) => (
                  <Link
                    key={other.slug}
                    to={`/blogs/${other.slug}`}
                    className="block rounded-2xl bg-white p-4 border border-[#edd5f8] hover:border-[#af52de] transition-colors space-y-1.5 group"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#af52de]">
                      {other.category}
                    </span>
                    <p className="text-sm font-extrabold text-slate-900 group-hover:text-[#7e22ce] leading-snug">
                      {other.title}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
}
