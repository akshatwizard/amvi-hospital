import PageHero from '@/shared/page-hero'

export default function FollicularMonitoringHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Follicular Monitoring & Ovulation Tracking"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "Follicular Monitoring" },
            ]}
            image="/images/gallery/ultrasound-scan-room.webp"
            imageAlt="Ultrasound scan room at AMVI Hospitals"
        />
    )
}