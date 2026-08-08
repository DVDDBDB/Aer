import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES, WHATSAPP } from "../data/site";

const Services = () => {
    return (
        <div data-testid="services-page" className="pt-28 md:pt-36">
            <section className="px-6 md:px-12">
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-10">
                    <div className="col-span-12 md:col-span-3">
                        <p className="overline">Services</p>
                    </div>
                    <div className="col-span-12 md:col-span-9">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="display-mega"
                        >
                            Nine crafts.
                            <br />
                            <span className="italic font-light">
                                Integrated as one.
                            </span>
                        </motion.h1>
                        <p className="mt-10 max-w-2xl text-black/70 text-base md:text-lg leading-relaxed">
                            Retain us for the whole stack or a single practice
                            area — each engagement is scoped to a measurable
                            business outcome, priced monthly, and reviewed with
                            you every week.
                        </p>
                    </div>
                </div>
            </section>

            <section
                data-testid="services-list"
                className="px-6 md:px-12 py-24 md:py-32"
            >
                <div className="max-w-[1600px] mx-auto divide-y divide-black/10 border-t border-b border-black/10">
                    {SERVICES.map((s) => (
                        <article
                            key={s.slug}
                            id={s.slug}
                            data-testid={`service-${s.slug}`}
                            className="grid grid-cols-12 gap-6 md:gap-10 py-12 md:py-20 group"
                        >
                            <div className="col-span-12 md:col-span-2">
                                <span className="font-display italic text-lg md:text-xl opacity-60">
                                    {s.num}
                                </span>
                            </div>
                            <div className="col-span-12 md:col-span-5">
                                <h2 className="font-display font-black tracking-tighter leading-[0.95] text-4xl md:text-6xl">
                                    {s.title}
                                </h2>
                            </div>
                            <div className="col-span-12 md:col-span-4 md:pt-4">
                                <p className="text-black/70 text-base md:text-lg leading-relaxed">
                                    {s.summary}
                                </p>
                                <ul className="mt-8 space-y-3">
                                    {s.bullets.map((b) => (
                                        <li
                                            key={b}
                                            className="flex items-start gap-3 text-sm md:text-base"
                                        >
                                            <Check className="w-4 h-4 mt-1 flex-shrink-0" />
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="col-span-12 md:col-span-1 flex md:justify-end items-start">
                                <a
                                    data-testid={`service-whatsapp-${s.slug}`}
                                    href={WHATSAPP(
                                        `Hi Raybotix AER, I'd like to explore ${s.title}. Could we hop on a call?`,
                                    )}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="w-14 h-14 border border-black inline-flex items-center justify-center hover:bg-black hover:text-white transition"
                                    aria-label={`Enquire about ${s.title} on WhatsApp`}
                                >
                                    <ArrowUpRight className="w-5 h-5" />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section
                data-testid="services-engagement"
                className="px-6 md:px-12 py-24 md:py-40 bg-black text-white grain relative"
            >
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-10">
                    <div className="col-span-12 md:col-span-5">
                        <p className="overline text-white/60">
                            Engagement models
                        </p>
                        <h2 className="font-display font-black tracking-tighter leading-[0.95] text-4xl md:text-6xl mt-6">
                            Retainer, project, or{" "}
                            <span className="italic font-light">
                                on-demand.
                            </span>
                        </h2>
                    </div>
                    <div className="col-span-12 md:col-span-7 grid md:grid-cols-3 gap-6 md:gap-8">
                        {[
                            {
                                t: "Retainer",
                                d: "For brands that want a growth partner. Monthly cadence, weekly sprints, senior team assigned.",
                                p: "from ₹1.5L / mo",
                            },
                            {
                                t: "Project",
                                d: "A defined outcome — brand refresh, website, launch campaign. Fixed timeline & scope.",
                                p: "from ₹3L",
                            },
                            {
                                t: "On-demand",
                                d: "Need a specialist for a quarter? Fractional CMO, CRO, or AI engineering.",
                                p: "custom",
                            },
                        ].map((e, i) => (
                            <div
                                key={i}
                                data-testid={`engagement-${e.t.toLowerCase()}`}
                                className="border border-white/15 p-8 hover:bg-white hover:text-black transition"
                            >
                                <h3 className="font-display font-black text-3xl">
                                    {e.t}
                                </h3>
                                <p className="mt-4 opacity-70 text-sm leading-relaxed">
                                    {e.d}
                                </p>
                                <p className="mt-8 font-display italic">
                                    {e.p}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="max-w-[1600px] mx-auto mt-16 flex flex-wrap gap-4">
                    <Link
                        to="/get-a-quote"
                        data-testid="services-cta-quote"
                        className="inline-flex items-center gap-3 bg-white text-black px-6 py-4 text-[12px] tracking-[0.16em] uppercase font-semibold hover:bg-black hover:text-white hover:ring-1 hover:ring-white transition"
                    >
                        Get a Custom Quote <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <Link
                        to="/case-studies"
                        className="inline-flex items-center gap-3 border border-white/40 px-6 py-4 text-[12px] tracking-[0.16em] uppercase font-semibold hover:bg-white hover:text-black transition"
                    >
                        See our work
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Services;
