import type { Metadata } from "next";
import GynaecologyHero from "@/components/gynaecology/hero";
import GynaecologyOverview from "@/components/gynaecology/overview";
import GynaecologyConditions from "@/components/gynaecology/conditions";
import GynaecologySymptoms from "@/components/gynaecology/symptoms";
import AppointmentSteps from "@/components/gynaecology/appointment-steps";

export const metadata: Metadata = {
    title: "Gynaecologist & Women's Care in Hyderabad | AMVI Hospitals",
    description:
        "Gynaecology care in Hyderabad led by Dr. Shaivalini Kamarapu: PCOS, endometriosis, period problems, fibroids and more at AMVI Hospitals.",
    alternates: { canonical: "/gynaecology" },
};

export default function GynaecologyPage() {
    return (
        <main>
            <GynaecologyHero />
            <GynaecologyOverview />
            <GynaecologyConditions />
            <GynaecologySymptoms />
            <AppointmentSteps />
        </main>
    );
}