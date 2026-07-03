import { ModuleHeader, ModuleFooter } from "@/components/yard/module";
import { DevicePreview } from "@/components/yard/device-preview";

/*
  The handover preview page: the module runs live inside a desktop frame and
  a phone frame. The module itself lives in
  components/yard/modules/handover.tsx and is served bare at /embed/handover
  for the frames.
*/
export default function HandoverPreviewPage() {
  return (
    <>
      <ModuleHeader
        eyebrow="Handover"
        title="What the next person needs to know"
        intro="The instructions that must not get lost between shifts, and today's list with a line through what is done. One screen, read in the time it takes to put the kettle on."
      />
      <DevicePreview slug="handover" label="Handover" />
      <ModuleFooter
        discovery="Answers discovery section 06, care, standards and shift handover"
        pitch="The questionnaire asks whether anything has ever gone wrong because an instruction did not get passed on. This board is the inexpensive insurance against that: the must-nots stay visible until they are lifted, and the day's list shows what is done without anyone asking. If trust already covers this at Tanglewood, it is also the easiest module to leave out."
      />
    </>
  );
}
