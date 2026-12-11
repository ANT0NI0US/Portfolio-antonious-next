import Button from "@/components/ui/Button";
import CvMenu from "./CvMenu";

export default function CTAButtons() {
  return (
    <div className="xs:flex-row flex w-full flex-col gap-3 sm:w-auto">
      <Button
        aria_label="Contact Me"
        href="/contact"
        variation="secondary"
        size="cta"
        fullWidth={false}
      >
        Contact Me
      </Button>

      <CvMenu />
    </div>
  );
}
