import type { Blog } from "./blogs"

// The 11 posts from the old website's /blogs/ section, restored at full length
// (they were previously short summaries). Titles and publish dates follow the
// old website. Wording is tidied, and the content follows the NMC Guidelines on
// Ethical Advertising (6 Oct 2026): no "best/leading/trusted" claims, birth or
// patient numbers, or testimonials. The "Fertility and Healthy Living" post on
// the old site was copied from another clinic's website, so it has been
// rewritten in AMVI's own words.
export const restoredBlogs: Blog[] = [
    {
        slug: "o-shot-and-g-shot-intimate-wellness",
        title: "An Innovative Step in Women's Intimate Wellness With O-Shot Treatment",
        excerpt:
            "What the O-Shot and G-Shot are, who they may help, how long results last, and what women should know about intimate piercings.",
        category: "Cosmetic Gynecology",
        date: "September 16, 2025",
        readTime: "6 min read",
        image: "/images/blog/o-shot-and-g-shot-intimate-wellness.webp",
        published: true,
        sections: [
            {
                heading: "Intimate wellness is part of women's health",
                paragraphs: [
                    "More women today see intimate wellness as part of their overall health, not something to put up with in silence. One option that has drawn attention is the O-Shot, a non-surgical treatment that uses the body's own healing factors to support sexual health and comfort. At AMVI Hospitals, Hyderabad, it is offered after a private consultation for women for whom it is suitable.",
                ],
            },
            {
                heading: "What is the O-Shot?",
                paragraphs: [
                    "The O-Shot uses platelet-rich plasma (PRP) prepared from a small sample of your own blood. PRP is rich in growth factors that help tissue repair and blood flow. It is injected into specific areas of the vagina and clitoral region to rejuvenate tissue, improve natural lubrication and support arousal.",
                    "The procedure takes about 30 to 45 minutes, the area is numbed beforehand, and most women return to their routine the same day.",
                ],
            },
            {
                heading: "Possible benefits",
                paragraphs: ["Results vary from woman to woman. Benefits women may notice include:"],
                bullets: [
                    "Improved sensitivity and arousal",
                    "Better natural lubrication and less discomfort during intercourse",
                    "Greater confidence and enjoyment of intimacy",
                    "Support for mild stress urinary incontinence",
                ],
            },
            {
                heading: "Who may benefit?",
                paragraphs: [
                    "Women with vaginal dryness, reduced sensitivity, changes after menopause or childbirth, or mild urinary leakage may be suitable. A gynaecologist will first check for other causes, such as infection or hormonal problems, that need different treatment.",
                ],
            },
            {
                heading: "The G-Shot (G-spot amplification)",
                paragraphs: [
                    "The G-spot is a sensitive area on the front wall of the vagina, and its responsiveness differs between women. G-spot amplification involves injecting a body-compatible filler into this area so that it becomes more prominent during intimacy. It is done under local numbing, takes less than 30 minutes, and does not need a hospital stay.",
                ],
                bullets: [
                    "May increase sensitivity and arousal",
                    "May make orgasm easier for some women",
                    "Quick, non-surgical procedure",
                ],
                after: [
                    "Results usually last four to six months, after which a repeat treatment can be considered. Like any procedure, it carries small risks, which your doctor will explain before you decide.",
                ],
            },
            {
                heading: "What women should know about clitoral hood piercings",
                paragraphs: [
                    "Some women choose intimate piercings for self-expression. Despite the name, the clitoris itself is rarely pierced because of the high risk of nerve damage. Piercings are usually placed in the clitoral hood instead.",
                ],
                bullets: [
                    "Vertical clitoral hood (VCH): the most common type, placed vertically above the clitoris, and usually quick to heal",
                    "Horizontal clitoral hood (HCH): placed sideways, mainly decorative, and suitable only for some anatomies",
                    "Clitoral glans piercing: through the clitoris itself, and rarely done because of serious risks",
                ],
                after: [
                    "If you choose a piercing, use an experienced professional and medical-grade jewellery, follow aftercare strictly, and avoid sexual activity and friction until it has healed. See a gynaecologist promptly if there is pain, swelling, discharge or fever.",
                ],
            },
            {
                heading: "Care at AMVI Hospitals",
                paragraphs: [
                    "Consultations are private and confidential. Your gynaecologist will discuss whether a treatment suits you, what results to expect, the risks and alternatives, and follow-up care, so that you can make an informed decision.",
                ],
            },
        ],
    },
    {
        slug: "endometriosis-diet-for-fertility",
        title: "Endometriosis Diet that Nourishes Your Body for Better Health & Fertility",
        excerpt:
            "How the right foods can ease inflammation and support fertility alongside endometriosis treatment, with five practical principles and answers to common questions.",
        category: "Women's Health",
        date: "August 19, 2025",
        readTime: "6 min read",
        image: "/images/blog/endometriosis-diet-for-fertility.webp",
        published: true,
        sections: [
            {
                heading: "Why diet matters in endometriosis",
                paragraphs: [
                    "Endometriosis affects millions of women worldwide, causing pelvic pain, tiredness and difficulty conceiving. Medical and surgical treatment remain central, but everyday choices, especially food, can make a real difference to how the condition feels.",
                    "Endometriosis is closely linked with chronic inflammation and hormonal imbalance. Some foods can fuel inflammation and worsen symptoms, while others help calm the body and support hormone balance. A good endometriosis diet is not about strict restriction. It is about choosing foods that support healing and work alongside fertility treatment or IVF when needed.",
                ],
            },
            {
                heading: "1. Focus on anti-inflammatory foods",
                paragraphs: [
                    "Fresh fruit, vegetables, whole grains, nuts and seeds are rich in antioxidants and vitamins. Spinach, berries, carrots and citrus fruits help fight free radicals and ease inflammation. Omega-3 fats from fish, flaxseed and walnuts may also help reduce pain and swelling.",
                ],
            },
            {
                heading: "2. Balance hormones with fibre",
                paragraphs: [
                    "Fibre helps the body clear excess oestrogen, which can otherwise worsen endometriosis symptoms. Lentils and beans, whole grains, broccoli and flaxseed support hormone balance and also improve digestion and reduce bloating.",
                ],
            },
            {
                heading: "3. Add magnesium and zinc",
                paragraphs: [
                    "Magnesium can ease muscle cramps and pain, while zinc supports ovulation and hormone regulation. Bananas, pumpkin seeds, beans and eggs are good sources.",
                ],
            },
            {
                heading: "4. Try a low-FODMAP approach if needed",
                paragraphs: [
                    "Many women with endometriosis also have bloating or constipation. A low-FODMAP diet, which cuts down on foods that ferment in the gut such as some dairy, onions and wheat, can bring relief. It should be done with professional guidance so that your diet stays balanced.",
                ],
            },
            {
                heading: "5. Limit inflammatory triggers",
                paragraphs: [
                    "Processed foods, excess sugar, caffeine, alcohol and red or processed meat can worsen inflammation. Reducing them may help with symptom control alongside treatment.",
                ],
            },
            {
                heading: "Diet and fertility",
                paragraphs: [
                    "Nutrition does not replace medical care, but it plays a useful supporting role. A well-planned diet can help reduce inflammation, regulate hormones and prepare the body for conception, including for women having fertility treatment or IVF.",
                    "Small, consistent changes make a difference. At AMVI Hospitals, we encourage women to see food as one part of their treatment plan, alongside the care their gynaecologist recommends.",
                ],
            },
        ],
        faqs: [
            { question: "Can diet alone cure endometriosis?", answer: "No. Diet cannot cure endometriosis, but it can reduce symptoms and support medical and surgical treatment." },
            { question: "How soon will I notice a difference?", answer: "Many women notice less bloating and pain and more energy within four to six weeks of consistent changes, though this varies." },
            { question: "Do I need to avoid dairy and gluten completely?", answer: "Not always. Some women feel better after reducing them, but it depends on individual tolerance. Notice how your body responds and discuss it with your doctor or dietitian." },
            { question: "How does nutrition support fertility?", answer: "A balanced diet supports hormone balance, egg quality and the health of the womb lining, which helps women who are also having fertility treatment or IVF." },
            { question: "Should I take supplements for endometriosis?", answer: "Supplements such as omega-3 or magnesium may help some women, but take them only under medical supervision to avoid imbalances." },
        ],
    },
    {
        slug: "cosmetic-gynecology-redefining-intimate-wellness",
        title: "Cosmetic Gynecology at AMVI Hospital – Redefining Women's Intimate Wellness",
        excerpt:
            "What cosmetic gynaecology is, who it can help, the procedures available at AMVI, how it links with fertility care, and what to expect in terms of safety and recovery.",
        category: "Cosmetic Gynecology",
        date: "July 24, 2025",
        readTime: "6 min read",
        image: "/images/blog/cosmetic-gynecology-redefining-intimate-wellness.webp",
        published: true,
        sections: [
            {
                heading: "A growing part of women's healthcare",
                paragraphs: [
                    "Women's health has come a long way. Concerns that were once kept silent are now openly discussed and treated. Cosmetic gynaecology is one of the fastest-growing areas, combining medical care with aesthetic techniques to improve how women feel physically, emotionally and intimately.",
                    "Every woman's journey through childbirth, ageing and hormonal change is different. At AMVI Hospitals, cosmetic gynaecology care is planned around each woman's concerns and goals.",
                ],
            },
            {
                heading: "What is cosmetic gynaecology?",
                paragraphs: [
                    "Cosmetic gynaecology covers surgical and non-surgical procedures that improve the function and appearance of the vaginal and vulval area: restoring tightness, improving sensation, or reshaping tissue for comfort.",
                    "For many women it is not about appearance alone. Discomfort, low confidence or intimacy problems after childbirth or with age can affect daily life, and treatment can help restore comfort and control over intimate health.",
                ],
            },
            {
                heading: "Who can benefit?",
                paragraphs: ["Cosmetic gynaecology may help women with:"],
                bullets: [
                    "Vaginal laxity after childbirth or with age",
                    "Labial asymmetry or discomfort",
                    "Reduced sensation or lubrication",
                    "Visible scarring after delivery or surgery",
                    "Low self-esteem or intimacy-related concerns",
                ],
            },
            {
                heading: "Procedures available at AMVI",
                paragraphs: [
                    "Vaginal rejuvenation: a non-surgical treatment that improves lubrication, elasticity and sensation by stimulating collagen and tissue repair. It can help with dryness, loss of tone and mild incontinence.",
                    "Vaginoplasty: a surgical procedure that tightens the vaginal canal by repairing and strengthening the muscles and tissues, often chosen after several deliveries or with age.",
                    "Labial contouring (labiaplasty): reshapes or reduces enlarged or uneven labia to relieve discomfort during activity or intercourse and make hygiene easier.",
                    "Clitoral hood reduction: removes excess skin around the clitoris to improve comfort and sensation.",
                ],
            },
            {
                heading: "Fertility and cosmetic gynaecology",
                paragraphs: [
                    "Childbirth, PCOS and hormonal imbalance can affect intimate health as well as fertility. At AMVI, the fertility and cosmetic gynaecology teams work together, so care can address both reproductive and intimate wellbeing.",
                    "For example, a woman going through IVF may have dryness or discomfort that makes intimacy difficult. Non-surgical vaginal rejuvenation can help in such cases, physically and emotionally.",
                ],
            },
            {
                heading: "Is it safe?",
                paragraphs: [
                    "When carried out by trained gynaecologists after proper assessment, these procedures are generally safe. Like any treatment, they carry some risks, which your doctor will explain. Minimally invasive and non-invasive options such as laser and PRP therapy usually mean quick recovery, and many non-surgical treatments are done as a short outpatient visit.",
                ],
            },
            {
                heading: "Personalised care",
                paragraphs: [
                    "No two women are the same, so care starts with a detailed, private consultation. Whether you are healing after childbirth, preparing for a life event, or simply want to feel comfortable in your own body, your gynaecologist will explain the options and help you decide.",
                ],
                bullets: [
                    "Fertility, gynaecology and cosmetic gynaecology care under one roof",
                    "Private consultation rooms and a judgement-free environment",
                    "Female staff for patient comfort",
                    "Personalised treatment and follow-up plans",
                ],
            },
        ],
    },
    {
        slug: "vaginal-delivery-natural-birth-guide",
        title: "Your Guide to Vaginal Delivery to Experience the Joy of Natural Birth",
        excerpt:
            "What happens during a vaginal delivery, why many women choose it, how to prepare, its benefits for mother and baby, and emotional wellbeing afterwards.",
        category: "Maternity",
        date: "July 11, 2025",
        readTime: "5 min read",
        image: "/images/blog/vaginal-delivery-natural-birth-guide.webp",
        published: true,
        sections: [
            {
                heading: "Welcoming your baby",
                paragraphs: [
                    "Welcoming your baby into the world is a moment you will never forget. For many mothers, vaginal delivery is the preferred choice because it follows the body's natural design and brings a sense of strength and connection. At AMVI Hospitals, the maternity team combines careful medical monitoring with personal support to help you give birth safely and confidently.",
                ],
            },
            {
                heading: "What happens during a vaginal delivery?",
                paragraphs: [
                    "In a vaginal delivery, your baby is born through the birth canal. Labour begins with contractions that gradually open the cervix. As labour progresses, the baby moves down and is gently delivered. For mothers with healthy pregnancies, it can be a smooth and positive experience, with clear communication and regular monitoring throughout.",
                ],
            },
            {
                heading: "Why many women choose normal childbirth",
                paragraphs: [
                    "Recovery is usually faster than after surgery. Most mothers can move around sooner and feel ready to care for their newborn earlier. During birth the baby is also exposed to helpful bacteria that may support the immune system, and many mothers find the experience emotionally fulfilling.",
                    "Your care team will respect your preferences and work with you on a birth plan that suits you, while always keeping safety first.",
                ],
            },
            {
                heading: "Vaginal health before and after birth",
                paragraphs: [
                    "Good vaginal health matters before and after delivery. During pregnancy, your doctor checks for conditions that could affect labour, such as infections, and treats them early. After birth, you will be guided through healing and hygiene so that you recover comfortably.",
                ],
            },
            {
                heading: "Preparing for a vaginal delivery",
                paragraphs: ["Ways to get ready:"],
                bullets: [
                    "Attend regular antenatal check-ups",
                    "Discuss pain-relief options, including epidural, with your doctor",
                    "Learn breathing and relaxation techniques",
                    "Pack a hospital bag with essentials for you and your baby",
                    "Talk openly with your care team about your concerns and preferences",
                ],
            },
            {
                heading: "Benefits for you and your baby",
                paragraphs: ["Advantages of vaginal delivery include:"],
                bullets: [
                    "Faster recovery and a shorter hospital stay",
                    "Lower risk of breathing problems in the baby",
                    "Immediate skin-to-skin contact after birth",
                    "Natural release of hormones that help bonding",
                    "An easier start to breastfeeding",
                ],
            },
            {
                heading: "Care at AMVI Hospitals",
                paragraphs: ["AMVI's maternity care includes:"],
                bullets: [
                    "Obstetricians and nurses experienced in normal delivery",
                    "Private, comfortable labour rooms",
                    "24/7 emergency care and newborn support",
                    "Clear guidance and communication",
                    "Respect for your choices and birth plan",
                ],
            },
            {
                heading: "Emotional wellbeing after delivery",
                paragraphs: [
                    "Emotional recovery matters as much as physical recovery. Many mothers feel a mix of emotions after birth, from joy and relief to anxiety. Counselling and guidance are available to help you adjust to life with your newborn.",
                    "Immediate contact with your baby and the natural hormonal changes of birth can deepen your connection in the early days. If you are planning a natural birth or want to know more about your options, our maternity team is happy to talk it through with you.",
                ],
            },
        ],
    },
    {
        slug: "cosmetic-gynaecology-confidence-comfort-wellness",
        title: "Cosmetic Gynaecology with Restoring Confidence, Comfort, and Intimate Wellness",
        excerpt:
            "Common intimate concerns, the treatments that can help (vaginoplasty, vaginal rejuvenation, labial contouring, clitoral hood reduction), who should consider them, and recovery.",
        category: "Cosmetic Gynecology",
        date: "July 2, 2025",
        readTime: "6 min read",
        image: "/images/blog/cosmetic-gynaecology-confidence-comfort-wellness.webp",
        published: true,
        sections: [
            {
                heading: "Feeling comfortable in your own body",
                paragraphs: [
                    "Cosmetic gynaecology focuses on improving the function and appearance of intimate areas affected by childbirth, ageing, hormonal change or personal preference. At AMVI Hospitals, women can discuss these concerns in a safe, private space without hesitation or judgement.",
                    "From vaginoplasty to non-surgical vaginal rejuvenation, the aim is simple: to help you feel more comfortable and confident.",
                ],
            },
            {
                heading: "Understanding cosmetic gynaecology",
                paragraphs: [
                    "Many women quietly live with concerns that affect their quality of life and relationships, such as vaginal laxity, loss of tone, reduced sensation, dryness, pain during intercourse, or changes in the appearance of the vulva and labia.",
                    "Cosmetic gynaecology brings together gynaecology and modern cosmetic techniques. Whether the cause is childbirth, menopause or age, many options are minimally invasive and are tailored to each woman. Your gynaecologist will take time to listen, explain and guide you at every step.",
                ],
            },
            {
                heading: "Vaginoplasty",
                paragraphs: [
                    "Vaginoplasty is a surgical procedure that tightens the vaginal canal by repairing and reinforcing stretched muscles and tissues. Many women consider it after childbirth or as natural elasticity reduces with age. Recovery is usually straightforward, with detailed aftercare instructions.",
                ],
            },
            {
                heading: "Vaginal rejuvenation",
                paragraphs: [
                    "For women who prefer a non-surgical option, vaginal rejuvenation uses laser or radiofrequency energy to stimulate collagen, improve lubrication and restore elasticity. Sessions are quick, usually cause little discomfort, and need no downtime. Many women notice improved comfort and sensation, although results vary.",
                ],
            },
            {
                heading: "Labial contouring",
                paragraphs: [
                    "Also called labiaplasty, labial contouring reshapes or reduces the labia minora. It can relieve discomfort caused by enlarged labia during exercise or in certain clothing, and can improve confidence in intimate situations.",
                ],
            },
            {
                heading: "Clitoral hood reduction",
                paragraphs: [
                    "Excess skin around the clitoris can sometimes reduce sensation or cause hygiene concerns. Clitoral hood reduction carefully removes this extra tissue to improve comfort.",
                ],
            },
            {
                heading: "Who should consider it?",
                paragraphs: ["You may wish to discuss cosmetic gynaecology if you have:"],
                bullets: [
                    "Vaginal laxity or looseness",
                    "Reduced sensation during intimacy",
                    "Vaginal dryness or irritation",
                    "Discomfort with tight clothing or exercise",
                    "Changes in appearance that affect your confidence",
                ],
                after: ["These concerns are very common, and there are safe, effective options."],
            },
            {
                heading: "Safety, privacy and recovery",
                paragraphs: [
                    "All procedures are carried out in a private, confidential setting by trained gynaecologists using evidence-based techniques. Most non-surgical treatments need no downtime. Surgical procedures such as vaginoplasty or labial contouring involve a short recovery period, with a personal care plan and clear instructions.",
                    "Before any procedure, your doctor will explain what to expect, the possible risks and the recovery, so you can decide with full information.",
                ],
            },
        ],
    },
    {
        slug: "vaginoplasty-comfort-and-confidence",
        title: "Rediscover Comfort & Confidence with Vaginoplasty at AMVI Hospital",
        excerpt:
            "What vaginoplasty and labiaplasty are, who may benefit, how they differ, and what recovery looks like.",
        category: "Cosmetic Gynecology",
        date: "June 23, 2025",
        readTime: "5 min read",
        image: "/images/blog/vaginoplasty-comfort-and-confidence.webp",
        published: true,
        sections: [
            {
                heading: "When the body changes",
                paragraphs: [
                    "Through childbirth, menopause or medical treatment, a woman's body adapts and changes, sometimes in ways that affect intimate health. These changes are natural, but they can cause discomfort, loss of sensation or distress. At AMVI Hospitals, vaginoplasty and labiaplasty are offered after careful assessment, in a private and supportive setting.",
                ],
            },
            {
                heading: "What is vaginoplasty?",
                paragraphs: [
                    "Vaginoplasty is a surgical procedure to tighten and rebuild the vaginal canal. Childbirth, ageing or injury can stretch or weaken the vaginal tissues, leading to loss of tone, reduced satisfaction during intimacy, or mild urinary leakage.",
                    "The procedure tightens the vaginal muscles and removes excess tissue, using minimally invasive methods where possible, to restore strength, support and function.",
                ],
            },
            {
                heading: "Who should consider vaginoplasty?",
                paragraphs: ["You may be a candidate if you have:"],
                bullets: [
                    "A feeling of looseness or reduced grip during intercourse",
                    "Less sensation or satisfaction during intimacy",
                    "Mild incontinence due to weakened pelvic support",
                    "Changes in vaginal tone after childbirth or with age",
                ],
            },
            {
                heading: "More than a cosmetic procedure",
                paragraphs: [
                    "Many people assume vaginal surgery is purely cosmetic, but the main focus of vaginoplasty is function. Better muscle tone can restore comfort and pleasure during intimacy and improve confidence. Your doctor will look at your concerns, goals and overall health before recommending any treatment.",
                ],
            },
            {
                heading: "What is labiaplasty, and how is it different?",
                paragraphs: [
                    "Vaginoplasty works on the inside of the vagina. Labiaplasty treats the outside, specifically the labia minora (inner lips). Some women have enlarged or uneven labia that cause irritation, hygiene problems, or self-consciousness during intimacy or in certain clothes.",
                    "Labiaplasty reduces or reshapes the labia for comfort and a neater appearance. It is a short procedure with little downtime and can be done on its own or with vaginoplasty.",
                ],
            },
            {
                heading: "Care at AMVI Hospitals",
                paragraphs: [],
                bullets: [
                    "Surgeons trained in gynaecological and cosmetic procedures",
                    "Complete privacy, detailed consultations and a personalised plan",
                    "Modern surgical methods aimed at faster recovery",
                    "Aftercare and follow-up throughout healing",
                ],
            },
            {
                heading: "Recovery",
                paragraphs: [
                    "Vaginoplasty and labiaplasty are usually day-care procedures. Most women return to daily routines within a few days, although full healing can take up to six weeks. You will receive aftercare advice, medication guidance and follow-up appointments.",
                    "Many women notice improved tightness and comfort, though results vary between individuals and your doctor will discuss realistic expectations with you.",
                ],
            },
            {
                heading: "Take the first step",
                paragraphs: [
                    "Intimate concerns should not be brushed aside. If you would like to discuss vaginoplasty or labiaplasty, book a private consultation at either AMVI branch.",
                ],
            },
        ],
    },
    {
        slug: "what-is-monsplasty",
        title: "What Is Monsplasty? Benefits, Procedure, and Recovery Guide",
        excerpt:
            "What monsplasty (pubic lift) is, who it may help, its benefits, how the procedure is done, and recovery.",
        category: "Cosmetic Gynecology",
        date: "June 19, 2025",
        readTime: "4 min read",
        image: "/images/blog/what-is-monsplasty.webp",
        published: true,
        sections: [
            {
                heading: "What is monsplasty?",
                paragraphs: [
                    "Monsplasty, also called a pubic lift, is a cosmetic procedure that reduces and reshapes the mons pubis, the soft, fatty area above the pubic bone. This area can become enlarged or sag because of weight changes, ageing, hormonal changes or pregnancy. Monsplasty gives a flatter, more contoured appearance and can improve comfort in clothing, during intimacy and in daily life.",
                ],
            },
            {
                heading: "Who can benefit?",
                paragraphs: [],
                bullets: [
                    "Appearance concerns: a prominent mons pubis can affect confidence in fitted clothing or swimwear. Monsplasty creates a smoother contour.",
                    "Physical discomfort: excess fat or loose skin can cause chafing, discomfort during exercise and irritation during intercourse.",
                    "Changes after weight loss or pregnancy: significant weight loss or childbirth can leave loose, stretched skin, which monsplasty lifts and tightens.",
                ],
            },
            {
                heading: "Benefits",
                paragraphs: [],
                bullets: [
                    "More comfort and confidence in fitted clothing",
                    "Less chafing and irritation during walking, exercise or sitting",
                    "Long-lasting results when body weight stays stable",
                ],
                after: [
                    "Monsplasty can be done on its own or together with labiaplasty, vaginoplasty or a tummy tuck for a more balanced result.",
                ],
            },
            {
                heading: "The procedure",
                paragraphs: [
                    "Monsplasty is usually a day-care procedure under local or general anaesthesia, planned around your concerns:",
                ],
                bullets: [
                    "Liposuction alone: for excess fat with firm skin",
                    "Skin tightening: surgical removal of loose skin to lift the area",
                    "Combined technique: liposuction and skin removal when both fat and loose skin are present",
                ],
                after: [
                    "The operation takes about one to two hours, and most patients go home the same day.",
                ],
            },
            {
                heading: "What to expect after surgery",
                paragraphs: [
                    "Mild swelling, bruising and discomfort are common for the first few days and can be managed with prescribed medicines. You will see early improvement as swelling settles, and the final contour becomes clear over the following months. Strenuous activity should be avoided for four to six weeks.",
                ],
            },
            {
                heading: "Take the first step",
                paragraphs: [
                    "If the appearance of the pubic area or discomfort there has been a concern, you are not alone. A private consultation is the best place to discuss whether monsplasty is suitable for you, along with its risks and alternatives.",
                    "This article is reviewed by Dr. Shaivalini Kamarapu, Consultant Gynaecologist, Fertility Specialist and Advanced Laparoscopic Surgeon at AMVI Hospitals, Hyderabad, with over 20 years of experience in women's health.",
                ],
            },
        ],
    },
    {
        slug: "birthing-exercises-for-normal-delivery",
        title: "Empower Your Body for Normal Delivery: Unique Birthing Exercises from AMVI Hospital",
        excerpt:
            "Why exercise in pregnancy helps prepare for labour, and nine gentle exercises, from birthing-ball hip rolls to stair climbing, with how to do each one.",
        category: "Maternity",
        date: "June 3, 2025",
        readTime: "6 min read",
        image: "/images/blog/birthing-exercises-for-normal-delivery.webp",
        published: true,
        sections: [
            {
                heading: "Preparing for a calm, natural birth",
                paragraphs: [
                    "Pregnancy is a time of change, and many mothers hope for a safe, smooth normal delivery. Nature takes its course, but preparation plays an important role. With the right exercises and guidance, many women feel stronger and more ready for labour.",
                    "Always check with your doctor before starting any exercise in pregnancy. What is suitable depends on your health and stage of pregnancy.",
                ],
            },
            {
                heading: "Why birthing exercises matter",
                paragraphs: [
                    "Exercise in pregnancy is not about building muscle or losing weight. It is about preparing your body for labour. Just as athletes train for a race, specific movements can help you:",
                ],
                bullets: [
                    "Open and relax the pelvis",
                    "Strengthen the muscles used in childbirth",
                    "Improve posture as your bump grows",
                    "Build stamina for labour",
                    "Breathe better and reduce stress",
                ],
            },
            {
                heading: "Exercises to try (with your doctor's approval)",
                paragraphs: [
                    "Every body is different, so there is no one-size-fits-all chart. Adapt these movements to your comfort and medical advice:",
                ],
                bullets: [
                    "Hip rolls on a birthing ball: sit on the ball with your feet flat on the floor and slowly circle your hips, five times each way. This improves pelvic flexibility and may help the baby's position.",
                    "Wall squat: stand with your back against a wall and slide down slowly to a comfortable half-seated position. Hold for about 10 seconds, then stand. This eases lower-back pressure and builds leg strength.",
                    "Forward lean with chair support: stand behind a sturdy chair, hold the backrest and lean forward from the hips with a straight back. Gravity helps the baby move down.",
                    "Figure-of-eight hip movements: seated on a ball or firm surface, move your hips in a figure-of-eight. This loosens the pelvic joints and eases tension.",
                    "Deep breathing with shoulder rolls: sit upright, breathe in deeply, and roll your shoulders back as you breathe out. This calms the mind and opens the chest.",
                    "Feet up with ankle circles: sit with your feet raised on a low stool and gently circle your ankles to improve circulation and reduce swelling.",
                    "Cat–cow stretch: on hands and knees, arch your back as you breathe in and round it as you breathe out, 8 to 10 times. This eases back tension.",
                    "Stair climbing: climb slowly, holding the railing, one step at a time with steady breathing. Avoid it if you feel unsteady or have been advised not to.",
                    "Antenatal (Lamaze-style) classes: guided sessions teach breathing, relaxation, partner-supported positions and pain-coping techniques for labour.",
                ],
            },
            {
                heading: "Care during pregnancy and birth at AMVI",
                paragraphs: [
                    "Choosing your care team is as important as preparing your body. AMVI's maternity team offers antenatal check-ups, labour rooms, round-the-clock obstetric cover and personalised birth plans, with support for normal delivery wherever it is safe.",
                    "For couples still on the way to pregnancy, AMVI also offers fertility evaluation and treatment, including ovulation tracking, IUI and IVF, and laparoscopic surgery for conditions such as fibroids, endometriosis and blocked tubes.",
                ],
            },
            {
                heading: "Confidence comes with preparation",
                paragraphs: [
                    "A natural birth begins with understanding your body and trusting its abilities. With the right exercises, environment and support, you can approach labour feeling strong and prepared.",
                ],
            },
        ],
    },
    {
        slug: "episiotomy-procedure-recovery-care",
        title: "What Every Woman Should Know About the Procedure, Recovery & Care of Episiotomy at AMVI Hospital",
        excerpt:
            "What an episiotomy is, when it is needed, how recovery works, whether it affects future fertility, natural tears versus episiotomy, and ways to reduce the chance of needing one.",
        category: "Maternity",
        date: "February 25, 2025",
        readTime: "7 min read",
        image: "/images/blog/episiotomy-procedure-recovery-care.webp",
        published: true,
        sections: [
            {
                heading: "Understanding episiotomy",
                paragraphs: [
                    "Childbirth is a personal journey with many emotions, decisions and physical changes. Most deliveries go smoothly, but sometimes medical help is needed to protect mother and baby. One such step is an episiotomy, a small surgical cut to ease the birth.",
                    "The word can sound frightening, but knowing when it is needed, how it helps and how recovery works can make a big difference to your experience.",
                ],
            },
            {
                heading: "What is an episiotomy?",
                paragraphs: [
                    "An episiotomy is a small, controlled cut in the perineum, the area between the vagina and the anus, made during the final stage of birth to widen the birth canal. It may be needed when:",
                ],
                bullets: [
                    "The baby is in an unusual position",
                    "Labour is not progressing and needs help",
                    "Forceps or a vacuum are needed",
                    "There is a risk of a severe, uncontrolled tear",
                ],
                after: [
                    "It is done under local anaesthesia and kept as small as possible. The aim is to protect both mother and baby while making delivery smoother.",
                ],
            },
            {
                heading: "When is an episiotomy necessary?",
                paragraphs: [
                    "An episiotomy is no longer routine. It is recommended only when there is a clear medical reason, and your birth plan is respected. Your obstetrician may consider it if:",
                ],
                bullets: [
                    "The baby needs to be delivered quickly because of distress",
                    "The baby's shoulders become stuck during birth",
                    "The vaginal opening is not stretching enough",
                    "Assisted delivery instruments are needed",
                    "There is a high risk of a serious natural tear",
                ],
            },
            {
                heading: "Healing and recovery",
                paragraphs: [
                    "Most women heal within two to four weeks. Soreness, mild swelling and tenderness are common and can be managed with proper care:",
                ],
                bullets: [
                    "Cold packs to reduce swelling",
                    "Warm sitz baths to ease discomfort",
                    "Personal hygiene advice from your gynaecologist",
                    "Mild pain relief if needed",
                    "Postnatal check-ups to make sure healing is on track",
                ],
                after: [
                    "If problems such as infection, persistent pain or scarring develop, they can be assessed and treated promptly.",
                ],
            },
            {
                heading: "Does an episiotomy affect future fertility?",
                paragraphs: [
                    "No, an episiotomy does not directly affect fertility. However, if healing leads to scar tissue or long-term pain, it can affect comfort and intimacy, which is why good follow-up matters.",
                ],
            },
            {
                heading: "Natural tear vs episiotomy",
                paragraphs: [
                    "A natural tear may sound less clinical, but it is not predictable and can sometimes be deeper or more irregular than a clean surgical cut. If there is a high risk of a severe tear, your obstetrician may advise an episiotomy, explaining the reason and asking for your consent.",
                ],
            },
            {
                heading: "Ways to reduce the chance of needing one",
                paragraphs: ["It is not always avoidable, but you can prepare your body:"],
                bullets: [
                    "Gentle antenatal exercise to improve flexibility",
                    "Perineal massage in the last few weeks of pregnancy",
                    "Learning breathing and controlled pushing techniques",
                    "Discussing your birth preferences with your care team in advance",
                ],
            },
            {
                heading: "When additional care is needed",
                paragraphs: [
                    "Rarely, recovery does not go as planned. Persistent pain or internal scarring may need further assessment, sometimes with minimally invasive techniques. If there are concerns about the appearance or comfort of the area after healing, perineal repair options can be discussed with a cosmetic gynaecologist.",
                ],
            },
            {
                heading: "Care at AMVI Hospitals",
                paragraphs: [
                    "AMVI's maternity team handles routine and complex deliveries, with gynaecology, fertility, laparoscopy and cosmetic gynaecology care available under one roof for any follow-up needs, from pregnancy through to postnatal recovery and beyond.",
                ],
            },
        ],
        faqs: [
            { question: "Will I feel pain during the episiotomy?", answer: "No. It is done under local anaesthesia, so you should not feel pain while it is being done. Afterwards there may be soreness, which is managed with aftercare and mild pain relief." },
            { question: "Can I avoid an episiotomy?", answer: "Sometimes. Perineal massage, staying active, a healthy weight and controlled pushing can lower the chance. But if the baby is in distress or an assisted delivery is needed, an episiotomy may be the safest option." },
            { question: "How long does healing take?", answer: "Most women heal within two to four weeks. Healing depends on your general health, aftercare and whether other procedures were needed." },
            { question: "Could an episiotomy cause fertility problems later?", answer: "Not directly. If scar tissue or pelvic discomfort develops, it can be assessed and treated." },
        ],
    },
    {
        slug: "gynaecology-diseases-and-surgery-overview",
        title: "Gynaecology Diseases and Surgery Blogs",
        excerpt:
            "Common gynaecological problems during the reproductive years (irregular bleeding, yeast infections, fibroids and endometriosis), what causes them and how they are treated.",
        category: "Women's Health",
        date: "February 25, 2025",
        readTime: "5 min read",
        image: "/images/blog/gynaecology-diseases-and-surgery-overview.webp",
        published: true,
        sections: [
            {
                heading: "Common gynaecological problems",
                paragraphs: [
                    "A woman's body goes through many changes during her reproductive years, and gynaecological problems are common. Here are some of the conditions women most often see a gynaecologist for.",
                ],
            },
            {
                heading: "Irregular or heavy bleeding",
                paragraphs: [
                    "A period lasts about five days on average, and blood loss is usually about 4 ounces (8 tablespoons). Many women have one heavier day with lighter days before and after. Some women normally bleed up to twice the average amount and are still within the normal range.",
                    "However, heavy bleeding for many days, clots or severe cramps should be checked by a gynaecologist. Treatment depends on the cause and can include medicines, or a procedure if bleeding is severe.",
                ],
            },
            {
                heading: "Yeast infections",
                paragraphs: [
                    "Vaginal yeast infections are a common cause of itching and irritation, and about three in four women have at least one in their lifetime. They happen when the yeast that normally lives in the vagina overgrows.",
                    "Pregnancy, uncontrolled diabetes, antibiotics and some contraceptive pills can make them more likely, as can perfumed hygiene sprays and tight, poorly ventilated clothing. Most yeast infections clear with simple medicines, but repeated infections should be assessed.",
                ],
            },
            {
                heading: "Uterine fibroids",
                paragraphs: [
                    "Fibroids are non-cancerous growths of muscle and tissue in the wall of the uterus. They can cause heavy or painful periods, frequent urination or difficulty conceiving.",
                    "Hysterectomy was once the main treatment, but many fibroids need no treatment or only medicines. When treatment is needed, options include minimally invasive surgery such as laparoscopic or hysteroscopic myomectomy, which removes the fibroids and preserves the uterus.",
                ],
            },
            {
                heading: "Endometriosis",
                paragraphs: [
                    "In endometriosis, tissue similar to the lining of the uterus grows outside it, for example on the ovaries or pelvic lining. This tissue responds to monthly hormones and can bleed, causing inflammation, pain and scar tissue, and sometimes affecting fertility.",
                    "Mild symptoms may be managed with pain relief and hormonal treatment. More severe disease, or endometriosis affecting fertility, may need laparoscopic surgery.",
                ],
            },
            {
                heading: "When to see a gynaecologist",
                paragraphs: [
                    "See a gynaecologist if you have very heavy or irregular bleeding, pelvic pain, repeated infections, pain during intercourse, or difficulty conceiving. Early assessment usually means simpler treatment.",
                ],
            },
        ],
    },
    {
        slug: "fertility-and-healthy-living-overview",
        title: "Fertility and Healthy Living Blogs",
        excerpt:
            "Lifestyle changes that support fertility for women and men: weight, food, vitamins, exercise, smoking, alcohol, stress, sleep and timing.",
        category: "Fertility",
        date: "February 25, 2025",
        readTime: "6 min read",
        image: "/images/blog/fertility-and-healthy-living-overview.webp",
        published: true,
        sections: [
            {
                heading: "Lifestyle changes that can help fertility",
                paragraphs: [
                    "If you are finding it hard to get pregnant, it is worth seeing a fertility specialist. Alongside medical advice, simple lifestyle changes can help create the healthiest conditions for conception and pregnancy, for both partners.",
                ],
            },
            {
                heading: "Healthy weight",
                paragraphs: [
                    "Being well above or below a healthy weight can affect ovulation. In women who are overweight, losing even a small amount of weight (around 5–10%) can help restore regular ovulation. Being underweight can also stop ovulation.",
                    "In men, excess weight can change testosterone and other hormones, which can lower sperm count and movement.",
                ],
            },
            {
                heading: "Eating for fertility",
                paragraphs: ["What you eat affects the health of eggs and sperm. Helpful habits include:"],
                bullets: [
                    "Plenty of vegetables, especially dark leafy greens, and fruit",
                    "More fibre from whole grains, lentils and beans",
                    "Protein from a mix of plant and animal sources",
                    "Healthy fats such as nuts, seeds and fish, and fewer trans fats and processed foods",
                    "Complex carbohydrates instead of refined carbs and sugar, to keep blood sugar steady",
                    "Moderate caffeine, about one to two cups of tea or coffee a day",
                ],
            },
            {
                heading: "Vitamins and supplements",
                paragraphs: [
                    "Women trying to conceive should take folic acid, ideally starting before pregnancy, to lower the risk of certain birth defects. Your doctor will advise the right dose.",
                    "Vitamin D supports hormone production and ovulation, and low levels are common, so it is often worth checking. Antioxidants such as vitamins C and E, selenium and zinc may support sperm health. Take supplements on medical advice, as high doses can be harmful.",
                ],
            },
            {
                heading: "Exercise",
                paragraphs: [
                    "Regular moderate exercise supports fertility and sperm quality, but very intense, prolonged exercise can disturb ovulation. Aim for a balance that you can keep up.",
                ],
            },
            {
                heading: "Smoking and alcohol",
                paragraphs: [
                    "Smoking lowers fertility in both partners, can make it take longer to conceive, and increases the risk of miscarriage. Alcohol can affect conception and implantation, and avoiding it while trying to conceive is the safest choice.",
                ],
            },
            {
                heading: "Stress and sleep",
                paragraphs: [
                    "Long-term stress can affect hormones. Yoga, meditation, breathing exercises and counselling can help. Regular sleep matters too: screen light late at night can disturb sleep hormones, and poor sleep is linked with hormone changes in both women and men.",
                ],
            },
            {
                heading: "Timing and other tips",
                paragraphs: [
                    "Knowing your fertile window and timing intercourse around ovulation can improve the chance of conception each month. Avoid lubricants that contain spermicide, and choose sperm-friendly ones if needed. Good oral health also matters, as gum disease has been linked with pregnancy complications.",
                    "Men can protect sperm production by avoiding tight underwear, long cycle rides, hot tubs and saunas, and resting a laptop on the lap, as these raise scrotal temperature.",
                ],
            },
            {
                heading: "When to see a specialist",
                paragraphs: [
                    "See a fertility specialist if you have been trying for a year (or six months if the woman is over 35), or sooner if periods are irregular or there is a known problem. Both partners should be evaluated.",
                ],
            },
        ],
    },
]
