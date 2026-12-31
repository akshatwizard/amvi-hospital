import PageHero from '@/shared/page-hero'

export default function OvulationInductionHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Ovulation Induction for Irregular Cycles"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "Ovulation Induction" },
            ]}
            image="/images/gallery/ultrasound-scan-room.webp"
            imageAlt="Ultrasound scan room at AMVI Hospitals"
        />
    )
}