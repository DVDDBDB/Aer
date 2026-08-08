import React, { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS } from "../data/site";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setOpen(false);
    }, [location.pathname]);

    return (
        <>
            <header
                data-testid="site-navbar"
                className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
                    scrolled
                        ? "bg-white/75 backdrop-blur-xl border-b border-black/10"
                        : "bg-transparent"
                }`}
            >
                <nav className="max-w-[1600px] mx-auto flex items-center justify-between px-6 md:px-12 py-5">
                    <Logo />

                    <ul className="hidden lg:flex items-center gap-10">
                        {NAV_LINKS.map((l) => (
                            <li key={l.href}>
                                <NavLink
                                    to={l.href}
                                    end={l.href === "/"}
                                    data-testid={`nav-link-${l.label
                                        .toLowerCase()
                                        .replace(/\s+/g, "-")}`}
                                    className={({ isActive }) =>
                                        `nav-link text-[13px] tracking-[0.14em] uppercase font-medium ${
                                            isActive
                                                ? "active text-black"
                                                : "text-black/70 hover:text-black"
                                        }`
                                    }
                                >
                                    {l.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-3">
                        <Link
                            to="/get-a-quote"
                            data-testid="nav-cta-quote"
                            className="hidden md:inline-flex items-center gap-2 border border-black px-5 py-3 text-[12px] tracking-[0.16em] uppercase font-semibold hover:bg-black hover:text-white transition-colors duration-300"
                        >
                            Get a Quote
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                        <button
                            data-testid="nav-mobile-toggle"
                            aria-label="Toggle menu"
                            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-black"
                            onClick={() => setOpen((v) => !v)}
                        >
                            {open ? (
                                <X className="w-5 h-5" />
                            ) : (
                                <Menu className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile drawer */}
            <div
                data-testid="mobile-menu"
                className={`fixed inset-0 z-40 bg-black text-white transition-transform duration-500 lg:hidden ${
                    open ? "translate-y-0" : "-translate-y-full"
                }`}
            >
                <div className="h-full flex flex-col justify-between pt-24 pb-12 px-6">
                    <ul className="flex flex-col gap-6">
                        {NAV_LINKS.map((l, i) => (
                            <li
                                key={l.href}
                                style={{
                                    transitionDelay: `${100 + i * 60}ms`,
                                }}
                                className={`transform transition-all duration-500 ${
                                    open
                                        ? "opacity-100 translate-x-0"
                                        : "opacity-0 -translate-x-6"
                                }`}
                            >
                                <NavLink
                                    to={l.href}
                                    end={l.href === "/"}
                                    data-testid={`mobile-nav-link-${l.label
                                        .toLowerCase()
                                        .replace(/\s+/g, "-")}`}
                                    className="font-display text-5xl font-black tracking-tight"
                                >
                                    {l.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                    <Link
                        to="/get-a-quote"
                        data-testid="mobile-cta-quote"
                        className="inline-flex items-center justify-between w-full border border-white/60 px-6 py-5 text-sm tracking-[0.16em] uppercase font-semibold hover:bg-white hover:text-black transition"
                    >
                        Get a Quote <ArrowUpRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </>
    );
};

export default Navbar;
