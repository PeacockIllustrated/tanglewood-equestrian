import { ModuleHeader, ModuleFooter } from "@/components/yard/module";
import { DevicePreview } from "@/components/yard/device-preview";

/*
  The diary preview page: the module runs live inside a desktop frame and a
  phone frame. The module itself lives in components/yard/modules/diary.tsx
  and is served bare at /embed/diary for the frames.
*/
export default function DiaryPreviewPage() {
  return (
    <>
      <ModuleHeader
        eyebrow="Diary"
        title="One diary, no double bookings"
        intro="Everything hireable in one place. A taken slot is never offered twice, the client rate applies itself, and nothing lives on a scrap of paper by the kettle."
      />
      <DevicePreview slug="diary" label="Diary" />
      <ModuleFooter
        discovery="Answers discovery sections 03 and 07, the hub, hire and the psychology sessions"
        pitch="The questionnaire asks about double bookings, forgotten bookings and chasing unpaid hire. A single diary makes the first two structurally impossible, and gives every booking a written record with the right rate attached. Whether deposits and payment belong here or in existing software is exactly the conversation to have."
      />
    </>
  );
}
