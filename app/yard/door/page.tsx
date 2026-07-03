import { ModuleHeader, ModuleFooter } from "@/components/yard/module";
import { DevicePreview } from "@/components/yard/device-preview";

/*
  The stable door preview page: the module runs live inside a desktop frame
  and a phone frame. The phone frame matters most here, since a scanned door
  code opens on a phone in a yard; its shortcuts navigate between the embeds,
  so tapping through inside the frame feels like moving around the app. The
  module itself lives in components/yard/modules/door.tsx and is served bare
  at /embed/door for the frames.
*/
export default function DoorPreviewPage() {
  return (
    <>
      <ModuleHeader
        eyebrow="The stable door"
        title="Scan the door, see the horse"
        intro="One weatherproof code on every stable, printed once. Scanning it opens the right horse's world: the feed for their owner, the tools for the team. When horses move, the codes stay screwed to the doors and simply point somewhere new."
      />
      <DevicePreview slug="door" label="Stable doors" />
      <ModuleFooter
        discovery="Connects the physical yard to every module above"
        pitch="The codes are Onesign Lynx codes: printed once, weatherproof, and re-pointed in software rather than reprinted. A horse moves stables, arrives, or goes home, and the yard updates a setting instead of peeling anything off a door. It is the same thirty-second habit as the extras log, started from the exact spot where the work happens. The phone frame is the one to try: that is exactly what a scan opens."
      />
    </>
  );
}
