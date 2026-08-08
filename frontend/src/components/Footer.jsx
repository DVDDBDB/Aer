import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";
import { COMPANY, NAV_LINKS, SERVICES } from "../data/site";

const Footer = () => {
    return (
        <footer
            data-testid="site-footer"
            className="relative bg-black text-white overflow-hidden grain"
        >
            {/* CTA band */}
            <div className="max-w-[1600px] mx-auto px-6 md:px-12 pt-28 md:pt-40 pb-16 md:pb-24">
                <p className="overline text-white/60">Let&apos;s build something remarkable</p>
                <h2 className="font-display font-black tracking-tighter leading-[0.9] mt-8 text-[clamp(3rem,10vw,10rem)]">
                    Have a<br />
                    <span className="italic font-light">wild</span> idea?
                </h2>

                <div className="mt-12 md:mt-16 flex flex-col md:flex-row gap-6 md:items-center md:justify-between border-t border-white/10 pt-12">
                    <div className="max-w-xl text-white/70 text-base md:text-lg leading-relaxed">
                        Whether you need a full growth partner or a surgical
                        strike on one channel — we'd love to hear it. Reply on
                        WhatsApp, email, or drop into our Ahmedabad studio.
                    </div>
                    <div className="flex flex-wrap gap-4">
                        <Link
                            to="/get-a-quote"
                            data-testid="footer-cta-quote"
                            className="inline-flex items-center gap-3 bg-white text-black px-6 py-4 text-[12px] tracking-[0.16em] uppercase font-semibold hover:bg-black hover:text-white hover:ring-1 hover:ring-white transition"
                        >
                            Get a Quote <ArrowUpRight className="w-4 h-4" />
                        </Link>
                        <Link
                            to="/contact"
                            data-testid="footer-cta-contact"
                            className="inline-flex items-center gap-3 border border-white/40 px-6 py-4 text-[12px] tracking-[0.16em] uppercase font-semibold hover:bg-white hover:text-black transition"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </div>

            {/* Info grid */}
            <div className="max-w-[1600px] mx-auto px-6 md:px-12 pb-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6">
                <div className="md:col-span-4">
                    <Logo variant="light" />
                    <p className="text-white/60 mt-6 text-sm leading-relaxed max-w-sm">
                        A full-service digital marketing agency headquartered in
                        Ahmedabad. We help ambitious brands compound growth
                        through strategy, story and systems.
                    </p>
                    <div className="mt-8 flex items-center gap-4">
                        <a
                            data-testid="social-facebook"
                            href={COMPANY.socials.facebook}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Facebook"
                            className="w-10 h-10 border border-white/25 inline-flex items-center justify-center hover:bg-white hover:text-black transition"
                        >
                            <Facebook className="w-4 h-4" />
                        </a>
                        <a
                            data-testid="social-instagram"
                            href={COMPANY.socials.instagram}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram"
                            className="w-10 h-10 border border-white/25 inline-flex items-center justify-center hover:bg-white hover:text-black transition"
                        >
                            <Instagram className="w-4 h-4" />
                        </a>
                        <a
                            data-testid="social-linkedin"
                            href={COMPANY.socials.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className="w-10 h-10 border border-white/25 inline-flex items-center justify-center hover:bg-white hover:text-black transition"
                        >
                            <Linkedin className="w-4 h-4" />
                        </a>
                    </div>
                </div>

                <div className="md:col-span-2">
                    <p className="overline text-white/50 mb-6">Explore</p>
                    <ul className="space-y-3">
                        {NAV_LINKS.map((l) => (
                            <li key={l.href}>
                                <Link
                                    data-testid={`footer-nav-${l.label
                                        .toLowerCase()
                                        .replace(/\s+/g, "-")}`}
                                    to={l.href}
                                    className="text-white/80 hover:text-white text-sm nav-link"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="md:col-span-3">
                    <p className="overline text-white/50 mb-6">Services</p>
                    <ul className="grid grid-cols-1 gap-3">
                        {SERVICES.slice(0, 6).map((s) => (
                            <li key={s.slug}>
                                <Link
                                    to={`/services#${s.slug}`}
                                    className="text-white/80 hover:text-white text-sm nav-link"
                                >
                                    {s.short}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="md:col-span-3">
                    <p className="overline text-white/50 mb-6">Studio</p>
                    <ul className="space-y-4 text-sm text-white/80">
                        <li className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                            <span>{COMPANY.address}</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="w-4 h-4" />
                            <a
                                data-testid="footer-email"
                                href={`mailto:${COMPANY.email}`}
                                className="hover:text-white nav-link"
                            >
                                {COMPANY.email}
                            </a>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="w-4 h-4" />
                            <a
                                data-testid="footer-phone"
                                href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`}
                                className="hover:text-white nav-link"
                            >
                                {COMPANY.phone}
                            </a>
                        </li>
                        <li className="text-white/50">{COMPANY.hours}</li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-xs text-white/50">
                    <p>© {new Date().getFullYear()} Raybotix AER. All rights reserved.</p>
                    <p className="tracking-[0.2em] uppercase">
                        Ahmedabad · India · Since 2019
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
