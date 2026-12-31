import PageHero from '@/shared/page-hero'

export default function CystoscopyHero() {
    return (
        <PageHero
            eyebrow="Urogynecology"
            title="Cystoscopy Procedure — Diagnostic Urologic Examination"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Urogynecology", href: "/gynaecology/uro" },
                { label: "Cystoscopy" },
            ]}
            image="/images/gallery/operation-theatre-3.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}