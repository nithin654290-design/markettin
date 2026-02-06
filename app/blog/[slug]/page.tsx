"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

// Mock data matching the listing
const blogPosts = {
    "future-of-ai-digital-marketing": {
        title: "The Future of AI in Digital Marketing: 2026 Trends",
        content: `
      <p>Generative AI has moved beyond a buzzword into the core engine of digital marketing operations. As we move further into 2026, the distinction between "human-made" and "AI-enhanced" content is blurring, with the most successful campaigns utilizing a hybrid approach.</p>
      
      <h2>1. Hyper-Personalization at Scale</h2>
      <p>Gone are the days of broad segment targeting. Today's AI models can analyze thousands of data points in real-time to generate unique ad copy, imagery, and landing pages for every individual visitor.</p>
      
      <h2>2. Predictive Customer Journeys</h2>
      <p>Aura's proprietary AI models can now predict a customer's next move with 85% accuracy, allowing brands to place the right message in front of them minutes before they even realize they need a solution.</p>
      
      <blockquote>
        "The goal is not to replace creativity, but to automate the mundane so humans can focus on the 'soul' of the brand."
      </blockquote>
      
      <p>As we continue to iterate on these technologies, ethical considerations and data privacy remain at the forefront of our strategy.</p>
    `,
        author: "Elena Vance",
        date: "Feb 3, 2026",
        readTime: "5 min read",
        category: "AI & Tech"
    },
    // We can add others, but for a demo, this is fine
};

const BlogPostPage = () => {
    const params = useParams();
    const slug = params.slug as string;
    const post = blogPosts[slug as keyof typeof blogPosts] || blogPosts["future-of-ai-digital-marketing"];

    return (
        <div style={{ paddingTop: '150px', paddingBottom: '100px' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <Link href="/blog" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--muted)', marginBottom: '3rem', fontSize: '0.9rem' }}>
                    <ArrowLeft size={16} /> Back to Insights
                </Link>

                <header style={{ marginBottom: '4rem' }}>
                    <span style={{ color: 'var(--primary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>
                        {post.category}
                    </span>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: '800', margin: '1rem 0 2rem', lineHeight: '1.2' }}>
                        {post.title}
                    </h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '1.5rem 0', color: 'var(--muted)', fontSize: '0.9rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <User size={18} /> {post.author}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Calendar size={18} /> {post.date}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Clock size={18} /> {post.readTime}
                        </div>
                    </div>
                </header>

                <div
                    className="blog-content"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                    style={{ fontSize: '1.15rem', color: '#e2e8f0', lineHeight: '1.8' }}
                />

                <style jsx global>{`
          .blog-content h2 {
            margin: 3rem 0 1.5rem;
            color: white;
            font-size: 1.75rem;
          }
          .blog-content p {
            margin-bottom: 2rem;
          }
          .blog-content blockquote {
            border-left: 4px solid var(--primary);
            padding: 1.5rem 2rem;
            background: var(--glass);
            font-style: italic;
            font-size: 1.5rem;
            margin: 3rem 0;
            color: white;
            border-top-right-radius: 12px;
            border-bottom-right-radius: 12px;
          }
        `}</style>
            </div>
        </div>
    );
};

export default BlogPostPage;
