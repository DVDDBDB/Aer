import React from "react";
import { Link } from "react-router-dom";

/**
 * Text-based logo for Raybotix AER.
 * Editorial serif treatment — the mark itself is typography.
 */
export const Logo = ({ variant = "dark", className = "" }) => {
    const color = variant === "light" ? "text-white" : "text-black";
    return (
        <Link
            to="/"
            data-testid="site-logo"
            aria-label="Raybotix AER — Home"
            className={`inline-flex items-baseline gap-2 group ${color} ${className}`}
        >
            <span className="font-display font-black tracking-tighter leading-none text-2xl md:text-[28px]">
                Raybotix
            </span>
            <span className="font-display italic font-light leading-none text-2xl md:text-[28px]">
                AER
            </span>
            <span
                aria-hidden
                className={`w-2 h-2 -translate-y-[2px] ${
                    variant === "light" ? "bg-white" : "bg-black"
                }`}
            />
        </Link>
    );
};

export default Logo;
