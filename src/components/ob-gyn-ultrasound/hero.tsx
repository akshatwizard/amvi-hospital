import PageHero from '@/shared/page-hero'

export default function ObGynUltrasoundHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Obstetrics & Gynecologic (OB-GYN) Ultrasound — Fetal Imaging"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "OB/GYN Ultrasound" },
            ]}
            image="/images/gallery/ultrasound-scan-room.webp"
            imageAlt="Ultrasound scan room at AMVI Hospitals"
        />
    )
}