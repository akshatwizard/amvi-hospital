import PageHero from '@/shared/page-hero'

export default function IcsiHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="ICSI Treatment in Hyderabad — Advanced Solution for Male Infertility"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility" },
                { label: "ICSI" },
            ]}
            image="/images/gallery/ivf-lab-laminar-flow-workstation.webp"
            imageAlt="IVF laboratory laminar flow workstation at AMVI Hospitals"
        />
    )
}