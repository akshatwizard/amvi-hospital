"use client";

import { motion, useReducedMotion, Variants } from "motion/react";
import { cn } from "@/lib/utils";

type RevealProps = React.ComponentProps<typeof motion.div> & {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    y?: number;
    duration?: number;
    /** For content visible on page load: it shows at once instead of waiting for the scripts, which keeps loading fast. */
    immediate?: boolean;
};

const variants = (y: number, duration: number, delay: number, reduced: boolean): Variants => ({
    hidden: reduced ? { opacity: 0 } : { opacity: 0, y, filter: "blur(12px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0)",
        transition: { duration: reduced ? 0.3 : duration, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
    },
});

export default function Reveal({
    children,
    className,
    delay = 0,
    y = 60,
    duration = 0.9,
    immediate = false,
}: RevealProps) {
    const reduced = useReducedMotion();

    if (immediate) return <div className={cn("hero-rise", className)}>{children}</div>;

    return (
        <motion.div
            className={className}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some", margin: "0px 0px -12% 0px" }}
            variants={variants(y, duration, delay, !!reduced)}
        >
            {children}
        </motion.div>
    );
}