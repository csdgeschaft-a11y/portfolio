"use client";

import { T } from "@/components/ui/lang";
import { LayoutGroup, motion } from "motion/react";
import type { ReactNode } from "react";

import { ArrowFlowLink } from "@/components/ui/arrow-flow-link";
import { ContactButton } from "@/components/contact/contact-button";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroCtas(): ReactNode {
  return (
    <LayoutGroup>
      <motion.div
        layout
        transition={{ layout: { duration: 0.55, ease: EASE } }}
        className="mt-2 flex flex-wrap items-center gap-3"
      >
        <ContactButton />

        <motion.div
          layout
          transition={{ layout: { duration: 0.55, ease: EASE } }}>

           <ArrowFlowLink
            href="/projects"
            className="border border-foreground/5 focus-ring inline-flex cursor-pointer items-center rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground shadow-2xl transition-colors hover:bg-foreground/4">
            <T en="View my work" fr="Voir mes projets" />
          </ArrowFlowLink>
          
        </motion.div>
      </motion.div>
    </LayoutGroup>
  );
}
