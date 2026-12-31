import PageHero from '@/shared/page-hero'

export default function TummyTuckHero() {
    return (
        <PageHero
            eyebrow="Cosmetic Gynecology"
            title="Tummy Tuck Surgery — Abdominoplasty in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Cosmetic Gynecology", href: "/cosmetic-gynecology" },
                { label: "Tummy Tuck" },
            ]}
            image="/images/blog/what-is-monsplasty.webp"
            imageAlt="Surgeon marking the abdomen before body-contouring surgery"
        />
    )
}