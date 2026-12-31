import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"
import { staticRoutes } from "@/lib/routes"
import { locationAreas } from "@/constants/location-areas"
import { publishedBlogs } from "@/constants/blogs"

// No lastModified on fixed pages: stamping every page with the build date
// teaches Google to ignore the dates. Blog posts carry their real date.
// Served at /sitemap.xml — submit this URL in Google Search Console.
export default function sitemap(): MetadataRoute.Sitemap {
    const priorityFor = (path: string) => {
        if (path === "/") return 1
        // Top-level speciality hubs
        if (/^\/(gynaecology|infertility|maternity|laparoscopy|cosmetic-gynecology|fertility-preservation|contact)$/.test(path)) return 0.9
        return 0.7
    }

    const pages: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
        url: `${SITE_URL}${path === "/" ? "" : path}`,
        changeFrequency: "monthly",
        priority: priorityFor(path),
    }))

    const areas: MetadataRoute.Sitemap = locationAreas.map((area) => ({
        url: `${SITE_URL}/location/${area.slug}`,
        changeFrequency: "monthly",
        priority: 0.6,
    }))

    const posts: MetadataRoute.Sitemap = publishedBlogs.map((blog) => {
        const date = new Date(blog.date)
        return {
            url: `${SITE_URL}/blog/${blog.slug}`,
            ...(isNaN(date.getTime()) ? {} : { lastModified: date }),
            changeFrequency: "yearly",
            priority: 0.5,
        }
    })

    return [...pages, ...areas, ...posts]
}
