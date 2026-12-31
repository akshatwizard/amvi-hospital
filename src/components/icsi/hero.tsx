import PageHero from '@/shared/page-hero'

export default function IcsiHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="ICSI Treatment in Hyderabad — Advanced Solution for Male Infertility"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "ICSI" },
            ]}
            image="/images/gallery/ivf-lab-workstation-microscope.webp"
            imageAlt="IVF laboratory workstation with microscope at AMVI Hospitals"
        />
    )
}