import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "../data/site";

const CaseStudies = () => {
    return (
        <div data-testid="case-studies-page" className="pt-28 md:pt-36">
            <section className="px-6 md:px-12">
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-10">
                    <div className="col-span-12 md:col-span-3">
                        <p className="overline">Selected work</p>
                    </div>
                    <div className="col-span-12 md:col-span-9">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="display-mega"
                        >
                            Case files{" "}
                            <span className="italic font-light">
                                for the curious.
                            </span>
                        </motion.h1>
                    </div>
                </div>
            </section>

            <section className="px-6 md:px-12 py-24 md:py-32">
                <div className="max-w-[1600px] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-x-14 md:gap-y-32">
                        {CASE_STUDIES.map((cs, i) => (
                            <article
                                key={cs.slug}
                                data-testid={`case-${cs.slug}`}
                                className={`group ${
                                    i % 2 === 1 ? "md:mt-32" : ""
                                }`}
                            >
                                <div className="overflow-hidden aspect-[4/5]">
                                    <img
                                        src={cs.image}
                                        alt={`${cs.client} case study`}
                                        loading="lazy"
                                        className="w-full h-full object-cover bw-img"
                                    />
                                </div>
                                <div className="mt-6 flex items-start justify-between gap-6">
                                    <div>
                                        <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-black/60">
                                            <span>{cs.client}</span>
                                            <span>·</span>
                                            <span>{cs.sector}</span>
                                        </div>
                                        <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl mt-4 tracking-tight leading-tight">
                                            {cs.title}
                                        </h2>
                                        <p className="mt-4 text-black/70">
                                            {cs.summary}
                                        </p>
                                        <p className="mt-6 font-display italic text-lg">
                                            → {cs.result}
                                        </p>
                                    </div>
                                    <ArrowUpRight className="w-6 h-6 arrow-swap" />
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section
                data-testid="cases-cta"
                className="px-6 md:px-12 py-24 md:py-40 bg-[#F7F6F4]"
            >
                <div className="max-w-[1400px] mx-auto text-center">
                    <p className="overline">Your project could be next</p>
                    <h2 className="font-display font-black tracking-tighter leading-[0.95] text-5xl md:text-7xl mt-6">
                        Let's write your{" "}
                        <span className="italic font-light">case file.</span>
                    </h2>
                    <div className="mt-10 flex flex-wrap gap-4 justify-center">
                        <Link
                            to="/get-a-quote"
                            data-testid="cases-cta-quote"
                            className="btn-ink"
                        >
                            Get a Quote <ArrowUpRight className="w-4 h-4" />
                        </Link>
                        <Link to="/contact" className="btn-ghost">
                            Talk to us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CaseStudies;
