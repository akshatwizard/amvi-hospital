import PageHero from '@/shared/page-hero'

export default function VaginalReconstructionHero() {
    return (
        <PageHero
            eyebrow="Cosmetic Gynecology"
            title="Vaginal Reconstruction in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Cosmetic Gynecology", href: "/cosmetic-gynecology" },
                { label: "Vaginal Reconstruction" },
            ]}
            image="/images/gallery/operation-theatre-1.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}