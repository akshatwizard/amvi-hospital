import PageHero from '@/shared/page-hero'

export default function EndometriosisHero() {
    return (
        <PageHero
            eyebrow="Endometriosis"
            title="Endometriosis Treatment in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Gynaecology", href: "/gynaecology" },
                { label: "Endometriosis" },
            ]}
            image="/images/gallery/laparoscopic-surgery-theatre.webp"
            imageAlt="Laparoscopic surgery theatre at AMVI Hospitals"
        />
    )
}