import React from "react";
import { WHATSAPP } from "../data/site";

const WhatsAppFAB = () => {
    const message =
        "Hi Raybotix AER, I'd like to explore working together. Could we start a conversation?";
    return (
        <a
            data-testid="whatsapp-fab"
            href={WHATSAPP(message)}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Raybotix AER on WhatsApp"
            className="fixed z-40 bottom-24 md:bottom-8 right-4 md:right-8 group"
        >
            <span className="absolute -inset-3 rounded-full bg-black/5 group-hover:bg-black/10 transition" />
            <span className="relative flex items-center gap-3 bg-black text-white px-5 py-4 border border-black shadow-[0_10px_30px_rgba(0,0,0,0.2)] hover:bg-white hover:text-black transition">
                {/* Simple WhatsApp glyph */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-5 h-5"
                    fill="currentColor"
                    aria-hidden
                >
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.02 0C5.4 0 .04 5.36.04 11.98c0 2.11.55 4.17 1.6 5.98L0 24l6.22-1.63a11.9 11.9 0 0 0 5.8 1.48h.01c6.62 0 11.98-5.36 11.98-11.98 0-3.2-1.25-6.21-3.49-8.39ZM12.03 21.3h-.01a9.3 9.3 0 0 1-4.74-1.3l-.34-.2-3.7.97.99-3.6-.22-.37a9.32 9.32 0 1 1 17.32-4.83c0 5.15-4.19 9.33-9.3 9.33Zm5.36-6.98c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.14-.66.15-.2.29-.76.96-.93 1.16-.17.19-.34.22-.63.07-.29-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.03-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.66-1.58-.9-2.16-.24-.57-.48-.5-.66-.51h-.56c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.4 0 1.41 1.03 2.78 1.17 2.97.14.19 2.03 3.1 4.93 4.34.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.12.56-.08 1.74-.71 1.98-1.4.25-.68.25-1.27.17-1.4-.07-.13-.26-.2-.55-.35Z" />
                </svg>
                <span className="text-[12px] tracking-[0.18em] uppercase font-semibold">
                    Chat on WhatsApp
                </span>
            </span>
        </a>
    );
};

export default WhatsAppFAB;
