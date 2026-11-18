import PageHero from "@/shared/page-hero"

export default function BlogHero() {
    return (
        <PageHero
            eyebrow="Blogs"
            title="Health & Wellness Insights"
            breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Blog" },
            ]}
            image="/images/blog/vaginal-delivery-natural-birth-guide.webp"
            imageAlt="Mother holding her baby"
        />
    )
}