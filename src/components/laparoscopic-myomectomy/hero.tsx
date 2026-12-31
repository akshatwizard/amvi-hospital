import PageHero from '@/shared/page-hero'

export default function LaparoscopicMyomectomyHero() {
    return (
        <PageHero
            eyebrow="Laparoscopic Surgery"
            title="Laparoscopic Myomectomy in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Laparoscopic Surgery", href: "/laparoscopy" },
                { label: "Myomectomy" },
            ]}
            image="/images/gallery/operation-theatre-laparoscopy-tower.webp"
            imageAlt="Operation theatre with laparoscopy equipment at AMVI Hospitals"
        />
    )
}