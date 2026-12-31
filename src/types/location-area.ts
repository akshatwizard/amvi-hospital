export interface LocationArea {
    slug: string,
    image?: string     
    name: string
    nearestBranch: "Puppalaguda" | "Attapur"
    intro: string
    nearbyLocalities: string[]
    highlightServices: string[]
    faqs: { question: string; answer: string }[]
}
