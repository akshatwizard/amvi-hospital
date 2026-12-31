import PageHero from '@/shared/page-hero'

export default function BreastCancerHero() {
    return (
        <PageHero
            eyebrow="Gynecologic Cancers"
            title="Breast Cancer Treatment — Comprehensive Breast Care"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynecologic Cancers", href: "/gynaecology/cancers" },
                { label: "Breast Cancer" },
            ]}
            image="/images/gallery/operation-theatre-2.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}