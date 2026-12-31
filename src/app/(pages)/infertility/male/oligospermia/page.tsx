import type { Metadata } from "next";
import OligospermiaHero from "@/components/oligospermia/hero";
import OligospermiaContent from "@/components/oligospermia/content";

export const metadata: Metadata = {
  title: "Low Sperm Count Treatment in Hyderabad | AMVI Hospitals",
  description:
    "Low sperm count (oligospermia) diagnosis and treatment at AMVI Hospitals, Hyderabad: from lifestyle guidance to IUI, IVF and ICSI.",
  alternates: { canonical: "/infertility/male/oligospermia" },
};

export default function OligospermiaPage() {
  return (
    <main>
      <OligospermiaHero />
      <OligospermiaContent />
    </main>
  );
}