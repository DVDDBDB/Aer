import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const values = [
    {
        n: "01",
        t: "Taste is a strategy.",
        d: "The brands worth building for treat design and copy as revenue drivers, not decoration.",
    },
    {
        n: "02",
        t: "Evidence over ego.",
        d: "We ship, measure, and rewrite. Every retainer includes weekly experiments and an honest report.",
    },
    {
        n: "03",
        t: "Senior, not swarm.",
        d: "You get the people who signed the pitch — not a fresh grad with a template.",
    },
    {
        n: "04",
        t: "AI as leverage.",
        d: "We use AI aggressively behind the scenes so our humans can focus on the parts machines cannot.",
    },
];

const team = [
    {
        name: "Ray Mehta",
        role: "Founder · Strategy",
        image:
            "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80&sat=-100",
    },
    {
        name: "Anaya Shah",
        role: "Head of Performance",
        image:
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80&sat=-100",
    },
    {
        name: "Karan Iyer",
        role: "Creative Director",
        image:
            "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=80&sat=-100",
    },
    {
        name: "Meher Rao",
        role: "AI & Automation Lead",
        image:
            "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80&sat=-100",
    },
];

const About = () => {
    return (
        <div data-testid="about-page" className="pt-28 md:pt-36">
            <section className="px-6 md:px-12">
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-6 md:gap-10">
                    <div className="col-span-12 md:col-span-3">
                        <p className="overline">About the studio</p>
                    </div>
                    <div className="col-span-12 md:col-span-9">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="display-mega"
                        >
                            A small studio for{" "}
                            <span className="italic font-light">
                                ambitious brands.
                            </span>
                        </motion.h1>
                    </div>
                </div>
            </section>

            <section className="px-6 md:px-12 py-24 md:py-32">
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-10">
                    <div className="col-span-12 md:col-span-6">
                        <div className="overflow-hidden aspect-[4/5]">
                            <img
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80&sat=-100"
                                alt="Raybotix AER studio in Ahmedabad"
                                className="w-full h-full object-cover bw-img"
                            />
                        </div>
                    </div>
                    <div className="col-span-12 md:col-span-6 md:pl-8 md:pt-24">
                        <p className="overline">Est. 2019 · Ahmedabad</p>
                        <h2 className="font-display font-black tracking-tighter leading-[0.95] text-4xl md:text-5xl mt-6">
                            We started with an unfashionable idea — that
                            marketing works best when{" "}
                            <span className="italic font-light">
                                every discipline
                            </span>{" "}
                            sits in the same room.
                        </h2>
                        <div className="mt-8 space-y-6 text-black/70 text-base md:text-lg leading-relaxed">
                            <p>
                                Six years later, Raybotix AER is a full-service
                                digital marketing studio serving founders,
                                cultural brands, healthcare groups and D2C
                                labels from our Shivalik Business Centre studio.
                            </p>
                            <p>
                                Our nine practice areas — SEO, PPC, Social,
                                Content, Email, Web, Branding, AI Automation
                                and Marketing Automation — are stitched into a
                                single stack so a strategy shift on Monday is a
                                live campaign by Friday.
                            </p>
                        </div>
                        <Link
                            to="/get-a-quote"
                            data-testid="about-cta"
                            className="btn-ink mt-10"
                        >
                            Start a project <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* VALUES */}
            <section
                data-testid="about-values"
                className="px-6 md:px-12 py-24 md:py-40 bg-[#F7F6F4]"
            >
                <div className="max-w-[1600px] mx-auto">
                    <div className="grid grid-cols-12 gap-6 items-end mb-16">
                        <div className="col-span-12 md:col-span-4">
                            <p className="overline">Our operating beliefs</p>
                        </div>
                        <div className="col-span-12 md:col-span-8">
                            <h2 className="font-display font-black tracking-tighter leading-[0.95] text-4xl md:text-6xl">
                                Four principles.
                                <br />
                                <span className="italic font-light">
                                    No exceptions.
                                </span>
                            </h2>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-x-10 gap-y-12">
                        {values.map((v) => (
                            <div
                                key={v.n}
                                data-testid={`value-${v.n}`}
                                className="border-t border-black pt-6"
                            >
                                <span className="font-display italic text-black/60">
                                    {v.n}
                                </span>
                                <h3 className="font-display font-black text-3xl md:text-4xl mt-3 tracking-tight">
                                    {v.t}
                                </h3>
                                <p className="mt-3 text-black/70 leading-relaxed">
                                    {v.d}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TEAM */}
            <section
                data-testid="about-team"
                className="px-6 md:px-12 py-24 md:py-40"
            >
                <div className="max-w-[1600px] mx-auto">
                    <div className="grid grid-cols-12 gap-6 items-end mb-16">
                        <div className="col-span-12 md:col-span-4">
                            <p className="overline">The senior team</p>
                        </div>
                        <div className="col-span-12 md:col-span-8">
                            <h2 className="font-display font-black tracking-tighter leading-[0.95] text-4xl md:text-6xl">
                                Signed by
                                <br />
                                <span className="italic font-light">
                                    the people who ship it.
                                </span>
                            </h2>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                        {team.map((m) => (
                            <div
                                key={m.name}
                                data-testid={`team-${m.name
                                    .toLowerCase()
                                    .replace(/\s+/g, "-")}`}
                                className="group"
                            >
                                <div className="overflow-hidden aspect-[3/4]">
                                    <img
                                        src={m.image}
                                        alt={`${m.name} — ${m.role}`}
                                        className="w-full h-full object-cover bw-img"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="mt-4">
                                    <h3 className="font-display font-black text-xl md:text-2xl">
                                        {m.name}
                                    </h3>
                                    <p className="text-xs md:text-sm text-black/60 tracking-[0.14em] uppercase mt-1">
                                        {m.role}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
