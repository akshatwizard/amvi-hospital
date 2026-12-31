import PageHero from '@/shared/page-hero'

export default function ForcepsDeliveryHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Forceps Delivery — Assisted Vaginal Birth"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "Forceps Delivery" },
            ]}
            image="/images/gallery/labour-delivery-room-2.webp"
            imageAlt="Labour and delivery room at AMVI Hospitals"
        />
    )
}