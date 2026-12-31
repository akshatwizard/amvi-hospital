import PageHero from '@/shared/page-hero'

export default function LaparoscopicHysterectomyHero() {
    return (
        <PageHero
            eyebrow="Laparoscopic Surgery"
            title="Laparoscopic Hysterectomy in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Laparoscopic Surgery", href: "/laparoscopy" },
                { label: "Hysterectomy" },
            ]}
            image="/images/gallery/operation-theatre-laparoscopy-tower.webp"
            imageAlt="Operation theatre with laparoscopy equipment at AMVI Hospitals"
        />
    )
}