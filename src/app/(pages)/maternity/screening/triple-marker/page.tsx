import type { Metadata } from "next"
import TripleMarkerHero from "@/components/triple-marker/hero"
import TripleMarkerContent from "@/components/triple-marker/content"

export const metadata: Metadata = {
    title: "Triple Marker Test in Pregnancy, Hyderabad | AMVI Hospitals",
    description:
        "Triple marker test in pregnancy at AMVI Hospitals, Hyderabad: second-trimester screening for Down syndrome, Trisomy 18 and certain birth defects.",
    alternates: {
        canonical: "/maternity/screening/triple-marker",
    },
}

export default function TripleMarkerPage() {
    return (
        <main>
            <TripleMarkerHero />
            <TripleMarkerContent />
        </main>
    )
}