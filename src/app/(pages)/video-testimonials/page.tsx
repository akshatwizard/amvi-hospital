import { permanentRedirect } from "next/navigation";

// Patient-testimonial videos were removed for the NMC Guidelines on Ethical
// Advertising and Public Communication (6 Oct 2026). The address now points to
// the video gallery (also redirected in next.config.ts).
export default function VideoTestimonialsPage() {
    permanentRedirect("/video-gallery");
}
