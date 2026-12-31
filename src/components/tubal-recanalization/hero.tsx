import PageHero from '@/shared/page-hero'

export default function TubalRecanalizationHero() {
    return (
        <PageHero
            eyebrow="Laparoscopic Surgery"
            title="Tubal Recanalization in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Laparoscopic Surgery", href: "/laparoscopy" },
                { label: "Tubal Recanalization" },
            ]}
            image="/images/gallery/laparoscopic-surgery-theatre.webp"
            imageAlt="Laparoscopic surgery theatre at AMVI Hospitals"
        />
    )
}