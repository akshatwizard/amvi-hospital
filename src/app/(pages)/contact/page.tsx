import { Metadata } from 'next'
import ContactPage from '@/components/contact/contact_page'
import PageHero from '@/shared/page-hero'

export const metadata: Metadata = {
    title: "Contact Us & Book Appointment | AMVI Hospitals",
    description: "Reach AMVI Hospital's Puppalaguda and Attapur branches for gynaecology, fertility and maternity care. Book a consultation or call us directly.",
    openGraph: {
        title: "Contact Us & Book Appointment | AMVI Hospitals",
        description: "Reach AMVI Hospital's Puppalaguda and Attapur branches for gynaecology, fertility and maternity care. Book a consultation or call us directly.",
        url: "/contact",
        siteName: "AMVI Hospitals",
        type: "website",
    },
    alternates: {
        canonical: "/contact",
    },
}

export default function Contact() {
    return (
        <main>
            <PageHero
                eyebrow="Get in touch"
                title="Book a consultation"
                description="Fill out the form and our team will get back to you, or reach either branch directly using the details alongside."
                breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
                image="/images/infertility/follicular-monitoring-overview.png"
                imageAlt="Doctor talking with a pregnant patient during a consultation"
            />
            <ContactPage />
        </main>
    )
}