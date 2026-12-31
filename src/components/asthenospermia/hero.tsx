import PageHero from '@/shared/page-hero'

export default function AsthenospermiaHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Asthenospermia (Low Sperm Motility) Treatment"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "Asthenospermia" },
            ]}
            image="/images/gallery/andrology-lab-centrifuge-microscope.webp"
            imageAlt="Andrology laboratory with centrifuge and microscope at AMVI Hospitals"
        />
    )
}