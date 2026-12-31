# AMVI Hospitals website

Next.js (App Router, TypeScript, Tailwind) site for AMVI Hospitals, a fertility, maternity and gynaecology hospital in Hyderabad with two branches: Puppalaguda and Attapur. Live at https://www.amvihospitals.com, hosted on Vercel.

This repository is public. Never commit passwords, keys, client messages or patient details.

## Publishing

- Pushing to `main` updates the live site. There is no staging site.
- The owner wants finished work pushed straight to `main`, not left on a branch or in a pull request.
- Run `git fetch` and start from the latest `main` before every change. Edits also come from other sessions.
- Before pushing: the build passes, changed pages open, their links and images work, and they look right on a phone.
- If any check fails, do not push. Say what failed.
- After pushing, open the live page and confirm the change is there.
- Ask first before deleting pages, changing URLs, or changing medical facts, phone numbers or doctor details.

## Commands

- Install: `npm install`. `npm ci` fails because the lock file is out of sync. Do not commit lock file changes unless the task is about dependencies.
- Build: `RESEND_API_KEY=re_dummy npm run build`. The contact form code needs a value to build; the real key is only in Vercel.
- The build downloads Google Fonts, so it needs fonts.googleapis.com and fonts.gstatic.com.
- `npm run lint` already reports errors in old code (17 on 31 Dec 2026). Do not add new ones.

## Where things are

- Page text: `src/constants/`, usually one file per page. Pages: `src/app/(pages)/`.
- Menu: `src/constants/menu.ts`. Doctors: `src/constants/doctors.ts`. Social links: `src/constants/social.ts`.
- New pages must be added to `src/lib/routes.ts` to appear in the sitemap.
- Redirects from the old WordPress URLs: `legacyRedirects` in `next.config.ts`. Never remove one. If a URL changes, add a redirect.

## Content rules

The site follows the NMC Guidelines on Ethical Advertising (6 Oct 2026) and PCPNDT rules.

- No testimonials, success rates, patient numbers, or "best", "leading" or "trusted" claims.
- Nothing that suggests finding out a baby's sex. Keep the PCPNDT notices on ultrasound pages.
- Do not invent medical facts, credentials or facilities. Ask if something is not confirmed.
- Lead with fertility and maternity. Do not call the hospital a daycare centre. Both branches are open 24/7.
- Use real photos the hospital has rights to. No AI-generated images. Keep the original couple photo on the homepage banner.
- Write for patients in plain language with Indian/British spelling.

## Adding a blog post

Usually supplied as a Word document and a banner image.

1. Extract the text (`pandoc`). Check it against the content rules, check the medical facts, and search one distinctive sentence for copying.
2. Keep the wording otherwise. Replace any "Consult Dr. ..." ending with a neutral "... care at AMVI Hospitals, Hyderabad" section. Keep the disclaimer and FAQs.
3. Give the introduction its own heading. Turn full website links into site paths, and link to related pages and posts.
4. Save the banner as `public/images/blog/<slug>.webp`.
5. Add the post at the top of `newBlogs` in `src/constants/new-blogs.ts`, with `published: true`.
6. If the title is long, add a short one in `src/constants/blog-seo-titles.ts`.
7. After pushing, check the post, `/blog`, the homepage blog section and `/sitemap.xml`.
8. Report what was changed from the document, and anything the client must confirm, such as image rights.
