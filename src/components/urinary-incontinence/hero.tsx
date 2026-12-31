import PageHero from '@/shared/page-hero'

export default function UrinaryIncontinenceHero() {
    return (
        <PageHero
            eyebrow="Urogynecology"
            title="Urinary Incontinence Treatment — Female Urology Care"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Urogynecology", href: "/gynaecology/uro" },
                { label: "Urinary Incontinence" },
            ]}
            image="/images/gallery/private-patient-room.webp"
            imageAlt="Private patient room at AMVI Hospitals"
        />
    )
}