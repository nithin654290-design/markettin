"use client";
import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

const blogPosts = [
    {
        id: 1,
        title: "The Future of AI in Digital Marketing: 2026 Trends",
        excerpt: "Discover how generative AI is reshaping personalized customer experiences and automating complex ad strategies.",
        author: "Elena Vance",
        date: "Feb 3, 2026",
        readTime: "5 min read",
        category: "AI & Tech",
        slug: "future-of-ai-digital-marketing"
    },
    {
        id: 2,
        title: "Mastering SEO for Voice Search: A Complete Guide",
        excerpt: "With the rise of smart assistants, optimizing for natural language queries is no longer optional. Here's how to stay ahead.",
        author: "Marcus Thorne",
        date: "Jan 28, 2026",
        readTime: "8 min read",
        category: "SEO",
        slug: "seo-voice-search-guide"
    },
    {
        id: 3,
        title: "Why Content Quality Beats Quantity Every Time",
        excerpt: "Algorithms are smarter than ever. Learn why focusing on deep, authoritative content is the best ROI for your brand.",
        author: "Sarah Jenkins",
        date: "Jan 15, 2026",
        readTime: "6 min read",
        category: "Content",
        slug: "quality-vs-quantity-content"
    }
];

const BlogPage = () => {
    return (
        <div style={{ paddingTop: '150px', paddingBottom: '100px' }}>
            <div className="container">
                <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1rem' }}
                    >
                        Marketing <span className="gradient-text">Insights</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{ color: 'var(--muted)', fontSize: '1.2rem', maxWidth: '600px', marginInline: 'auto' }}
                    >
                        Stay ahead of the curve with our latest strategies, case studies, and industry analysis.
                    </motion.p>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2.5rem' }}>
                    {blogPosts.map((post, index) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass"
                            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                        >
                            <div style={{ height: '200px', background: 'var(--border)', width: '100%', position: 'relative' }}>
                                <span style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'var(--primary)', color: 'white', padding: '0.2rem 0.8rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '600' }}>
                                    {post.category}
                                </span>
                            </div>
                            <div style={{ padding: '2rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '1rem' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} /> {post.date}</span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {post.readTime}</span>
                                </div>
                                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', lineHeight: '1.3' }}>{post.title}</h2>
                                <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginBottom: '2rem', flexGrow: 1 }}>{post.excerpt}</p>
                                <Link href={`/blog/${post.slug}`} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: '600', width: 'fit-content' }}>
                                    Read More <ArrowRight size={18} />
                                </Link>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogPage;
