import PageHero from '@/shared/page-hero'

export default function IvfFailureHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="IVF Failure — Understanding & Next Steps"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "IVF Failure" },
            ]}
            image="/images/gallery/ivf-lab-laminar-flow-workstation.webp"
            imageAlt="IVF laboratory laminar flow workstation at AMVI Hospitals"
        />
    )
}