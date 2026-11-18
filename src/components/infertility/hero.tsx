import PageHero from '@/shared/page-hero'

export default function InfertilityHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Infertility Evaluation & Treatment in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility" },
            ]}
            image="/images/gallery/ivf-lab-laminar-flow-workstation.webp"
            imageAlt="IVF laboratory laminar flow workstation at AMVI Hospitals"
        />
    )
}