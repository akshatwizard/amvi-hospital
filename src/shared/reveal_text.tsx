"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type RevealTextProps = {
    text: string;
    className?: string;
    delay?: number;
    as?: "h1" | "h2" | "h3" | "p" | "span";
    serif?: boolean;
    /** For page headings: shows at once instead of waiting for the scripts, which keeps loading fast. */
    immediate?: boolean;
};

export default function RevealText({ text, className, delay = 0, as: Tag = "span", serif = true, immediate = false }: RevealTextProps) {
    const words = text.split(" ");
    const reduced = useReducedMotion();

    if (immediate) return <Tag className={cn("hero-rise", serif && "font-serif!", className)}>{text}</Tag>;

    return (
        <Tag className={className}>
            {/* A real space character is rendered between words (not only CSS
                margin) so search engines and screen readers read
                "Compassionate care" instead of "Compassionatecare". */}
            {words.map((word, i) => (
                <Fragment key={i}>
                    {i > 0 && " "}
                    <span className="inline-block overflow-hidden pb-1 -mb-1 align-top">
                        <motion.span
                            className={cn("inline-block", serif && "font-serif!")}
                            initial={reduced ? { opacity: 0 } : { y: "110%", filter: "blur(12px)", opacity: 0 }}
                            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                            transition={{
                                duration: reduced ? 0.3 : 0.8,
                                delay: reduced ? 0 : delay + i * 0.05,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            {word}
                        </motion.span>
                    </span>
                </Fragment>
            ))}
        </Tag>
    );
}
