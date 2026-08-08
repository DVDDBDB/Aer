import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, PlayCircle } from "lucide-react";
import { SERVICES, STATS, CASE_STUDIES, CLIENTS, BLOG_POSTS } from "../data/site";

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.77, 0, 0.175, 1] } },
};

const Home = () => {
    return (
        <div data-testid="home-page" className="pt-24 md:pt-28">
            {/* HERO */}
            <section
                data-testid="home-hero"
                className="relative overflow-hidden px-6 md:px-12 pt-8 md:pt-16 pb-24 md:pb-32"
            >
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-6 md:gap-10">
                    <div className="col-span-12 lg:col-span-8">
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="overline"
                        >
                            Raybotix AER · Ahmedabad · Est. 2019
                        </motion.p>

                        <motion.h1
                            initial="hidden"
                            animate="show"
                            variants={fadeUp}
                            className="display-mega mt-8"
                        >
                            Ideas
                            <br />
                            engineered
                            <br />
                            into <span className="italic font-light">influence.</span>
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.9 }}
                            className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-center gap-8"
                        >
                            <p className="max-w-md text-black/70 text-base md:text-lg leading-relaxed">
                                A full-service digital marketing studio building
                                editorial brands, conversion-first websites and
                                AI-powered growth engines for founders who care
                                how their name is remembered.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link
                                    to="/get-a-quote"
                                    data-testid="hero-cta-quote"
                                    className="btn-ink"
                                >
                                    Get a Quote{" "}
                                    <ArrowUpRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    to="/services"
                                    data-testid="hero-cta-services"
                                    className="btn-ghost"
                                >
                                    Explore Services
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    <div className="col-span-12 lg:col-span-4 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 1.02 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 1.1 }}
                            className="relative aspect-[3/4] overflow-hidden"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1200&q=80&sat=-100"
                                alt="Editorial architectural still-life representing Raybotix AER's studio work"
                                className="w-full h-full object-cover bw-img"
                                loading="eager"
                            />
                            <div className="absolute inset-0 bg-black/5" />
                            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white mix-blend-difference">
                                <span className="text-[10px] tracking-[0.3em] uppercase">
                                    Case 004
                                </span>
                                <span className="text-[10px] tracking-[0.3em] uppercase">
                                    2025 / IV
                                </span>
                            </div>
                        </motion.div>

                        <div className="mt-6 flex items-center gap-3 text-black/60 text-sm">
                            <PlayCircle className="w-5 h-5" />
                            <span className="tracking-wider uppercase text-[11px]">
                                Watch the studio reel
                            </span>
                        </div>
                    </div>
                </div>

                {/* running clients strip */}
                <div className="mt-24 md:mt-40 overflow-hidden border-y border-black/10 py-6">
                    <div className="marquee-track flex gap-16 whitespace-nowrap will-change-transform">
                        {[...CLIENTS, ...CLIENTS].map((c, i) => (
                            <span
                                key={i}
                                className="font-display italic font-light text-2xl md:text-3xl text-black/70"
                            >
                                {c}
                                <span className="mx-8 text-black/25">✳</span>
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* MANIFESTO */}
            <section
                data-testid="home-manifesto"
                className="px-6 md:px-12 py-24 md:py-40"
            >
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-6 md:gap-10">
                    <div className="col-span-12 md:col-span-4">
                        <p className="overline">01 · Manifesto</p>
                    </div>
                    <div className="col-span-12 md:col-span-8">
                        <h2 className="font-display font-black tracking-tighter leading-[0.95] text-4xl md:text-6xl lg:text-7xl">
                            We build{" "}
                            <span className="italic font-light">
                                brands people quote,
                            </span>{" "}
                            campaigns people share, and{" "}
                            <span className="italic font-light">
                                systems that print revenue
                            </span>{" "}
                            while you sleep.
                        </h2>
                        <div className="mt-12 grid md:grid-cols-2 gap-10 text-black/70 text-base md:text-lg leading-relaxed">
                            <p>
                                Marketing today rewards the studios that can
                                pair editorial taste with engineering rigor.
                                Raybotix AER was built to be exactly that — a
                                small, senior team that ships strategy,
                                creative, code and analytics under one roof.
                            </p>
                            <p>
                                Nine practice areas. One integrated stack. Every
                                brief starts with a conversation about outcomes
                                — traffic that converts, pipelines that close,
                                identities that outlive a trend cycle.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section
                data-testid="home-stats"
                className="bg-black text-white px-6 md:px-12 py-24 md:py-32 grain relative"
            >
                <div className="max-w-[1600px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
                    {STATS.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.8, delay: i * 0.08 }}
                            className="border-t border-white/15 pt-8"
                            data-testid={`stat-${i}`}
                        >
                            <div className="font-display font-black text-5xl md:text-6xl lg:text-7xl tracking-tighter">
                                {s.value}
                            </div>
                            <div className="mt-3 text-white/60 text-[11px] tracking-[0.24em] uppercase">
                                {s.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* SERVICES */}
            <section
                data-testid="home-services"
                id="services"
                className="px-6 md:px-12 py-24 md:py-40"
            >
                <div className="max-w-[1600px] mx-auto">
                    <div className="grid grid-cols-12 gap-6 md:gap-10 items-end mb-16 md:mb-24">
                        <div className="col-span-12 md:col-span-4">
                            <p className="overline">02 · Services</p>
                        </div>
                        <div className="col-span-12 md:col-span-6">
                            <h2 className="font-display font-black tracking-tighter leading-[0.95] text-5xl md:text-7xl">
                                Nine crafts.
                                <br />
                                <span className="italic font-light">
                                    One studio.
                                </span>
                            </h2>
                        </div>
                        <div className="col-span-12 md:col-span-2 flex md:justify-end">
                            <Link
                                to="/services"
                                data-testid="home-services-cta"
                                className="btn-ghost"
                            >
                                All Services
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/10">
                        {SERVICES.map((s) => (
                            <Link
                                key={s.slug}
                                to={`/services#${s.slug}`}
                                data-testid={`service-card-${s.slug}`}
                                className="editorial-card group relative p-8 md:p-10 border-r border-b border-black/10 min-h-[280px] flex flex-col justify-between"
                            >
                                <div className="flex items-start justify-between">
                                    <span className="font-display text-lg italic opacity-60">
                                        {s.num}
                                    </span>
                                    <ArrowUpRight className="w-5 h-5 arrow-swap opacity-70 group-hover:opacity-100" />
                                </div>
                                <div className="mt-16">
                                    <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight">
                                        {s.title}
                                    </h3>
                                    <p className="mt-4 text-sm md:text-base leading-relaxed opacity-80">
                                        {s.summary}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CASE HIGHLIGHTS */}
            <section
                data-testid="home-cases"
                className="px-6 md:px-12 py-24 md:py-40 bg-[#F7F6F4]"
            >
                <div className="max-w-[1600px] mx-auto">
                    <div className="grid grid-cols-12 gap-6 md:gap-10 items-end mb-16 md:mb-24">
                        <div className="col-span-12 md:col-span-4">
                            <p className="overline">03 · Selected work</p>
                        </div>
                        <div className="col-span-12 md:col-span-6">
                            <h2 className="font-display font-black tracking-tighter leading-[0.95] text-5xl md:text-7xl">
                                Recent
                                <br />
                                <span className="italic font-light">
                                    case files.
                                </span>
                            </h2>
                        </div>
                        <div className="col-span-12 md:col-span-2 flex md:justify-end">
                            <Link
                                to="/case-studies"
                                data-testid="home-cases-cta"
                                className="btn-ghost"
                            >
                                View All
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
                        {CASE_STUDIES.slice(0, 4).map((cs, i) => (
                            <Link
                                key={cs.slug}
                                to="/case-studies"
                                data-testid={`home-case-${cs.slug}`}
                                className={`group block ${
                                    i % 2 === 1 ? "md:mt-24" : ""
                                }`}
                            >
                                <div className="overflow-hidden aspect-[4/5]">
                                    <img
                                        src={cs.image}
                                        alt={`${cs.client} — ${cs.title}`}
                                        className="w-full h-full object-cover bw-img"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="mt-6 flex items-start justify-between gap-6">
                                    <div>
                                        <p className="text-xs tracking-[0.24em] uppercase text-black/60">
                                            {cs.sector}
                                        </p>
                                        <h3 className="font-display font-black text-2xl md:text-3xl mt-3 tracking-tight leading-tight">
                                            {cs.title}
                                        </h3>
                                        <p className="mt-3 text-black/70 text-sm md:text-base">
                                            {cs.result}
                                        </p>
                                    </div>
                                    <ArrowUpRight className="w-6 h-6 arrow-swap" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROCESS */}
            <section
                data-testid="home-process"
                className="px-6 md:px-12 py-24 md:py-40"
            >
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-6 md:gap-10">
                    <div className="col-span-12 md:col-span-4">
                        <p className="overline">04 · Process</p>
                        <h2 className="font-display font-black tracking-tighter leading-[0.95] mt-6 text-5xl md:text-6xl">
                            How we
                            <br />
                            <span className="italic font-light">work.</span>
                        </h2>
                    </div>
                    <div className="col-span-12 md:col-span-8 grid md:grid-cols-2 gap-x-10 gap-y-12">
                        {[
                            {
                                n: "01",
                                t: "Diagnose",
                                d: "We audit your funnel, brand and stack. No opinions until the data is on the table.",
                            },
                            {
                                n: "02",
                                t: "Design",
                                d: "We craft the strategy, story and creative — with senior taste, not a template.",
                            },
                            {
                                n: "03",
                                t: "Deploy",
                                d: "We ship — landing pages, ads, automations — often within the first two weeks.",
                            },
                            {
                                n: "04",
                                t: "Compound",
                                d: "We iterate weekly on evidence. The account gets sharper every month.",
                            },
                        ].map((p) => (
                            <div
                                key={p.n}
                                className="border-t border-black pt-6"
                                data-testid={`process-step-${p.n}`}
                            >
                                <div className="flex items-baseline justify-between">
                                    <span className="font-display italic text-black/60">
                                        {p.n}
                                    </span>
                                </div>
                                <h3 className="font-display font-black text-3xl md:text-4xl mt-3 tracking-tight">
                                    {p.t}
                                </h3>
                                <p className="mt-3 text-black/70 leading-relaxed">
                                    {p.d}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIAL */}
            <section
                data-testid="home-testimonial"
                className="px-6 md:px-12 py-24 md:py-40 bg-black text-white grain relative"
            >
                <div className="max-w-[1400px] mx-auto">
                    <p className="overline text-white/60">05 · Client voice</p>
                    <blockquote className="mt-10 font-display italic font-light text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
                        “Raybotix AER is the only agency I have worked with that
                        writes better copy than my in-house team{" "}
                        <span className="not-italic font-black">
                            and
                        </span>{" "}
                        ships faster than my engineering team.”
                    </blockquote>
                    <div className="mt-12 border-t border-white/15 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <p className="font-display font-black text-lg">
                                Nadia Kapoor
                            </p>
                            <p className="text-white/60 text-sm">
                                Founder, Atelier Noir
                            </p>
                        </div>
                        <Link
                            to="/case-studies"
                            className="inline-flex items-center gap-3 text-white/70 hover:text-white group"
                        >
                            <span className="text-[12px] tracking-[0.24em] uppercase">
                                Read case study
                            </span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* BLOG PREVIEW */}
            <section
                data-testid="home-blog"
                className="px-6 md:px-12 py-24 md:py-40"
            >
                <div className="max-w-[1600px] mx-auto">
                    <div className="grid grid-cols-12 gap-6 items-end mb-16">
                        <div className="col-span-12 md:col-span-4">
                            <p className="overline">06 · Journal</p>
                        </div>
                        <div className="col-span-12 md:col-span-6">
                            <h2 className="font-display font-black tracking-tighter leading-[0.95] text-5xl md:text-7xl">
                                From the
                                <br />
                                <span className="italic font-light">
                                    journal.
                                </span>
                            </h2>
                        </div>
                        <div className="col-span-12 md:col-span-2 flex md:justify-end">
                            <Link
                                to="/blog"
                                data-testid="home-blog-cta"
                                className="btn-ghost"
                            >
                                All Posts
                            </Link>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-10 md:gap-8">
                        {BLOG_POSTS.slice(0, 3).map((p) => (
                            <Link
                                key={p.slug}
                                to={`/blog/${p.slug}`}
                                data-testid={`home-blog-${p.slug}`}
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
                                <div className="mt-5 flex items-center gap-3 text-black/50 text-[11px] tracking-[0.2em] uppercase">
                                    <span>{p.date}</span>
                                    <span>·</span>
                                    <span>{p.read}</span>
                                </div>
                                <h3 className="mt-3 font-display font-black text-xl md:text-2xl leading-tight tracking-tight group-hover:italic transition">
                                    {p.title}
                                </h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
