import type { Metadata } from "next";
import { PenLine, ShieldCheck, Star } from "lucide-react";
import PageHero from "@/shared/page-hero";
import { Section, Wrapper } from "@/shared/sections";
import ContactBanner from "@/components/home/contact_banner";
import { googleReviewLinks } from "@/constants/social";

export const metadata: Metadata = {
    title: "Patient Reviews | AMVI Hospitals Hyderabad",
    description:
        "Read independent Google reviews of AMVI Hospitals' Puppalaguda and Attapur branches in Hyderabad, or share feedback about your care.",
    alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
    return (
        <main>
            <PageHero
                eyebrow="Patient Guide"
                title="Patient Reviews"
                description="Where to read independent reviews of AMVI Hospitals on Google, or share feedback about your care."
                breadcrumbs={[{ label: "Home", href: "/" }, { label: "Patient Guide", href: "/patient-guide" }, { label: "Reviews" }]}
            />
            <Section className='bg-petal-white'>
                <Wrapper>
                    <div className='grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-12 items-start'>
                        <div className='rounded-card bg-rose-700 text-petal-white p-7 md:p-8 flex flex-col gap-4'>
                            <ShieldCheck size={28} className='text-rose-100' aria-hidden="true" />
                            <h2 className='font-serif text-2xl md:text-3xl leading-tight'>Independent reviews, on Google</h2>
                            <p className='text-sm text-rose-100/90 leading-relaxed'>
                                In line with the National Medical Commission&apos;s guidelines on ethical advertising
                                (October 2026), we do not publish patient testimonials on this website. Reviews written
                                by patients are available on the Google Business Profile of each branch.
                            </p>
                        </div>
                        <div className='grid sm:grid-cols-2 gap-6'>
                            {googleReviewLinks.map((b) => (
                                <div key={b.branch} className='rounded-card border border-rose-100 bg-white p-6 flex flex-col gap-4'>
                                    <h2 className='font-serif text-xl text-plum-ink'>AMVI Hospitals, {b.branch}</h2>
                                    <a href={b.href} target="_blank" rel="noopener noreferrer" className='inline-flex items-center justify-center gap-2 rounded-full bg-rose-700 hover:bg-rose-800 text-petal-white text-sm px-5 py-2.5 transition-colors'>
                                        <Star size={15} aria-hidden="true" /> Read Google reviews
                                    </a>
                                    <a href={b.href} target="_blank" rel="noopener noreferrer" className='inline-flex items-center justify-center gap-2 rounded-full border border-rose-200 text-rose-700 hover:bg-rose-50 text-sm px-5 py-2.5 transition-colors'>
                                        <PenLine size={15} aria-hidden="true" /> Share your feedback
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </Wrapper>
            </Section>
            <ContactBanner />
        </main>
    );
}
