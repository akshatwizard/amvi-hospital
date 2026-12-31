import PageHero from '@/shared/page-hero'

export default function OligospermiaHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Low Sperm Count (Oligospermia) Treatment"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "Oligospermia" },
            ]}
            image="/images/gallery/andrology-lab-centrifuge-microscope.webp"
            imageAlt="Andrology laboratory with centrifuge and microscope at AMVI Hospitals"
        />
    )
}