import PageHero from '@/shared/page-hero'

export default function PicsiHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Physiological Intracytoplasmic Sperm Injection (PICSI)"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "PICSI" },
            ]}
            image="/images/gallery/ivf-lab-laminar-flow-workstation.webp"
            imageAlt="IVF laboratory laminar flow workstation at AMVI Hospitals"
        />
    )
}