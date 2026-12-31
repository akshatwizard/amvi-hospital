import PageHero from '@/shared/page-hero'

export default function CesareanDeliveryHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Cesarean Delivery — C-Section Birth Procedure"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "Cesarean Delivery" },
            ]}
            image="/images/gallery/operation-theatre-anaesthesia-workstation.webp"
            imageAlt="Operation theatre with anaesthesia workstation at AMVI Hospitals"
        />
    )
}