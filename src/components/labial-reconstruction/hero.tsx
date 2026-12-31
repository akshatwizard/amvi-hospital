import PageHero from '@/shared/page-hero'

export default function LabialReconstructionHero() {
    return (
        <PageHero
            eyebrow="Cosmetic Gynecology"
            title="Labial Reconstruction in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Cosmetic Gynecology", href: "/cosmetic-gynecology" },
                { label: "Labial Reconstruction" },
            ]}
            image="/images/gallery/operation-theatre-2.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}