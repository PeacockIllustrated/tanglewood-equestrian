import { ModuleHeader, ModuleFooter } from "@/components/yard/module";
import { DevicePreview } from "@/components/yard/device-preview";

/*
  The extras preview page: the module runs live inside a desktop frame and a
  phone frame (see components/yard/device-preview.tsx), so the client sees
  what the app would actually look and feel like at both sizes. The module
  itself lives in components/yard/modules/extras.tsx and is served bare at
  /embed/extras for the frames.
*/
export default function ExtrasPreviewPage() {
  return (
    <>
      <ModuleHeader
        eyebrow="Extras"
        title="Logged in seconds, billed every time"
        intro="Horse, extra, done. Designed for one hand and cold fingers, with the price list already agreed so nobody has to decide what to charge at the stable door."
      />
      <DevicePreview slug="extras" label="Extras" />
      <ModuleFooter
        discovery="Answers discovery section 02, extras and what gets done but not always billed"
        pitch="The questionnaire calls this the place money quietly disappears. If an extra takes ten seconds to log, it gets logged, and the month statement writes itself. The price list, the extras and who can log them would all be set up around how the yard actually works."
      />
    </>
  );
}
