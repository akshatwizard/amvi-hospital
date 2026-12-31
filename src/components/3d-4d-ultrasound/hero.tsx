import PageHero from '@/shared/page-hero'

export default function UltrasoundHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="3D/4D Ultrasound — Real-Time Imaging of the Fetus"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "3D/4D Ultrasound" },
            ]}
            image="/images/gallery/ultrasound-scan-room.webp"
            imageAlt="Ultrasound scan room at AMVI Hospitals"
        />
    )
}