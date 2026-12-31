import PageHero from '@/shared/page-hero'

export default function StemCellIvfHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Stem Cell IVF Treatment — Regenerative Medicine Approach"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "Stem Cell IVF" },
            ]}
            image="/images/gallery/ivf-lab-laminar-flow-workstation.webp"
            imageAlt="IVF laboratory laminar flow workstation at AMVI Hospitals"
        />
    )
}