import SocialLinks from "@/components/common/SocialLinks";
import BannerHero from "./BannerHero";
import CTAButtons from "./CTAButtons";
import Frontend from "./Frontend";

export default function Banner() {
  return (
    <section
      id="overview"
      className="from-main via-secondary/65 to-main bg-linear-to-t"
    >
      <div className="container flex w-full flex-col justify-center gap-6 py-10 lg:min-h-[calc(100vh-80px)] lg:py-0 xl:gap-8">
        {/* LCP - FIRST PAINT */}
        <BannerHero />

        <div aria-hidden="true" className="banner-ruler h-6 w-full max-w-180" />

        <div className="flex w-full flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col items-start gap-3">
            {/* MY JOB CAREER TITLE */}
            <Frontend />

            {/* SOCIAL LINKS */}
            <SocialLinks Size="size-4 sm:size-6" Style="justify-start" />
          </div>

          {/* CALL TO ACTION BUTTONS */}
          <CTAButtons />
        </div>
      </div>
    </section>
  );
}
