import PageHero from '@/shared/page-hero'

export default function EndometrialCancerHero() {
    return (
        <PageHero
            eyebrow="Gynecologic Cancers"
            title="Endometrial Cancer Treatment — Expert Gynecologic Oncologists"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynecologic Cancers", href: "/gynaecology/cancers" },
                { label: "Endometrial Cancer" },
            ]}
            image="/images/gallery/operation-theatre-3.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}