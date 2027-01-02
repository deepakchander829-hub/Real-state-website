import { useState } from "react";
import {
    MapPin,
    Phone,
    Mail,
    ShieldCheck,
    Send,
    CheckCircle2,
    BadgeCheck,
    Zap,
    Target,
    MessageCircle,
    Camera,
    Play,
    AtSign,
} from "lucide-react";

import Navbar from '../../Components/navbar';



const inputClasses =
    "mt-2 block h-12 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-base text-[#172033] placeholder:text-[#64748B]/70 transition hover:border-[#244F89]/40 focus:border-[#244F89] focus:bg-white focus:ring-2 focus:ring-[#244F89]/20 focus:outline-none";

const textareaClasses =
    "mt-2 block min-h-[120px] w-full resize-y rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-base text-[#172033] placeholder:text-[#64748B]/70 transition hover:border-[#244F89]/40 focus:border-[#244F89] focus:bg-white focus:ring-2 focus:ring-[#244F89]/20 focus:outline-none";

const labelClasses = "block text-sm font-semibold text-[#172033]";

const subjects = [
    "Buying a Property",
    "Selling a Property",
    "Renting a Property",
    "Property Consultation",
    "General Inquiry",
];

const contactDetails = [
    {
        icon: MapPin,
        title: "Our Office",
        value: "Chicago, Los Angeles",
        description: "Visit our office for a personal consultation.",
    },
    {
        icon: Phone,
        title: "Call Us",
        value: "+1 (559) 392-5009",
        href: "tel:+15593925009",
        description: "Our team is available to answer your questions.",
    },
    {
        icon: Mail,
        title: "Email Us",
        value: "agency@example.com",
        href: "mailto:agency@example.com",
        description: "Send us your queries and requirements.",
    },
];

const socialLinks = [
    { icon: MessageCircle, label: "Facebook" },
    { icon: Camera, label: "Instagram" },
    { icon: Play, label: "YouTube" },
    { icon: AtSign, label: "Twitter / X" },
];

const features = [
    {
        icon: BadgeCheck,
        title: "Expert Guidance",
        description:
            "Get professional guidance from experienced real-estate specialists.",
    },
    {
        icon: Zap,
        title: "Quick Response",
        description:
            "Our team aims to respond to your inquiries as quickly as possible.",
    },
    {
        icon: Target,
        title: "Personalized Solutions",
        description: "Find property solutions that match your needs and budget.",
    },
];

