// Content restored from the hospital's previous website in Batch 10. Keyed by
// page path and shown by <ExtraSections path="…" /> through extraSections()
// (extra-content.ts). Rewritten in plain wording; success-rate figures, rating
// counts, "1,000+" claims, other-hospital names and unverified testimonials
// from the old pages were left out.
import type { ExtraSection } from "./extra-content"

export const extraSections2: Record<string, ExtraSection[]> = {
    "/infertility/male/azoospermia": [
        {
            heading: "How does a man know if he has azoospermia?",
            paragraphs: [
                "Azoospermia rarely causes symptoms a man would notice, so most men find out only when a couple has trouble conceiving. Confirming it usually follows these steps:",
            ],
            bullets: [
                "Difficulty conceiving: no pregnancy after a year of regular, unprotected intercourse is the usual reason to get tested.",
                "First semen analysis: a sample is examined in the lab to check whether any sperm are present.",
                "Repeat semen test: azoospermia is confirmed only when no sperm are found in two separate samples.",
                "Medical history and examination: the doctor looks for past illnesses, surgery, injuries or signs that point to a cause.",
                "Hormone blood tests: these check the hormones that control sperm production.",
                "Ultrasound, MRI or genetic tests: used when needed to look for a blockage or a genetic cause.",
            ],
            outro: "Knowing the cause decides the treatment. A blockage can often be bypassed or repaired with microsurgery (men whose azoospermia follows a vasectomy tend to do best), while a production problem may still leave sperm inside the testicle that can be retrieved and used for IVF with ICSI.",
        },
    ],

    "/laparoscopy/myomectomy": [
        {
            heading: "Who is a good candidate for laparoscopic myomectomy?",
            paragraphs: [
                "Laparoscopic myomectomy suits women whose fibroids are causing problems and who want to keep their uterus. That includes heavy bleeding that disrupts daily life or causes anaemia, pelvic pain or a feeling of pressure, and a visibly enlarged abdomen from large fibroids.",
                "It is also advised when fibroids distort the inside of the uterus and may stop an embryo from implanting, when fibroids are linked to repeated miscarriages, and when medicines have not shrunk the fibroids or controlled the symptoms. Because the uterus is preserved and recovery is quicker than with open surgery, it is often the preferred option for women planning a pregnancy.",
            ],
        },
    ],

    "/laparoscopy/diagnostic-laparoscopy": [
        {
            heading: "Questions to ask your surgeon",
            paragraphs: [
                "This page is a guide and does not replace a conversation with your surgeon. Before the procedure, it helps to ask:",
            ],
            bullets: [
                "Why a diagnostic laparoscopy is advised in your case, and whether other tests could answer the same question",
                "Which type of anaesthesia will be used, and how long you will stay in hospital",
                "What happens if the surgeon finds a problem that can be treated during the same procedure",
                "The surgeon's experience with the procedure",
                "The expected cost, and what your insurance will cover",
                "When to come back for follow-up, and whom to call if you have questions after going home",
            ],
        },
    ],

    // Area pages: local introductions from the old "fertility & maternity
    // centre near …" pages.
    "/location/shaikpet": [
        {
            heading: "Fertility & IVF care near Shaikpet",
            paragraphs: [
                "Shaikpet sits between Tolichowki, Banjara Hills and Jubilee Hills, and many of its families prefer specialist care close to home. AMVI Hospitals' Attapur branch is a short drive away and serves women from Shaikpet, Banjara Hills and Jubilee Hills.",
                "The Attapur branch is led by Dr. Shaivalini Kamarapu, a fellowship-trained reproductive medicine specialist with more than 20 years of experience. Her team looks after the whole journey, from the first fertility consultation and tests to IUI, IVF, pregnancy care and delivery, alongside gynaecology, laparoscopy, cosmetic gynaecology and gynaecological cancer care.",
            ],
        },
    ],
    "/location/tolichowki": [
        {
            heading: "Fertility & IVF care near Tolichowki",
            paragraphs: [
                "Tolichowki is a long-established residential area in west Hyderabad, and AMVI Hospitals' Attapur branch is about 4 km away. It is the nearest AMVI branch for women in Tolichowki, Shaikpet, Mehdipatnam and Rethibowli.",
                "Led by Dr. Shaivalini Kamarapu, a gynaecologist and fertility specialist with more than 20 years of experience, the Attapur team handles everything from routine check-ups, irregular periods and PCOS to high-risk pregnancy care and advanced fertility treatment, including IVF and ICSI.",
            ],
        },
    ],
    "/location/financial-district": [
        {
            heading: "IVF & fertility care near the Financial District",
            paragraphs: [
                "If you live or work in the Financial District, AMVI Hospitals' Puppalaguda branch is about 6 km away along the Nanakramguda–Puppalaguda road. The branch also serves patients from Nanakramguda, Manikonda, Gachibowli, Kondapur and HITEC City.",
                "Whether you are just starting to look into fertility, want a second opinion, or are ready to begin IVF, the team led by Dr. Shaivalini Kamarapu offers consultations, diagnostic tests and the full range of treatment, including IUI, ICSI, PCOS care and complete maternity care, in one place.",
            ],
        },
    ],
    "/location/nanakramguda": [
        {
            heading: "Fertility & IVF care near Nanakramguda",
            paragraphs: [
                "Nanakramguda is one of Hyderabad's fastest-growing residential and business areas, home to many young working couples. AMVI Hospitals' Puppalaguda branch is about 5 km away and is easy to reach from Nanakramguda, the Financial District, Kokapet and Puppalaguda village.",
                "Dr. Shaivalini Kamarapu, a gynaecologist and fertility specialist with more than 20 years of experience, leads a team that covers the whole journey: the first fertility consultation, IVF, pregnancy care, delivery and care after birth.",
            ],
        },
    ],
    "/location/kokapet": [
        {
            heading: "Fertility & IVF care near Kokapet",
            paragraphs: [
                "Kokapet is one of Hyderabad's newer residential areas and is growing quickly. AMVI Hospitals' Puppalaguda branch is just off the Narsingi–Puppalaguda main road, a comfortable drive from Kokapet, Narsingi, Manikonda, the Financial District and Nanakramguda.",
                "Dr. Shaivalini Kamarapu and her team offer the complete range of fertility and maternity care: ovulation induction and IUI for early fertility concerns, IVF with ICSI for more complex cases, and full antenatal care and delivery.",
            ],
        },
    ],
}
