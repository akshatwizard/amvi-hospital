import PageHero from '@/shared/page-hero'

export default function ErectileDysfunctionHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Erectile Dysfunction Treatment in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "Erectile Dysfunction" },
            ]}
            image="/images/gallery/private-patient-room.webp"
            imageAlt="Private patient room at AMVI Hospitals"
        />
    )
}