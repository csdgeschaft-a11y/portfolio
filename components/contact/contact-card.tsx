import { T } from "@/components/ui/lang";
import { Github, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContactCardCtas } from "./contact-card-ctas";
import { FadeIn } from "@/components/ui/motion-primitives";
import { ShaderFlow } from "../shaders/shader-flow";

const CARD_FADE_MASK =
  "radial-gradient(ellipse 90% 110% at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 40%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.4) 90%, rgba(0,0,0,0.15) 100%)";

export function ContactCard(): ReactNode {
  return (
    <section className="mx-auto my-12 w-full max-w-275 px-6 sm:my-20 sm:px-10">
      <FadeIn>
        <div className="relative w-full overflow-hidden rounded-4xl border border-foreground/8 bg-background p-1.5 shadow-sm">
          <div className="relative w-full overflow-hidden rounded-[1.6rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-25"
              style={{
                WebkitMaskImage: CARD_FADE_MASK,
                maskImage: CARD_FADE_MASK,
              }}
            >
              <ShaderFlow scale={3} brightness={3}/>
            </div>

            <div className="relative grid gap-8 p-6 sm:gap-10 sm:p-7 md:grid-cols-[1.2fr_1fr] md:items-stretch md:gap-6 md:p-6">
              <div className="flex flex-col gap-5">
                <h2 className="font-serif text-[2.25rem] font-medium leading-[1.05] tracking-tight text-foreground sm:text-[2.75rem] lg:text-[3.25rem]">
                  <T en="Let’s connect" fr="Restons en contact" />
                </h2>
                <p className="max-w-[29ch] text-[18px] leading-[1.4] tracking-tight text-foreground/65 sm:text-[22px] mb-6">
                  <T en="Have an idea, a project or an internship to offer? I'm happy to talk about it." fr="Une idée, un projet ou un stage à proposer ? Je serais ravi d’en discuter." />                </p>
                <ContactCardCtas />
              </div>

              <div className="border-foreground/8 flex flex-col items-center justify-center gap-6 rounded-[1.1rem] border bg-background p-6 sm:p-8">
                <div className="flex items-center gap-3 opacity-75">
                  <SocialIcon
                    href="mailto:chekrisaid87@gmail.com"
                    label="Email"
                    lucideIcon={Mail}
                    fillClass="bg-[#ea4335]"
                    iconHoverClass="group-hover:text-white"
                    tooltipClass="bg-[#ea4335] text-white"

                  />
                  <SocialIcon
                    href="https://www.linkedin.com/in/said-chekri-c87"
                    label="LinkedIn"
                    imageSrc="/linkedin.svg"
                    fillClass="bg-[#0a66c2]"
                    iconHoverClass="group-hover:text-white"
                    tooltipClass="bg-[#0a66c2] text-white"

                  />
                  <SocialIcon
                    href="https://github.com/chekri-said"   
                    label="GitHub"
                    lucideIcon={Github}
                    fillClass="bg-foreground"
                    iconHoverClass="group-hover:text-background"
                    tooltipClass="bg-foreground text-background"
                  />
                </div>
                <div className="flex flex-col items-center gap-1 text-center">
                  <p className="text-[13px] tracking-tight text-foreground/70">
                    2026 &copy; Said Chekri
                  </p>
                  <p className="text-[12px] tracking-tight text-foreground/45">
                    <T en="Meknès, Morocco" fr="Meknès, Maroc" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

// Hover animation adapted from Uiverse.io by WAIOKYERE - https://uiverse.io/WAIOKYERE/tidy-fireant-24
// MIT License, Copyright (c) PriyanshuGupta28 (Priyanshu Gupta), WAIOKYERE (Samuel Wai Okyere)
function SocialIcon({
  href,
  label,
  lucideIcon: LucideIcon,
  imageSrc,
  fillClass,
  iconHoverClass,
  tooltipClass,
}: {
  href: string;
  label: string;
  lucideIcon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  imageSrc?: string;
  fillClass: string;
  iconHoverClass: string;
  tooltipClass: string;
}): ReactNode {
  const isExternal = href.startsWith("http");
  const props = isExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <div className="group relative">
      <Link
        href={href}
        aria-label={label}
        className={`border-foreground/8 hover:border-foreground/15 focus-ring relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border bg-background text-foreground/70 transition-all duration-300 ease-in-out ${iconHoverClass}`}
        {...props}
      >
        <span
          aria-hidden="true"
          className={`absolute bottom-0 left-0 h-0 w-full transition-all duration-300 ease-in-out group-hover:h-full group-focus-within:h-full motion-reduce:transition-none ${fillClass}`}
        />
        {LucideIcon ? (
          <LucideIcon className="relative z-10 h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        ) : imageSrc ? (
          <Image
            src={imageSrc}
            alt=""
            width={14}
            height={14}
            aria-hidden="true"
            className="relative z-10 max-h-[14px] max-w-[14px] object-contain transition-[filter] duration-300 group-hover:invert dark:invert"
          />
        ) : null}
      </Link>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 rounded-full px-2.5 py-1 text-[13px] whitespace-nowrap opacity-0 invisible transition-all duration-300 ease-in-out group-hover:-top-9 group-hover:visible group-hover:opacity-100 group-focus-within:-top-9 group-focus-within:visible group-focus-within:opacity-100 motion-reduce:transition-none ${tooltipClass}`}
      >
        {label}
      </span>
    </div>
  );
}