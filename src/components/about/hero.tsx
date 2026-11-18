import PageHero from '@/shared/page-hero'

export default function AboutHero() {
    return (
        <PageHero
            eyebrow="About"
            title="About AMVI Hospital"
            description="A fertility and maternity hospital in Hyderabad — IVF and fertility care, pregnancy and delivery, and women's health, all under one roof. Open 24/7."
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "About AMVI Hospital" }]}
            image="/images/gallery/newborn-radiant-warmer.webp"
            imageAlt="Newborn radiant warmer at AMVI Hospitals"
            cta={{ label: "Book a consultation", href: "/contact" }}
        />
    )
}