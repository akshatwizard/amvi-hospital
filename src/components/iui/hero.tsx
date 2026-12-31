import PageHero from '@/shared/page-hero'

export default function IuiHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="IUI Treatment in Hyderabad — Intrauterine Insemination"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "IUI" },
            ]}
            image="/images/gallery/ivf-lab-laminar-flow-workstation.webp"
            imageAlt="IVF laboratory laminar flow workstation at AMVI Hospitals"
        />
    )
}