import PageHero from '@/shared/page-hero'

export default function VulvarCancerHero() {
    return (
        <PageHero
            eyebrow="Gynecologic Cancers"
            title="Vulvar Cancer Treatment — Gynecologic Oncology Experts"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynecologic Cancers", href: "/gynaecology/cancers" },
                { label: "Vulvar Cancer" },
            ]}
            image="/images/gallery/operation-theatre-2.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}