import PageHero from '@/shared/page-hero'

export default function CasaHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Computer Assisted Semen Analysis (CASA)"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "CASA" },
            ]}
            image="/images/gallery/andrology-lab-centrifuge-microscope.webp"
            imageAlt="Andrology laboratory with centrifuge and microscope at AMVI Hospitals"
        />
    )
}