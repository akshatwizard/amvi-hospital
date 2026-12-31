import PageHero from "@/shared/page-hero"

export default function QuadScreenHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Quad Screen Test — Prenatal Genetic Screening"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "Chromosome Test", href: "/maternity" },
                { label: "Quad Screen" },
            ]}
            image="/images/gallery/laboratory-analysers.webp"
            imageAlt="Laboratory analysers at AMVI Hospitals"
        />
    )
}