import PageHero from '@/shared/page-hero'

export default function MaleInfertilityHero() {
    return (
        <PageHero
            eyebrow="Male Infertility"
            title="Male Infertility Treatment in Hyderabad — Causes, Tests & ICSI"
            description="40% of infertility cases involve a male factor. Straightforward testing, and treatment options for most diagnoses."
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Infertility", href: "/infertility" },
                { label: "Male Infertility" },
            ]}
            cta={{ label: "Book a consultation", href: "/contact" }}
            image="/images/gallery/ivf-lab-workstation-microscope.webp"
            imageAlt="Laboratory workstation with microscope at AMVI Hospitals"
        />
    )
}
