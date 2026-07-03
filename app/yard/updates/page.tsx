import { ModuleHeader, ModuleFooter } from "@/components/yard/module";
import { DevicePreview } from "@/components/yard/device-preview";

/*
  The updates preview page: the module runs live inside a desktop frame and a
  phone frame. The module itself lives in components/yard/modules/updates.tsx
  and is served bare at /embed/updates for the frames.
*/
export default function UpdatesPreviewPage() {
  return (
    <>
      <ModuleHeader
        eyebrow="Updates"
        title="One feed per horse, both sides calmer"
        intro="The yard writes it once instead of answering it five times. The owner reads it with a cup of tea instead of catching Nicolle mid muck-out."
      />
      <DevicePreview slug="updates" label="Updates" />
      <ModuleFooter
        discovery="Answers discovery section 04, owner communication"
        pitch="The questionnaire asks how many owner messages are the same few questions asked again and again. This is the answer to those: the routine news publishes itself once, the genuine questions arrive written down, and the phone goes back to being for the things that need a voice."
      />
    </>
  );
}
