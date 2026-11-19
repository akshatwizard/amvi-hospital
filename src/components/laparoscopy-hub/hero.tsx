import PageHero from '@/shared/page-hero'

export default function LaparoscopyHero() {
    return (
        <PageHero
            eyebrow="Laparoscopic Surgery"
            title="Laparoscopic Surgery in Hyderabad — Minimally Invasive Gynaecological Care"
            description="Keyhole surgery for fibroids, endometriosis, ovarian cysts and more — smaller incisions, less pain, faster recovery."
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "Laparoscopic Surgery" }]}
            cta={{ label: "Book a consultation", href: "/contact" }}
            image="/images/gallery/operation-theatre-laparoscopy-tower.webp"
            imageAlt="Operation theatre with laparoscopy equipment at AMVI Hospitals"
        />
    )
}
