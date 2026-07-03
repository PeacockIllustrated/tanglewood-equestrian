import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExtrasModule } from "@/components/yard/modules/extras";
import { UpdatesModule } from "@/components/yard/modules/updates";
import { DiaryModule } from "@/components/yard/modules/diary";
import { HandoverModule } from "@/components/yard/modules/handover";
import { DoorModule } from "@/components/yard/modules/door";

/*
  The bare app views that the device frames on /yard load in iframes. Each
  renders a module with a minimal app top bar and none of the preview site's
  furniture, so what sits inside the frame is exactly what the eventual app
  would look and feel like at that viewport. The door module's shortcuts
  navigate between these embeds, so moving around inside a frame feels like
  moving around the app.
*/
const MODULES: Record<string, { label: string; component: React.ComponentType }> = {
  extras: { label: "Extras", component: ExtrasModule },
  updates: { label: "Updates", component: UpdatesModule },
  diary: { label: "Diary", component: DiaryModule },
  handover: { label: "Handover", component: HandoverModule },
  door: { label: "Stable doors", component: DoorModule },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(MODULES).map((slug) => ({ slug }));
}

export const metadata: Metadata = {
  title: "TWE Yard, app preview",
  robots: { index: false, follow: false },
};

export default async function EmbedPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = MODULES[slug];
  if (!entry) notFound();
  const Module = entry.component;

  return (
    <div className="min-h-[100svh] bg-paper">
      {/* The app's own top bar: mark, module name, and the signed-in user. */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-hair bg-paper px-[16px] py-[10px]">
        <span className="flex items-center gap-[10px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/twe-icon.svg" alt="" aria-hidden="true" className="h-[22px] w-auto" />
          <span className="font-display text-[13px] font-semibold tracking-[0.01em] text-charcoal">
            {entry.label}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="flex h-[26px] w-[26px] items-center justify-center bg-charcoal font-body text-[10px] font-semibold tracking-[0.06em] text-cream"
          title="Signed in as the yard team"
        >
          NM
        </span>
      </header>
      <main id="embed-main" className="p-[14px] sm:p-[20px]">
        <Module />
      </main>
    </div>
  );
}
