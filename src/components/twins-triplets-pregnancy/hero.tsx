import PageHero from '@/shared/page-hero'

export default function TwinsTripletsHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Twins or Triplets Pregnancy — Multiple Gestation Care"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "Twins / Triplet Pregnancy" },
            ]}
            image="/images/gallery/patient-room-with-sofa.webp"
            imageAlt="Patient room with a sofa for family at AMVI Hospitals"
        />
    )
}