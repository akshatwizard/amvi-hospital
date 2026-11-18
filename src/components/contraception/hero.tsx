import PageHero from '@/shared/page-hero'

export default function ContraceptionHero() {
    return (
        <PageHero
            eyebrow="Contraception"
            title="Contraception & Birth Control Options in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynaecology", href: "/gynaecology" },
                { label: "Contraception" },
            ]}
            image="/images/gallery/private-patient-room.webp"
            imageAlt="Private patient room at AMVI Hospitals"
        />
    )
}