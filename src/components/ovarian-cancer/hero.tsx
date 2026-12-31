import PageHero from '@/shared/page-hero'

export default function OvarianCancerHero() {
    return (
        <PageHero
            eyebrow="Gynecologic Cancers"
            title="Ovarian Cancer Treatment — Gynecologic Oncology Experts"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynecologic Cancers", href: "/gynaecology/cancers" },
                { label: "Ovarian Cancer" },
            ]}
            image="/images/gallery/laparoscopic-surgery-theatre.webp"
            imageAlt="Laparoscopic surgery theatre at AMVI Hospitals"
        />
    )
}