import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";

/*
  Shared framing for the preview modules: a consistent header, and a closing
  strip that ties each module back to the section of the discovery document
  it answers, so the client can hold the questionnaire in one hand and this
  preview in the other.
*/
export function ModuleHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="pb-[30px] pt-[38px]">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-[14px] font-display text-[clamp(26px,4vw,38px)] font-semibold leading-[1.12] tracking-[-0.015em] text-charcoal">
        {title}
      </h1>
      <p className="mt-[12px] max-w-[58ch] font-quote text-[15.5px] italic leading-[1.6] text-grey">
        {intro}
      </p>
    </div>
  );
}

export function ModuleFooter({
  discovery,
  pitch,
}: {
  discovery: string;
  pitch: string;
}) {
  return (
    <div className="mt-[44px] border-t border-hair pt-[20px]">
      <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.22em] text-orange">
        {discovery}
      </p>
      <p className="mt-[8px] max-w-[64ch] font-body text-[13.5px] leading-[1.7] text-grey">
        {pitch}
      </p>
      <Link
        href="/yard"
        className="group relative mt-[16px] inline-block font-display text-[13px] font-medium text-charcoal transition-colors duration-300 hover:text-orange"
      >
        Back to the overview
        <span className="absolute bottom-[-2px] left-0 h-px w-0 bg-orange transition-[width] duration-300 ease-out-quint group-hover:w-full" />
      </Link>
    </div>
  );
}
