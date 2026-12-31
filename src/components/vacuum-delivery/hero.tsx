import PageHero from '@/shared/page-hero'

export default function VacuumDeliveryHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Vacuum Delivery — Assisted Vaginal Birth"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "Vacuum Delivery" },
            ]}
            image="/images/gallery/labour-delivery-room-2.webp"
            imageAlt="Labour and delivery room at AMVI Hospitals"
        />
    )
}