import PageHero from '@/shared/page-hero'

export default function NormalDeliveryHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Normal Delivery — Natural Vaginal Childbirth"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "Normal Delivery" },
            ]}
            image="/images/gallery/labour-delivery-room.webp"
            imageAlt="Labour and delivery room at AMVI Hospitals"
        />
    )
}