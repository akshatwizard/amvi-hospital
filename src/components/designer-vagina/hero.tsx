import PageHero from '@/shared/page-hero'

export default function DesignerVaginaHero() {
    return (
        <PageHero
            eyebrow="Cosmetic Gynecology"
            title="Designer Vagina — Labiaplasty & Hymenoplasty in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Cosmetic Gynecology", href: "/cosmetic-gynecology" },
                { label: "Designer Vagina" },
            ]}
            image="/images/gallery/patient-room-bed.webp"
            imageAlt="Patient room at AMVI Hospitals"
        />
    )
}