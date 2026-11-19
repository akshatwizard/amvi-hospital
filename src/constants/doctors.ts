// Doctor directory. Factual details only (NMC ethical advertising guidelines, 6 Oct 2026).
import { LeadDoctor, Doctor } from "@/types/doctor"

export const leadDoctor: LeadDoctor = {
    id: "dr-shaivalini",
    name: "Dr. Shaivalini Kamarapu",
    designation: "Senior Cosmetic Gynaecologist, Fertility Specialist & Robotic Surgeon",
    tagline: "IVF Specialist & Gynaecologist, Hyderabad",
    experience: "20+",
    image: "/images/doctor/dr-shaivalini-kamarapu.webp",
    // NMC guidelines (6 Oct 2026): add the medical council registration, e.g.
    // registration: "TSMC Reg. No. 12345",
    // It then appears on her profile and in the "medically reviewed by" line on every
    // treatment page. Add the same field to each doctor below.
    bio: "Dr. Shaivalini Kamarapu is a Senior Cosmetic Gynaecologist, Fertility Specialist, and Advanced Laparoscopic & Robotic Surgeon in Hyderabad, with over 20 years of experience in women's health, reproductive medicine and minimally invasive surgery. She is trained in robotic gynaecological surgery on the SSi Mantra Surgical Robotic System, in addition to laparoscopic, hysteroscopic and cosmetic gynaecological surgery. She is associated with Apollo Hospitals, Ankura Hospitals and Rainbow Hospitals, and founded AMVI Hospitals to bring accessible, evidence-based reproductive care to families across the city.",
    achievements: [
        "20+ years of experience across advanced laparoscopic surgery and infertility treatments, including IVF, ICSI, IUI and TESA.",
        "Skilled in laparoscopic and hysteroscopic procedures — diagnostic and operative hysteroscopy, tubal recanalization, ovarian cystectomy, laparoscopic myomectomy and total laparoscopic hysterectomy.",
        "Certified in cosmetic gynaecology, with training under specialists from the USA, France, Poland, India and Morocco.",
        "Exclusively specialises in vaginal laser surgery, including vaginoplasty, labiaplasty, hymenoplasty and laser vaginal rejuvenation.",
        "Visiting Assistant Professor at RVM Medical College, and previously served at a government hospital in Warangal.",
        "Active in clinical research, with national and international publications and conference faculty appearances.",
    ],
    research:
        "Clinical Study of Maternal and Perinatal Outcome in Relation to Birth Spacing Less Than Two Years and 2–4 Years",
    memberships: ["FOGSI", "American Association of Gynaecologic Laparoscopists", "IMA – Hyderabad"],
    expertise: [
        "IVF", "IUI", "ICSI", "PCOS / PCOD Management", "High-Risk Pregnancy",
        "Normal & Painless Delivery", "Laparoscopic Surgery", "Women's Health & Gynaecology",
    ],
    stats: [
        { label: "Years of experience", value: 20, suffix: "+" },
        { label: "AMVI branches", value: 2, suffix: "" },
        { label: "Professional memberships", value: 3, suffix: "" },
    ],
}

