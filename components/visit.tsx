import { EnquiryForm } from "@/components/enquiry-form";
import { MaskedWords } from "@/components/masked-words";

/*
  The closing section: the enquiry form, contact details and the site footer,
  on the charcoal ground. Content is the locked, factual copy from
  docs/CONTENT.md. The phone uses the international tel form while displaying
  the spaced UK number, and remains the direct alternative to the form.
*/
export function Visit() {
  return (
    <footer id="visit" className="bg-charcoal text-cream">
      <div className="mx-auto w-full max-w-[var(--container-page)] px-pad pt-[clamp(70px,12vh,130px)]">
        <div className="grid items-start gap-[clamp(40px,6vw,80px)] pb-[clamp(48px,8vh,90px)] md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-serif text-[clamp(38px,7vw,84px)] font-normal leading-[1.04] tracking-[0.03em] text-snow">
              <MaskedWords segments={[{ text: "Arrange a visit" }]} />
            </h2>
            <p className="mt-[18px] font-quote text-[clamp(16px,1.8vw,21px)] italic text-orange-soft">
              We would be glad to show you around.
            </p>
            <EnquiryForm className="mt-[clamp(30px,4vh,46px)]" />
          </div>

          <address className="font-display not-italic md:pt-[8px]">
            <p className="mb-[8px] text-[11px] font-medium uppercase tracking-[0.26em] text-[#9b948b]">
              Enquiries
            </p>
            <p className="text-[clamp(18px,2vw,24px)] font-medium text-snow">
              Nicolle McGregor, Yard Manager
            </p>
            <a
              href="tel:+447815953873"
              className="group relative mt-[6px] inline-block text-[clamp(20px,2.4vw,30px)] tracking-[0.01em] text-orange-soft transition-colors duration-300 hover:text-orange"
            >
              07815 953 873
              <span
                aria-hidden="true"
                className="absolute bottom-[2px] left-0 h-px w-0 bg-orange transition-[width] duration-[450ms] ease-out-quint group-hover:w-full"
              />
            </a>
            <p className="mt-[22px] font-body text-[14px] font-normal leading-[1.7] tracking-[0.01em] text-[#c8c1b8]">
              Shadfen Park Farm
              <br />
              Morpeth, Northumberland, NE61 6NT
            </p>
          </address>
        </div>

        <div className="flex flex-col items-start gap-[16px] border-t border-hair-dark py-[30px] sm:flex-row sm:items-center sm:justify-between sm:gap-[24px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/twe-logo-reversed.svg"
            alt="Tanglewood Equestrian"
            className="h-[40px] w-auto"
          />
          <p className="font-quote text-[14px] italic text-[#c8c1b8]">
            An exceptional experience for horse and rider
          </p>
          <p className="font-body text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#9b948b]">
            &copy; Tanglewood Equestrian Ltd
          </p>
        </div>
      </div>
    </footer>
  );
}
