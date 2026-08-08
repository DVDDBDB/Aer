import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "../data/site";

const BlogPost = () => {
    const { slug } = useParams();
    const post = BLOG_POSTS.find((p) => p.slug === slug);

    if (!post) {
        return (
            <div className="pt-40 pb-40 text-center px-6" data-testid="blog-post-notfound">
                <p className="overline">404</p>
                <h1 className="font-display font-black text-5xl md:text-7xl mt-6">
                    Post not found.
                </h1>
                <Link
                    to="/blog"
                    className="btn-ghost mt-10 inline-flex"
                    data-testid="blog-post-back-404"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Journal
                </Link>
            </div>
        );
    }

    const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

    return (
        <article data-testid="blog-post-page" className="pt-28 md:pt-36">
            <section className="px-6 md:px-12">
                <div className="max-w-[1200px] mx-auto">
                    <Link
                        to="/blog"
                        data-testid="blog-post-back"
                        className="inline-flex items-center gap-2 text-[12px] tracking-[0.24em] uppercase text-black/60 hover:text-black"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Journal
                    </Link>
                    <div className="mt-10 flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-black/60">
                        <span>{post.date}</span>
                        <span>·</span>
                        <span>{post.read}</span>
                        <span>·</span>
                        <span>By {post.author}</span>
                    </div>
                    <h1 className="font-display font-black tracking-tighter leading-[0.95] text-4xl md:text-6xl lg:text-7xl mt-6">
                        {post.title}
                    </h1>
                </div>
            </section>

            <section className="px-6 md:px-12 mt-16">
                <div className="max-w-[1400px] mx-auto overflow-hidden aspect-[16/9]">
                    <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover bw-img"
                    />
                </div>
            </section>

            <section className="px-6 md:px-12 py-16 md:py-24">
                <div className="max-w-[720px] mx-auto space-y-8 text-lg md:text-xl leading-[1.75] text-black/80 font-body">
                    <p className="font-display italic text-2xl md:text-3xl leading-snug text-black">
                        {post.excerpt}
                    </p>
                    {post.body.map((para, i) => (
                        <p key={i}>{para}</p>
                    ))}
                </div>
            </section>

            <section
                data-testid="blog-related"
                className="px-6 md:px-12 py-24 border-t border-black/10"
            >
                <div className="max-w-[1600px] mx-auto">
                    <p className="overline">Keep reading</p>
                    <div className="mt-10 grid md:grid-cols-2 gap-10">
                        {related.map((p) => (
                            <Link
                                key={p.slug}
                                to={`/blog/${p.slug}`}
                                data-testid={`blog-related-${p.slug}`}
                                className="group block"
                            >
                                <div className="overflow-hidden aspect-[4/3]">
                                    <img
                                        src={p.image}
                                        alt={p.title}
                                        className="w-full h-full object-cover bw-img"
                                    />
                                </div>
                                <h3 className="mt-4 font-display font-black text-2xl group-hover:italic transition">
                                    {p.title}
                                </h3>
                                <div className="mt-2 inline-flex items-center gap-2 text-[12px] tracking-[0.2em] uppercase text-black/60">
                                    Read <ArrowUpRight className="w-4 h-4" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </article>
    );
};

export default BlogPost;
