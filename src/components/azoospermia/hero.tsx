import PageHero from '@/shared/page-hero'

export default function AzoospermiaHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Azoospermia (Zero Sperm Count) Treatment"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "Azoospermia" },
            ]}
            image="/images/gallery/andrology-lab-centrifuge-microscope.webp"
            imageAlt="Andrology laboratory with centrifuge and microscope at AMVI Hospitals"
        />
    )
}