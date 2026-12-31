import PageHero from '@/shared/page-hero'

export default function PainlessDeliveryHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Painless Delivery — Epidural Analgesia for Labour"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "Painless Delivery" },
            ]}
            image="/images/gallery/labour-delivery-room-3.webp"
            imageAlt="Labour and delivery room at AMVI Hospitals"
        />
    )
}