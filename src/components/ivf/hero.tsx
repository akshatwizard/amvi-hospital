import PageHero from '@/shared/page-hero'

export default function IvfHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="IVF Treatment in Hyderabad — Advanced Fertility Care"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility" },
                { label: "IVF" },
            ]}
            image="/images/gallery/ivf-lab-laminar-flow-workstation.webp"
            imageAlt="IVF laboratory laminar flow workstation at AMVI Hospitals"
        />
    )
}