export const doctors: Doctor[] = [
    {
        id: "dr-gita-krishna",
        speciality: "radiology",
        name: "Dr. P Gita Krishna",
        designation: "MBBS, MDRD — Consultant Radiologist",
        experience: "12+",
        image: "/images/doctor/dr-gita-krishna.webp",
        bio: "A senior interventional radiologist with more than 12 years of experience and specialised training in all aspects of diagnostic tests and interventional radiology procedures. Her services include Doppler scans in pregnancy, growth scans, AFI and TVS scans, fetal Doppler, trimester and internal growth scans, NT and anomaly scans, TIFFA scans, breast scans, abdominal and pelvic scans, follicular scans and 3D/4D ultrasound.",
    },
    {
        id: "dr-ganesh",
        speciality: "paediatrics",
        name: "Dr. Ganesh",
        image: "/images/doctor/dr-ganesh.webp",
        designation: "MBBS, MD (Paediatrics), DCH — Senior Consultant Paediatrician",
        experience: "25+",
        bio: "A senior consultant paediatrician with more than 25 years of experience. He graduated from Kakatiya Medical College and completed his DCH and MD at Gandhi Medical College, Hyderabad. His expertise covers infant growth and development, nutrition counselling, newborn care, paediatric infections, vaccination and behavioural disorders, and he is experienced in caring for preterm and extremely preterm babies and performing therapeutic interventions.",
    },
    {
        id: "dr-sumanth",
        speciality: "internal-medicine",
        name: "Dr. Sumanth",
        image: "/images/doctor/dr-sumanth.webp",
        designation: "MD — Internal Medicine",
        experience: "12+",
        bio: "An internal medicine physician with 12 years of experience in diagnosing and managing a wide range of medical conditions. Known for his patient-centred approach, he takes time to listen, explain diagnoses and discuss personalised treatment options. His practice focuses on chronic diseases such as diabetes, hypertension and heart disease, as well as acute illness and preventive healthcare.",
    },
    {
        id: "dr-mohana-nandigam",
        speciality: "psychology",
        name: "Dr. Mohana Nandigam",
        designation: "Clinical Psychologist",
        experience: "12+",
        image: "/images/doctor/dr-mohana-nandigam.webp",
        bio: "A clinical psychologist with 12 years of practice in understanding mental processes and behaviour. She helps people manage emotional, psychological and behavioural challenges through evidence-based approaches such as cognitive behavioural therapy, with expertise in anxiety, depression and trauma, and focuses on accurate assessment and personalised treatment plans.",
    },
    {
        id: "sharanya-kamaraju",
        speciality: "genetics",
        name: "Sharanya Kamaraju",
        image: "/images/doctor/sharanya-kamaraju.webp",
        designation: "MSc, PG Diploma in Genetic Counselling — Senior Genetic Counsellor",
        experience: "3+",
        bio: "A senior genetic counsellor with an MSc in Neural and Cognitive Sciences and a Postgraduate Diploma in Genetic Counselling. She is certified by the Healthcare Sector Skill Council (HSSC) and as a Level II Genetic Counsellor by the Board of Genetic Counseling India (BGCI). With more than 3 years of practice, she specialises in reproductive genetics, prenatal counselling, and paediatric neurogenetics and oncology, supporting individuals and families through complex genetic conditions.",
    },
    {
        id: "dr-s-manish",
        speciality: "embryology",
        name: "Dr. S. Manish",
        image: "/images/doctor/dr-s-manish.webp",
        designation: "Junior Embryologist",
        experience: "1+",
        bio: "Skilled in IVF lab procedures, embryo culture and laboratory protocols, contributing to successful outcomes through precision and scientific rigour.",
    },
    {
        id: "dr-divya",
        speciality: "anaesthesia",
        name: "Dr. Divya",
        designation: "Senior Anesthetist",
        experience: "10+",
        image: "/images/doctor/dr-divya.webp",
        bio: "Extensive experience in obstetric and gynaecological anaesthesia, including painless epidural analgesia for labour and monitored anaesthesia care for infertility procedures.",
    },
    {
        id: "dr-sushmitha",
        speciality: "gynaecology",
        name: "Dr. Sushmitha",
        designation: "MBBS, DNB (OBG), Fellowship in Reproductive Medicine — Obstetrics & Gynaecology",
        experience: "3+",
        image: "/images/doctor/dr-sushmitha.webp",
        bio: "She completed her MBBS at RIMS Kadapa and her DNB in Obstetrics & Gynaecology in 2018, followed by a Fellowship in Reproductive Medicine in Bangalore (2019) and a Diploma Fellowship in ART & Reproductive Medicine from Kiel University, Germany. She has worked as an IVF consultant for 3 years and manages fertility problems including PCOS, premature ovarian insufficiency, endometriosis, tubal factors, Müllerian anomalies, poor ovarian reserve, male factor infertility and obesity-related infertility. Her research interests include poor ovarian reserve, unexplained infertility, fertility preservation and premature ovarian failure.",
    },
    {
        id: "dr-jampani-ravitheja",
        speciality: "orthopaedics",
        name: "Dr. Jampani Ravitheja",
        designation: "Consultant Orthopedic Surgeon",
        experience: "8+",
        image: "/images/doctor/dr-jampani-ravitheja.webp",
        bio: "An orthopaedic surgeon with more than 8 years of experience in orthopaedics and joint replacement surgery. He specialises in knee and hip replacement, arthroscopy, trauma surgery, paediatric orthopaedics, sports injury management and pelvi-acetabular surgery.",
    },
]