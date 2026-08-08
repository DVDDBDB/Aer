import React, { useState } from "react";
import { motion } from "framer-motion";
import {
    Mail,
    Phone,
    MapPin,
    ArrowUpRight,
    Facebook,
    Instagram,
    Linkedin,
} from "lucide-react";
import { COMPANY, WHATSAPP } from "../data/site";

const Contact = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        company: "",
        message: "",
    });

    const onChange = (e) =>
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

    const onSubmit = (e) => {
        e.preventDefault();
        const msg = `Hi Raybotix AER,

I'd like to get in touch.

• Name: ${form.name}
• Email: ${form.email}
• Company: ${form.company || "-"}

${form.message}`;
        window.open(WHATSAPP(msg), "_blank", "noopener,noreferrer");
    };

    return (
        <div data-testid="contact-page" className="pt-28 md:pt-36">
            <section className="px-6 md:px-12">
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-10">
                    <div className="col-span-12 md:col-span-3">
                        <p className="overline">Contact</p>
                    </div>
                    <div className="col-span-12 md:col-span-9">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="display-mega"
                        >
                            Let's{" "}
                            <span className="italic font-light">
                                start a conversation.
                            </span>
                        </motion.h1>
                    </div>
                </div>
            </section>

            <section className="px-6 md:px-12 py-24 md:py-32">
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-10">
                    {/* Info column */}
                    <div className="col-span-12 md:col-span-5">
                        <p className="overline">Studio</p>
                        <div className="mt-6 space-y-8">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-5 h-5 mt-1" />
                                <p
                                    data-testid="contact-address"
                                    className="text-lg leading-relaxed"
                                >
                                    {COMPANY.address}
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <Mail className="w-5 h-5" />
                                <a
                                    data-testid="contact-email"
                                    href={`mailto:${COMPANY.email}`}
                                    className="text-lg nav-link"
                                >
                                    {COMPANY.email}
                                </a>
                            </div>
                            <div className="flex items-center gap-4">
                                <Phone className="w-5 h-5" />
                                <a
                                    data-testid="contact-phone"
                                    href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`}
                                    className="text-lg nav-link"
                                >
                                    {COMPANY.phone}
                                </a>
                            </div>
                            <div className="text-black/60 pl-9">
                                {COMPANY.hours}
                            </div>
                        </div>

                        <div className="mt-12">
                            <p className="overline">Follow</p>
                            <div className="mt-4 flex items-center gap-3">
                                <a
                                    data-testid="contact-social-facebook"
                                    href={COMPANY.socials.facebook}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Facebook"
                                    className="w-11 h-11 border border-black inline-flex items-center justify-center hover:bg-black hover:text-white transition"
                                >
                                    <Facebook className="w-4 h-4" />
                                </a>
                                <a
                                    data-testid="contact-social-instagram"
                                    href={COMPANY.socials.instagram}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Instagram"
                                    className="w-11 h-11 border border-black inline-flex items-center justify-center hover:bg-black hover:text-white transition"
                                >
                                    <Instagram className="w-4 h-4" />
                                </a>
                                <a
                                    data-testid="contact-social-linkedin"
                                    href={COMPANY.socials.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                    className="w-11 h-11 border border-black inline-flex items-center justify-center hover:bg-black hover:text-white transition"
                                >
                                    <Linkedin className="w-4 h-4" />
                                </a>
                            </div>
                        </div>

                        <div className="mt-16 overflow-hidden border border-black/10 aspect-[4/3]">
                            <iframe
                                title="Raybotix AER — Ahmedabad Studio Map"
                                src="https://www.google.com/maps?q=Shivalik%20Business%20Centre%2C%20Rajpath%20Rangoli%20Rd%2C%20Bodakdev%2C%20Ahmedabad&output=embed"
                                className="w-full h-full grayscale contrast-125"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>

                    {/* Form column */}
                    <div className="col-span-12 md:col-span-7 md:pl-16">
                        <p className="overline">Send a note</p>
                        <p className="mt-4 text-black/70 text-base md:text-lg leading-relaxed max-w-xl">
                            Prefer chat? Submitting the form opens WhatsApp with
                            your details pre-filled so we can reply within a
                            business hour.
                        </p>

                        <form
                            data-testid="contact-form"
                            onSubmit={onSubmit}
                            className="mt-10 space-y-8"
                        >
                            <div className="grid md:grid-cols-2 gap-8">
                                <input
                                    data-testid="contact-name"
                                    name="name"
                                    required
                                    placeholder="Your name*"
                                    className="field"
                                    value={form.name}
                                    onChange={onChange}
                                />
                                <input
                                    data-testid="contact-emailinput"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="Email*"
                                    className="field"
                                    value={form.email}
                                    onChange={onChange}
                                />
                            </div>
                            <input
                                data-testid="contact-company"
                                name="company"
                                placeholder="Company (optional)"
                                className="field"
                                value={form.company}
                                onChange={onChange}
                            />
                            <textarea
                                data-testid="contact-message"
                                name="message"
                                required
                                rows="4"
                                placeholder="Tell us a little about your project*"
                                className="field"
                                value={form.message}
                                onChange={onChange}
                            />
                            <button
                                type="submit"
                                data-testid="contact-submit"
                                className="btn-ink"
                            >
                                Send via WhatsApp{" "}
                                <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
