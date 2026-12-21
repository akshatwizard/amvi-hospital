import { restoredArticles } from "./restored-articles"
import { restoredArticles2 } from "./restored-articles-2"
import { restoredArticles3 } from "./restored-articles-3"
import { restoredBlogs } from "./restored-blogs"
import { newBlogs } from "./new-blogs"

export interface BlogSection {
    heading: string
    paragraphs: string[]
    bullets?: string[]
    // Optional table shown after the bullet list (cells may use **bold** and [links](/path))
    table?: { headers: string[]; rows: string[][] }
    // Optional closing paragraph shown after the bullet list
    after?: string[]
}

export interface Blog {
    slug: string
    title: string
    excerpt: string
    category: string
    date: string
    readTime: string
    image: string
    sections: BlogSection[]
    // Only posts confirmed against the old site's own blog-archive markup
    // (pasted directly by the client) are published. Posts found only via
    // web-search excerpts are kept in the data but hidden until confirmed
    // the same way. Flip to true once verified.
    published: boolean
    faqs?: { question: string; answer: string }[]
}

// NOTE ON IMAGES: amvihospitals.com blocks automated fetching of its /blogs/
// pages (robots.txt), so the original images couldn't be retrieved either.
// These use themed Unsplash photography as a placeholder — swap in real
// AMVI photography before launch (see Pre-Launch Action Plan, Images).
export const blogs: Blog[] = [
    ...newBlogs,
    ...restoredArticles,
    ...restoredArticles2,
    ...restoredArticles3,
    {
        slug: "understanding-initial-stage-of-ivf",
        title: "Understanding the Initial Stage of IVF",
        excerpt:
            "Before any embryo transfer, IVF starts with assessment, testing and a personalised protocol. Here's what the first stage actually involves.",
        category: "Fertility",
        date: "September 8, 2026",
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=900&h=600&fit=crop",
        published: false,
        sections: [
            {
                heading: "Where every IVF journey actually begins",
                paragraphs: [
                    "When people picture IVF, they usually picture the embryo transfer — the moment that feels like the 'real' treatment. But the initial stage, weeks before that, is what determines how the entire cycle goes. At AMVI Hospitals, every IVF journey starts with a thorough evaluation of both partners, not just a protocol handed out on day one.",
                ],
            },
            {
                heading: "Step one: a complete fertility workup",
                paragraphs: [
                    "This means hormonal blood tests (AMH, FSH, LH, and others), an ultrasound to assess ovarian reserve and antral follicle count, and a semen analysis for the male partner. If either partner has a relevant medical history — previous surgeries, PCOS, endometriosis, prior fertility treatment — that gets factored in here too, since it shapes everything that follows.",
                ],
            },
            {
                heading: "Choosing the right stimulation protocol",
                paragraphs: [
                    "Once the picture is clear, Dr. Shaivalini designs a stimulation protocol suited to your specific hormone levels and ovarian reserve — not a one-size-fits-all cycle. This decides which medications you'll take, at what dose, and for how long, aiming to stimulate the ovaries to produce multiple mature eggs while minimising risks like ovarian hyperstimulation.",
                ],
            },
            {
                heading: "Ovarian stimulation and monitoring",
                paragraphs: [
                    "Stimulation typically runs 10–14 days, with daily hormone injections. You'll come in for 2–3 monitoring visits — a quick blood test and ultrasound — so the team can track follicle growth and adjust medication if needed. This is the stage that requires the most patience, but it's also where the groundwork for a successful cycle actually gets laid.",
                ],
            },
            {
                heading: "What comes after",
                paragraphs: [
                    "Once follicles reach the right size, a trigger injection matures the eggs at a precisely timed point, followed by egg retrieval — a short procedure under light sedation. From there, fertilisation, embryo development and transfer follow. But none of that works as well without a properly assessed, properly personalised initial stage — which is exactly why AMVI treats it as the foundation of the whole process, not a formality before the 'real' treatment starts.",
                ],
            },
        ],
    },
    ...restoredBlogs,
]

// Images that were hosted on the old WordPress install (/blogs/wp-content/…)
// stopped existing when the domain moved to the new site. Until those files
// are restored into /public/images/blog/, such posts show a branded
// placeholder instead of a broken image.
const LEGACY_IMAGE_HOST = "amvihospitals.com/blogs/wp-content/"

export function blogImage(blog: Pick<Blog, "image">): string | undefined {
    return blog.image && !blog.image.includes(LEGACY_IMAGE_HOST) ? blog.image : undefined
}

// Newest first, by the original publish date.
export const publishedBlogs = blogs
    .filter((blog) => blog.published)
    .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0))
