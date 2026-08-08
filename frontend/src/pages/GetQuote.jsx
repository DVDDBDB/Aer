import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SERVICES, WHATSAPP } from "../data/site";

const budgetOptions = [
    "Under ₹1 Lakh",
    "₹1L – ₹5L",
    "₹5L – ₹15L",
    "₹15L – ₹50L",
    "₹50L+",
];

const timelineOptions = [
    "Immediately",
    "Within 1 month",
    "Within 3 months",
    "Exploring for later",
];

const GetQuote = () => {
    const [step, setStep] = useState(0);
    const [data, setData] = useState({
        services: [],
        budget: "",
        timeline: "",
        name: "",
        email: "",
        phone: "",
        company: "",
        details: "",
    });

    const toggleService = (title) =>
        setData((d) => ({
            ...d,
            services: d.services.includes(title)
                ? d.services.filter((s) => s !== title)
                : [...d.services, title],
        }));

    const canProceed = useMemo(() => {
        if (step === 0) return data.services.length > 0;
        if (step === 1) return !!data.budget;
        if (step === 2) return !!data.timeline;
        if (step === 3) return !!data.name && !!data.email;
        return true;
    }, [step, data]);

    const goNext = () => setStep((s) => Math.min(3, s + 1));
    const goBack = () => setStep((s) => Math.max(0, s - 1));

    const onSubmit = (e) => {
        e.preventDefault();
        const msg = `Hi Raybotix AER — I'd like a project quote.

• Services: ${data.services.join(", ") || "-"}
• Budget: ${data.budget}
• Timeline: ${data.timeline}

• Name: ${data.name}
• Email: ${data.email}
• Phone: ${data.phone || "-"}
• Company: ${data.company || "-"}

Project brief:
${data.details || "-"}`;
        window.open(WHATSAPP(msg), "_blank", "noopener,noreferrer");
    };

    const stepMeta = [
        { n: "01", t: "Services" },
        { n: "02", t: "Budget" },
        { n: "03", t: "Timeline" },
        { n: "04", t: "Your details" },
    ];

    return (
        <div data-testid="quote-page" className="pt-28 md:pt-36">
            <section className="px-6 md:px-12">
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-10">
                    <div className="col-span-12 md:col-span-3">
                        <p className="overline">Get a Quote</p>
                    </div>
                    <div className="col-span-12 md:col-span-9">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="display-mega"
                        >
                            Four questions.
                            <br />
                            <span className="italic font-light">
                                One tailored proposal.
                            </span>
                        </motion.h1>
                        <p className="mt-8 max-w-xl text-black/70 text-base md:text-lg">
                            Answer four short questions and we'll come back
                            within a business hour on WhatsApp with a scoped
                            proposal and estimate.
                        </p>
                    </div>
                </div>
            </section>

            <section className="px-6 md:px-12 py-16 md:py-24">
                <div className="max-w-[1200px] mx-auto">
                    {/* Progress */}
                    <div
                        data-testid="quote-progress"
                        className="grid grid-cols-4 gap-2 mb-16"
                    >
                        {stepMeta.map((s, i) => (
                            <div key={s.n} className="text-left">
                                <div
                                    className={`h-[2px] mb-3 ${
                                        i <= step ? "bg-black" : "bg-black/15"
                                    }`}
                                />
                                <div className="flex items-baseline gap-2">
                                    <span className="font-display italic text-black/50">
                                        {s.n}
                                    </span>
                                    <span
                                        className={`text-[11px] tracking-[0.2em] uppercase font-semibold ${
                                            i === step
                                                ? "text-black"
                                                : "text-black/50"
                                        }`}
                                    >
                                        {s.t}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={onSubmit} data-testid="quote-form">
                        <AnimatePresence mode="wait">
                            {/* STEP 0 */}
                            {step === 0 && (
                                <motion.div
                                    key="step-0"
                                    data-testid="quote-step-0"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <h2 className="font-display font-black text-4xl md:text-6xl tracking-tighter leading-none">
                                        What do you need?
                                    </h2>
                                    <p className="mt-4 text-black/60">
                                        Choose one or more — you can refine
                                        later.
                                    </p>
                                    <div className="mt-10 grid md:grid-cols-3 gap-3">
                                        {SERVICES.map((s) => {
                                            const active =
                                                data.services.includes(s.title);
                                            return (
                                                <button
                                                    type="button"
                                                    key={s.slug}
                                                    data-testid={`quote-service-${s.slug}`}
                                                    onClick={() =>
                                                        toggleService(s.title)
                                                    }
                                                    className={`text-left border px-6 py-5 flex items-start justify-between gap-4 transition ${
                                                        active
                                                            ? "bg-black text-white border-black"
                                                            : "border-black/15 hover:border-black"
                                                    }`}
                                                >
                                                    <div>
                                                        <p className="font-display italic text-sm opacity-60">
                                                            {s.num}
                                                        </p>
                                                        <p className="font-display font-black text-lg md:text-xl mt-2 leading-tight">
                                                            {s.title}
                                                        </p>
                                                    </div>
                                                    {active && (
                                                        <Check className="w-4 h-4 mt-1" />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}

                            {/* STEP 1 */}
                            {step === 1 && (
                                <motion.div
                                    key="step-1"
                                    data-testid="quote-step-1"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <h2 className="font-display font-black text-4xl md:text-6xl tracking-tighter leading-none">
                                        What's the budget?
                                    </h2>
                                    <p className="mt-4 text-black/60">
                                        Rough ballpark. This helps us design a
                                        realistic scope.
                                    </p>
                                    <div className="mt-10 grid md:grid-cols-2 gap-3">
                                        {budgetOptions.map((b) => (
                                            <button
                                                type="button"
                                                key={b}
                                                data-testid={`quote-budget-${b
                                                    .toLowerCase()
                                                    .replace(/[^a-z0-9]+/g, "-")}`}
                                                onClick={() =>
                                                    setData((d) => ({
                                                        ...d,
                                                        budget: b,
                                                    }))
                                                }
                                                className={`text-left border px-6 py-6 transition ${
                                                    data.budget === b
                                                        ? "bg-black text-white border-black"
                                                        : "border-black/15 hover:border-black"
                                                }`}
                                            >
                                                <p className="font-display font-black text-xl md:text-2xl">
                                                    {b}
                                                </p>
                                            </button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* STEP 2 */}
                            {step === 2 && (
                                <motion.div
                                    key="step-2"
                                    data-testid="quote-step-2"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <h2 className="font-display font-black text-4xl md:text-6xl tracking-tighter leading-none">
                                        When do you want to start?
                                    </h2>
                                    <div className="mt-10 grid md:grid-cols-2 gap-3">
                                        {timelineOptions.map((t) => (
                                            <button
                                                type="button"
                                                key={t}
                                                data-testid={`quote-timeline-${t
                                                    .toLowerCase()
                                                    .replace(/[^a-z0-9]+/g, "-")}`}
                                                onClick={() =>
                                                    setData((d) => ({
                                                        ...d,
                                                        timeline: t,
                                                    }))
                                                }
                                                className={`text-left border px-6 py-6 transition ${
                                                    data.timeline === t
                                                        ? "bg-black text-white border-black"
                                                        : "border-black/15 hover:border-black"
                                                }`}
                                            >
                                                <p className="font-display font-black text-xl md:text-2xl">
                                                    {t}
                                                </p>
                                            </button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* STEP 3 */}
                            {step === 3 && (
                                <motion.div
                                    key="step-3"
                                    data-testid="quote-step-3"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <h2 className="font-display font-black text-4xl md:text-6xl tracking-tighter leading-none">
                                        Who should we reply to?
                                    </h2>
                                    <div className="mt-10 grid md:grid-cols-2 gap-8">
                                        <input
                                            required
                                            data-testid="quote-name"
                                            className="field"
                                            placeholder="Your name*"
                                            value={data.name}
                                            onChange={(e) =>
                                                setData((d) => ({
                                                    ...d,
                                                    name: e.target.value,
                                                }))
                                            }
                                        />
                                        <input
                                            required
                                            type="email"
                                            data-testid="quote-email"
                                            className="field"
                                            placeholder="Email*"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData((d) => ({
                                                    ...d,
                                                    email: e.target.value,
                                                }))
                                            }
                                        />
                                        <input
                                            data-testid="quote-phone"
                                            className="field"
                                            placeholder="Phone (optional)"
                                            value={data.phone}
                                            onChange={(e) =>
                                                setData((d) => ({
                                                    ...d,
                                                    phone: e.target.value,
                                                }))
                                            }
                                        />
                                        <input
                                            data-testid="quote-company"
                                            className="field"
                                            placeholder="Company (optional)"
                                            value={data.company}
                                            onChange={(e) =>
                                                setData((d) => ({
                                                    ...d,
                                                    company: e.target.value,
                                                }))
                                            }
                                        />
                                        <textarea
                                            rows="3"
                                            data-testid="quote-details"
                                            className="field md:col-span-2"
                                            placeholder="Anything you want us to know about the project?"
                                            value={data.details}
                                            onChange={(e) =>
                                                setData((d) => ({
                                                    ...d,
                                                    details: e.target.value,
                                                }))
                                            }
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Controls */}
                        <div className="mt-16 flex items-center justify-between gap-4 border-t border-black/10 pt-8">
                            <button
                                type="button"
                                data-testid="quote-back"
                                onClick={goBack}
                                disabled={step === 0}
                                className={`inline-flex items-center gap-2 text-[12px] tracking-[0.2em] uppercase font-semibold ${
                                    step === 0
                                        ? "text-black/25"
                                        : "text-black hover:opacity-70"
                                }`}
                            >
                                <ArrowLeft className="w-4 h-4" /> Back
                            </button>

                            {step < 3 ? (
                                <button
                                    type="button"
                                    data-testid="quote-next"
                                    onClick={goNext}
                                    disabled={!canProceed}
                                    className={`btn-ink ${
                                        !canProceed
                                            ? "opacity-40 cursor-not-allowed"
                                            : ""
                                    }`}
                                >
                                    Continue{" "}
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    data-testid="quote-submit"
                                    disabled={!canProceed}
                                    className={`btn-ink ${
                                        !canProceed
                                            ? "opacity-40 cursor-not-allowed"
                                            : ""
                                    }`}
                                >
                                    Send via WhatsApp{" "}
                                    <ArrowUpRight className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default GetQuote;
