import PageHero from '@/shared/page-hero'

export default function IvfHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="IVF Treatment in Hyderabad — Advanced Fertility Care"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "IVF" },
            ]}
            image="/images/gallery/ivf-lab-workstation-microscope.webp"
            imageAlt="IVF laboratory workstation with microscope at AMVI Hospitals"
        />
    )
}