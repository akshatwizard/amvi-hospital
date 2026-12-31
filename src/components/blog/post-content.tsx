"use client"

import Link from 'next/link'
import BlogCover from '@/components/blog/blog-cover'
import { ArrowUpRight } from 'lucide-react'
import { Section, Wrapper } from '@/shared/sections'
import { StaggerContainer, StaggerItem } from '@/shared/stagger'
import RevealText from '@/shared/reveal_text'
import Reveal from '@/shared/reveal'
import { blogs, Blog } from '@/constants/blogs'
import FaqAccordion from '@/shared/faq-accordion'
import { reviewerCredentials } from '@/constants/reviewer'

// Post text may use **bold** and [link text](/path); everything else is plain.
function RichText({ text }: { text: string }) {
    const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g)
    return (
        <>
            {parts.map((part, i) => {
                const bold = part.match(/^\*\*([^*]+)\*\*$/)
                if (bold) return <strong key={i} className='font-semibold text-plum-ink'>{bold[1]}</strong>
                const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
                if (link) {
                    const cls = 'text-rose-700 underline underline-offset-2 hover:text-rose-800'
                    return link[2].startsWith('/')
                        ? <Link key={i} href={link[2]} className={cls}>{link[1]}</Link>
                        : <a key={i} href={link[2]} target='_blank' rel='noopener noreferrer' className={cls}>{link[1]}</a>
                }
                return part
            })}
        </>
    )
}

// Three posts on the same subject, starting from the one after this post and
// wrapping round, so every article is linked from others in its category.
function relatedPosts(blog: Blog) {
    const live = blogs.filter((b) => b.published)
    const after = live.findIndex((b) => b.slug === blog.slug) + 1
    const others = [...live.slice(after), ...live.slice(0, after - 1)]
    return [
        ...others.filter((b) => b.category === blog.category),
        ...others.filter((b) => b.category !== blog.category),
    ].slice(0, 3)
}

export default function BlogPostContent({ blog }: { blog: Blog }) {
    // Only link to posts that are actually live; unpublished slugs return 404.
    const related = relatedPosts(blog)

    return (
        <>
            <Section className='bg-petal-white'>
                <Wrapper className='max-w-3xl'>
                    <Reveal>
                        <p className='text-xs text-warm-slate'>
                            Written &amp; medically reviewed by <span className='text-rose-700'>Dr. Shaivalini Kamarapu</span>
                            <br />
                            {reviewerCredentials}
                        </p>
                    </Reveal>

                    <div className='flex flex-col gap-10 mt-10'>
                        {blog.sections.map((section, i) => (
                            <div key={section.heading}>
                                <RevealText
                                    as="h2"
                                    text={section.heading}
                                    className='font-serif text-2xl md:text-3xl text-plum-ink mb-4'
                                    delay={i * 0.05}
                                />
                                <div className='flex flex-col gap-4'>
                                    {section.paragraphs.map((p, j) => (
                                        <Reveal key={j} delay={0.1 + j * 0.08}>
                                            <p className='text-sm md:text-base text-warm-slate leading-relaxed'><RichText text={p} /></p>
                                        </Reveal>
                                    ))}
                                    {section.bullets && (
                                        <ul className='flex flex-col gap-2 pl-5 list-disc marker:text-rose-400'>
                                            {section.bullets.map((b) => (
                                                <li key={b} className='text-sm md:text-base text-warm-slate leading-relaxed'><RichText text={b} /></li>
                                            ))}
                                        </ul>
                                    )}
                                    {section.table && (
                                        <div className='overflow-x-auto rounded-2xl border border-rose-100'>
                                            <table className='w-full text-left text-sm md:text-base'>
                                                <thead className='bg-rose-50'>
                                                    <tr>
                                                        {section.table.headers.map((h) => (
                                                            <th key={h} scope='col' className='px-3 md:px-4 py-3 font-semibold text-plum-ink align-top'>{h}</th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {section.table.rows.map((row, r) => (
                                                        <tr key={r} className='border-t border-rose-100'>
                                                            {row.map((cell, c) => (
                                                                <td key={c} className={`px-3 md:px-4 py-3 align-top leading-relaxed ${c === 0 ? 'font-semibold text-plum-ink w-1/3' : 'text-warm-slate'}`}>
                                                                    <RichText text={cell} />
                                                                </td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                    {section.after?.map((p, j) => (
                                        <p key={`a${j}`} className='text-sm md:text-base text-warm-slate leading-relaxed'><RichText text={p} /></p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {blog.faqs && blog.faqs.length > 0 && (
                        <div className='mt-14'>
                            <h2 className='font-serif text-2xl md:text-3xl text-plum-ink mb-4'>Frequently asked questions</h2>
                            <FaqAccordion items={blog.faqs} />
                        </div>
                    )}

                    <Reveal delay={0.2}>
                        <div className='mt-14 p-6 md:p-8 rounded-card bg-rose-50 border border-rose-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5'>
                            <div>
                                <p className='font-serif text-lg text-plum-ink'>Have questions about this?</p>
                                <p className='text-sm text-warm-slate mt-1'>Talk it through with our team at Puppalaguda or Attapur.</p>
                            </div>
                            <Link
                                href="/contact"
                                className='inline-flex items-center rounded-full text-sm px-6 py-3.5 bg-rose-700 hover:bg-rose-800 text-petal-white transition-colors shrink-0'
                            >
                                Book a consultation
                            </Link>
                        </div>
                    </Reveal>
                </Wrapper>
            </Section>

            {related.length > 0 && (
                <Section className='bg-rose-50/40'>
                    <Wrapper>
                        <RevealText as="h2" text="More from the blog" className='font-serif text-2xl md:text-3xl text-plum-ink mb-8' />
                        <StaggerContainer className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                            {related.map((post) => (
                                <StaggerItem key={post.slug}>
                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className='group flex flex-col h-full overflow-hidden rounded-card bg-petal-white border border-rose-100 hover:border-rose-300 transition-colors'
                                    >
                                        <div className='relative w-full aspect-16/10'>
                                            <BlogCover
                                                blog={post}
                                                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                            />
                                        </div>
                                        <div className='p-5 flex flex-col gap-2 flex-1'>
                                            <span className='text-xs text-rose-700 bg-rose-50 rounded-full px-3 py-1 w-fit'>{post.category}</span>
                                            <p className='font-serif text-lg text-plum-ink mt-2 group-hover:text-rose-700 transition-colors'>{post.title}</p>
                                            <div className='flex items-center gap-1.5 text-sm text-rose-700 mt-auto pt-4'>
                                                Read article
                                                <ArrowUpRight size={16} className='group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform' />
                                            </div>
                                        </div>
                                    </Link>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    </Wrapper>
                </Section>
            )}
        </>
    )
}
