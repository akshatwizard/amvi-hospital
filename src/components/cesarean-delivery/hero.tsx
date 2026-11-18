import PageHero from '@/shared/page-hero'

export default function CesareanDeliveryHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Cesarean Delivery — C-Section Birth Procedure"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity" },
                { label: "Cesarean Delivery" },
            ]}
            image="/images/gallery/operation-theatre-1.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}