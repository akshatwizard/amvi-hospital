import PageHero from '@/shared/page-hero'

export default function PrePregnancyCounsellingHero() {
    return (
        <PageHero
            eyebrow="Maternity"
            title="Pre-Pregnancy Counselling — Plan for a Healthy Pregnancy"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Maternity", href: "/maternity" },
                { label: "Pre-Pregnancy Counselling" },
            ]}
            image="/images/gallery/private-patient-room.webp"
            imageAlt="Private patient room at AMVI Hospitals"
        />
    )
}