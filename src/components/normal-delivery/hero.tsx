import PageHero from '@/shared/page-hero'

export default function NormalDeliveryHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Normal Delivery — Natural Vaginal Childbirth"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity" },
                { label: "Normal Delivery" },
            ]}
            image="/images/gallery/newborn-radiant-warmer.webp"
            imageAlt="Newborn radiant warmer at AMVI Hospitals"
        />
    )
}