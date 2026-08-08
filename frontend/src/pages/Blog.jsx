import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "../data/site";

const Blog = () => {
    const [featured, ...rest] = BLOG_POSTS;
    return (
        <div data-testid="blog-page" className="pt-28 md:pt-36">
            <section className="px-6 md:px-12">
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-10">
                    <div className="col-span-12 md:col-span-3">
                        <p className="overline">Journal</p>
                    </div>
                    <div className="col-span-12 md:col-span-9">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="display-mega"
                        >
                            Field notes on{" "}
                            <span className="italic font-light">
                                growth & taste.
                            </span>
                        </motion.h1>
                    </div>
                </div>
            </section>

            <section className="px-6 md:px-12 py-24 md:py-32">
                <div className="max-w-[1600px] mx-auto">
                    {/* Featured */}
                    <Link
                        to={`/blog/${featured.slug}`}
                        data-testid={`blog-featured-${featured.slug}`}
                        className="group grid grid-cols-12 gap-6 md:gap-10 border-t border-b border-black/10 py-10 md:py-16"
                    >
                        <div className="col-span-12 md:col-span-6 overflow-hidden aspect-[4/3]">
                            <img
                                src={featured.image}
                                alt={featured.title}
                                className="w-full h-full object-cover bw-img"
                            />
                        </div>
                        <div className="col-span-12 md:col-span-6 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-black/60">
                                    <span>Featured</span>
                                    <span>·</span>
                                    <span>{featured.date}</span>
                                </div>
                                <h2 className="font-display font-black text-4xl md:text-6xl mt-6 tracking-tight leading-[0.95] group-hover:italic transition">
                                    {featured.title}
                                </h2>
                                <p className="mt-6 text-black/70 text-lg leading-relaxed max-w-xl">
                                    {featured.excerpt}
                                </p>
                            </div>
                            <div className="mt-8 flex items-center gap-3 text-black/60">
                                <span className="text-[12px] tracking-[0.2em] uppercase">
                                    {featured.author}
                                </span>
                                <span>·</span>
                                <span className="text-[12px] tracking-[0.2em] uppercase">
                                    {featured.read}
                                </span>
                                <ArrowUpRight className="w-5 h-5 arrow-swap ml-4" />
                            </div>
                        </div>
                    </Link>

                    {/* Grid */}
                    <div className="mt-16 grid md:grid-cols-3 gap-10 md:gap-8">
                        {rest.map((p) => (
                            <Link
                                key={p.slug}
                                to={`/blog/${p.slug}`}
                                data-testid={`blog-card-${p.slug}`}
                                className="group block"
                            >
                                <div className="overflow-hidden aspect-[4/3]">
                                    <img
                                        src={p.image}
                                        alt={p.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover bw-img"
                                    />
                                </div>
                                <div className="mt-5 flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-black/60">
                                    <span>{p.date}</span>
                                    <span>·</span>
                                    <span>{p.read}</span>
                                </div>
                                <h3 className="mt-3 font-display font-black text-xl md:text-2xl leading-tight tracking-tight group-hover:italic transition">
                                    {p.title}
                                </h3>
                                <p className="mt-3 text-black/70 text-sm">
                                    {p.excerpt}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Blog;
