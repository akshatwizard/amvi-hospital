import PageHero from '@/shared/page-hero'

export default function CervicalCancerHero() {
    return (
        <PageHero
            eyebrow="Gynecologic Cancers"
            title="Cervical Cancer Treatment — Expert Gynecologic Oncologists"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynecologic Cancers", href: "/gynaecology/cancers" },
                { label: "Cervical Cancer" },
            ]}
            image="/images/gallery/operation-theatre-1.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}