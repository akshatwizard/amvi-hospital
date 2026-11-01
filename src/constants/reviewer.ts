import { leadDoctor } from "./doctors"

// Credentials shown in the "Written & medically reviewed by" line on treatment
// pages. The registration number (from leadDoctor.registration in doctors.ts)
// is added automatically once it is filled in, as required by the NMC
// Guidelines on Ethical Advertising and Public Communication (6 Oct 2026).
export const reviewerCredentials = [
    "MBBS · MS (Obstetrics & Gynaecology) · Fellowship in Reproductive Medicine · 20+ years of clinical experience",
    leadDoctor.registration,
].filter(Boolean).join(" · ")
