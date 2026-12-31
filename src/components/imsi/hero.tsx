import PageHero from '@/shared/page-hero'

export default function ImsiHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="IMSI Fertility Treatment — Precise Sperm Selection"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "IMSI" },
            ]}
            image="/images/gallery/andrology-lab-centrifuge-microscope.webp"
            imageAlt="Andrology laboratory with centrifuge and microscope at AMVI Hospitals"
        />
    )
}