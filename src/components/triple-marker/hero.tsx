import PageHero from "@/shared/page-hero"

export default function TripleMarkerHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Triple Marker Test — Prenatal Screening"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "Chromosome Test", href: "/maternity" },
                { label: "Triple Marker Test" },
            ]}
            image="/images/gallery/laboratory-analysers.webp"
            imageAlt="Laboratory analysers at AMVI Hospitals"
        />
    )
}