import { SITE_URL, SITE_NAME } from "@/lib/site"
import { locations } from "@/constants/locations"
import { socialLinks } from "@/constants/social"

// schema.org data describing the hospital and its two branches.
// Shown to Google on every page so it can connect the site to the
// Google Business Profiles and show branch details in search.
// No review/rating markup on purpose: Google does not allow businesses to
// mark up reviews about themselves.

const openingHours = [
    {
        "@type": "OpeningHoursSpecification",
        // Open 24/7 (confirmed by the hospital, Oct 2026)
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
    },
]

const mapsUrl = (branch: string) => locations.find((l) => l.name === branch)?.mapsUrl

// Values must come from schema.org's MedicalSpecialty list ("Fertility" is not one).
const medicalSpecialty = ["Gynecologic", "Obstetric", "Surgical", "Pediatric", "Radiography"]

export const hospitalSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/images/gallery/hospital-building-front.webp`,
    logo: `${SITE_URL}/images/logo/amvi-logo.png`,
    telephone: "+91-91000-09669",
    email: "amvihospitals@gmail.com",
    // Official social profiles, so Google can link them to the hospital
    sameAs: Object.values(socialLinks).filter(Boolean),
    medicalSpecialty,
    description:
        "Women's hospital in Hyderabad offering IVF and fertility treatment, maternity care, gynaecology, laparoscopic surgery and cosmetic gynaecology.",
    department: [
        {
            "@type": "MedicalClinic",
            "@id": `${SITE_URL}/#branch-puppalaguda`,
            name: `${SITE_NAME} — Puppalaguda`,
            url: `${SITE_URL}/location/puppalaguda`,
            hasMap: mapsUrl("Puppalaguda"),
            telephone: "+91-91000-09669",
            medicalSpecialty,
            openingHoursSpecification: openingHours,
            address: {
                "@type": "PostalAddress",
                streetAddress:
                    "Hallmark Empyrean Commercial Complex, Narsingi-Puppalaguda Main Road, opposite Sloka School",
                addressLocality: "Puppalaguda, Hyderabad",
                addressRegion: "Telangana",
                postalCode: "500089",
                addressCountry: "IN",
            },
        },
        {
            "@type": "MedicalClinic",
            "@id": `${SITE_URL}/#branch-attapur`,
            name: `${SITE_NAME} — Attapur`,
            url: `${SITE_URL}/location/attapur`,
            hasMap: mapsUrl("Attapur"),
            telephone: "+91-80088-42200",
            medicalSpecialty,
            openingHoursSpecification: openingHours,
            address: {
                "@type": "PostalAddress",
                streetAddress:
                    "Pillar No. 160, 3rd Floor, Survey No. 369, Plot No. 267/268, Rajendra Nagar Road",
                addressLocality: "Attapur, Hyderabad",
                addressRegion: "Telangana",
                postalCode: "500048",
                addressCountry: "IN",
            },
        },
    ],
}

// Homepage only: tells Google the site name to show in results.
export const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: "AMVI Hospital",
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
}
