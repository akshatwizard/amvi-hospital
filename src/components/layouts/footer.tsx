import Link from 'next/link'
import { Phone, Mail } from 'lucide-react'
import { Wrapper } from '@/shared/sections'
import { specialties } from '@/constants/specialties'
import { locations } from '@/constants/locations'
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '@/shared/social_icons'
import { socialLinks } from '@/constants/social'

const socials = [
    { label: "Instagram", href: socialLinks.instagram, Icon: InstagramIcon },
    { label: "Instagram (Telugu)", href: socialLinks.instagramTelugu, Icon: InstagramIcon },
    { label: "Facebook", href: socialLinks.facebook, Icon: FacebookIcon },
    { label: "YouTube", href: socialLinks.youtube, Icon: YoutubeIcon },
].filter((s) => s.href)

const quick_links = [
    { name: "About AMVI", href: "/about" },
    { name: "About the Doctor", href: "/about/doctors" },
    { name: "Blog", href: "/blog" },
    { name: "Our Locations", href: "/location" },
    { name: "Patient Guide", href: "/patient-guide" },
    { name: "Image Gallery", href: "/image-gallery" },
    { name: "Video Gallery", href: "/video-gallery" },
    { name: "FAQs", href: "/#faq" },
]

export default function Footer() {
    return (
        <footer className='w-full bg-plum-ink lg:px-16 md:px-10 px-5'>
            <Wrapper className='gap-12! py-16! md:py-20!'>
                <div className='grid md:grid-cols-[1.2fr_1fr_1fr_1.2fr] gap-10 md:gap-8'>
                    <div className='flex flex-col gap-4'>
                        <p className='font-serif text-2xl text-petal-white'>AMVI Hospitals</p>
                        <p className='text-sm text-rose-100/60 leading-relaxed max-w-xs'>
                            IVF, fertility and maternity hospital in Hyderabad — complete,
                            personalised care for women through every stage of life.
                        </p>
                        {socials.length > 0 && (
                            <div className='flex items-center gap-3 mt-2'>
                                {socials.map(({ label, href, Icon }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className='size-9 rounded-full border border-rose-800 flex items-center justify-center text-rose-100 hover:bg-rose-800 transition-colors'
                                    >
                                        <Icon size={16} />
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className='flex flex-col gap-3'>
                        <p className='text-xs text-rose-100/50'>Specialities</p>
                        {specialties.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className='text-sm text-rose-100/80 hover:text-petal-white transition-colors w-fit'
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    <div className='flex flex-col gap-3'>
                        <p className='text-xs text-rose-100/50'>Quick links</p>
                        {quick_links.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className='text-sm text-rose-100/80 hover:text-petal-white transition-colors w-fit'
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    <div className='flex flex-col gap-5'>
                        {locations.map((loc) => (
                            <div key={loc.name} className='flex flex-col gap-1.5'>
                                <Link href={`/location/${loc.name.toLowerCase()}`} className='text-sm text-petal-white hover:underline w-fit'>{loc.name}</Link>
                                <p className='text-xs text-rose-100/60 leading-relaxed max-w-xs'>{loc.address}</p>
                                <a
                                    href={`tel:${loc.phoneHref}`}
                                    className='inline-flex items-center gap-2 text-xs text-rose-100/80 hover:text-petal-white transition-colors mt-1'
                                >
                                    <Phone size={12} />
                                    {loc.phoneDisplay}
                                </a>
                            </div>
                        ))}
                        <a
                            href="mailto:amvihospitals@gmail.com"
                            className='inline-flex items-center gap-2 text-xs text-rose-100/80 hover:text-petal-white transition-colors'
                        >
                            <Mail size={12} />
                            amvihospitals@gmail.com
                        </a>
                    </div>
                </div>

                <div className='flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-rose-900/60'>
                    <p className='text-xs text-rose-100/50'>
                        © {new Date().getFullYear()} AMVI Hospitals. All rights reserved.
                    </p>
                    <div className='flex flex-wrap items-center justify-center gap-x-5 gap-y-2'>
                        <Link href="/privacy-policy" className='text-xs text-rose-100/50 hover:text-petal-white transition-colors'>
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className='text-xs text-rose-100/50 hover:text-petal-white transition-colors'>
                            Terms of Use
                        </Link>
                        <p className='text-xs text-rose-100/50'>
                            Website by{' '}
                            <a
                                href="https://www.wizards.co.in"
                                target="_blank"
                                rel="noopener"
                                className='text-rose-100/80 underline underline-offset-2 hover:text-petal-white transition-colors'
                            >
                                Wizards Next LLP
                            </a>
                        </p>
                    </div>
                </div>
            </Wrapper>
        </footer>
    )
}