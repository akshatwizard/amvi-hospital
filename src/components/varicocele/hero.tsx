import PageHero from '@/shared/page-hero'

export default function VaricoceleHero() {
    return (
        <PageHero
            eyebrow="Infertility"
            title="Varicocele Treatment in Hyderabad"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "Varicocele" },
            ]}
            image="/images/gallery/operation-theatre-2.webp"
            imageAlt="Operation theatre at AMVI Hospitals"
        />
    )
}