function ContactForm() {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ...previous, [name]: value }));
        setSubmitted(false);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setFormData({ fullName: "", email: "", phone: "", subject: "", message: "" });
        setSubmitted(true);
    };

    return (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-lg shadow-[#172033]/5 sm:p-8 lg:p-10">
            <h2 className="text-2xl font-bold text-[#172033] sm:text-3xl">
                Get In Touch
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Please enter your details and our team will get back to you shortly.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
                <div>
                    <label htmlFor="fullName" className={labelClasses}>
                        Full Name
                    </label>
                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={inputClasses}
                    />
                </div>

                <div>
                    <label htmlFor="email" className={labelClasses}>
                        Email Address
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className={inputClasses}
                    />
                </div>

                <div>
                    <label htmlFor="phone" className={labelClasses}>
                        Phone Number
                    </label>
                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        className={inputClasses}
                    />
                </div>

                <div>
                    <label htmlFor="subject" className={labelClasses}>
                        Subject
                    </label>
                    <select
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className={inputClasses}
                    >
                        <option value="" disabled>
                            Select a subject
                        </option>
                        {subjects.map((subject) => (
                            <option key={subject} value={subject}>
                                {subject}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="message" className={labelClasses}>
                        Message
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us a little bit about your property requirements..."
                        className={textareaClasses}
                    />
                </div>

                {submitted && (
                    <p
                        role="status"
                        className="flex items-center gap-2 rounded-xl border border-[#244F89]/20 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#244F89]"
                    >
                        <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
                        Thank you! Your message has been sent.
                    </p>
                )}

                <button
                    type="submit"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#244F89] px-6 text-base font-semibold text-white shadow-sm transition hover:bg-[#1C3B6D] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#244F89] focus-visible:ring-offset-2"
                >
                    Send Message
                    <Send size={17} aria-hidden="true" />
                </button>

                <p className="flex items-center justify-center gap-2 text-center text-xs leading-5 text-[#64748B]">
                    <ShieldCheck
                        size={15}
                        className="shrink-0 text-[#244F89]"
                        aria-hidden="true"
                    />
                    Your information is safe with us. We respect your privacy.
                </p>
            </form>
        </div>
    );
}

function ContactDetailsCard({
    icon: Icon,
    title,
    value,
    href,
    description,
    className = "",
}) {
    return (
        <article
            className={`rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7 ${className}`}
        >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#244F89]/10 text-[#244F89]">
                <Icon size={22} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-[#172033]">{title}</h3>
            {href ? (
                <a
                    href={href}
                    className="mt-2 inline-block break-all text-base font-semibold text-[#244F89] transition hover:text-[#1C3B6D] focus:outline-none focus-visible:underline"
                >
                    {value}
                </a>
            ) : (
                <p className="mt-2 text-base font-semibold text-[#244F89]">{value}</p>
            )}
            <p className="mt-3 text-sm leading-6 text-[#64748B]">{description}</p>
        </article>
    );
}

function FeatureCard({ icon: Icon, title, description }) {
    return (
        <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#244F89]/10 text-[#244F89]">
                <Icon size={22} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-[#172033]">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#64748B]">{description}</p>
        </article>
    );
}

const Contact = () => {


    return (


        <>


            <Navbar />
            <main className="w-full overflow-x-hidden bg-white text-[#64748B]">
                <section className="px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-14 lg:pt-20">
                    <div className="mx-auto max-w-7xl text-center">
                        <span
                            aria-hidden="true"
                            className="mx-auto mb-4 block h-1 w-12 rounded-full bg-[#244F89]"
                        />
                        <h1 className="text-3xl font-bold tracking-tight text-[#172033] sm:text-4xl lg:text-5xl">
                            Contact Us
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#64748B] sm:text-base">
                            Have questions about buying, selling, or renting a property? Our
                            team is here to help you.
                        </p>
                    </div>
                </section>

                <section className="px-4 pb-14 sm:px-6 sm:pb-16 lg:pb-20">
                    <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
                        <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-sm">
                            <img
                                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=85"
                                alt="Real-estate professionals reviewing property plans and a building model during a consultation"
                                loading="lazy"
                                className="aspect-[4/3] w-full object-cover sm:aspect-[16/10] lg:aspect-auto lg:h-full"
                            />
                        </div>
                        <ContactForm />
                    </div>
                </section>

                <section className="bg-[#F8FAFC] px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
                    <div className="mx-auto max-w-7xl">
                        <div className="mx-auto max-w-2xl text-center">
                            <span
                                aria-hidden="true"
                                className="mx-auto mb-4 block h-1 w-12 rounded-full bg-[#244F89]"
                            />
                            <h2 className="text-2xl font-bold text-[#172033] sm:text-3xl lg:text-4xl">
                                Connecting Near Or Far
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-[#64748B] sm:text-base">
                                Whether you are looking for your dream home, planning to sell your
                                property, or exploring investment opportunities, our experienced
                                team is ready to assist you.
                            </p>
                        </div>

                        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                            {contactDetails.map((detail, index) => (
                                <ContactDetailsCard
                                    key={detail.title}
                                    {...detail}
                                    className={index === 2 ? "md:col-span-2 lg:col-span-1" : ""}
                                />
                            ))}
                        </div>

                        <div className="mt-10 flex flex-col items-center justify-center gap-4 border-t border-[#E2E8F0] pt-8 sm:flex-row sm:gap-6">
                            <p className="text-sm font-semibold text-[#172033]">Follow Us</p>
                            <div className="flex flex-wrap items-center justify-center gap-3">
                                {socialLinks.map(({ icon: Icon, label }) => (
                                    <a
                                        key={label}
                                        href="#"
                                        aria-label={label}
                                        className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm font-medium text-[#244F89] shadow-sm transition hover:border-[#244F89] hover:bg-[#244F89] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#244F89] focus-visible:ring-offset-2"
                                    >
                                        <Icon size={17} aria-hidden="true" />
                                        <span>{label}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
                    <div className="mx-auto max-w-7xl">
                        <div className="mx-auto max-w-2xl text-center">
                            <span
                                aria-hidden="true"
                                className="mx-auto mb-4 block h-1 w-12 rounded-full bg-[#244F89]"
                            />
                            <h2 className="text-2xl font-bold text-[#172033] sm:text-3xl lg:text-4xl">
                                Find Our Location
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-[#64748B] sm:text-base">
                                Visit our office and connect with our real-estate experts.
                            </p>
                        </div>

                        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-sm">
                            <iframe
                                title="Google Map showing our Chicago office location"
                                src="https://www.google.com/maps?q=Chicago,+IL&output=embed"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                                className="h-[280px] w-full border-0 sm:h-[380px] lg:h-[460px]"
                            />
                        </div>
                    </div>
                </section>

                <section className="bg-[#F8FAFC] px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
                    <div className="mx-auto max-w-7xl">
                        <div className="mx-auto max-w-2xl text-center">
                            <span
                                aria-hidden="true"
                                className="mx-auto mb-4 block h-1 w-12 rounded-full bg-[#244F89]"
                            />
                            <h2 className="text-2xl font-bold text-[#172033] sm:text-3xl lg:text-4xl">
                                Why Connect With Our Team?
                            </h2>
                        </div>

                        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
                            {features.map((feature) => (
                                <FeatureCard key={feature.title} {...feature} />
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

export default Contact;
