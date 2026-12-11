import Marquee from "@/components/ui/Marquee";
import { getYearsOfExperience } from "@/components/utils/experience";

export default function NewsTicker() {
  const years = getYearsOfExperience();

  const tickerItems = [
    "AVAILABLE FOR FREELANCE WORK",
    `~${years} YEARS BUILDING PRODUCTION REACT & NODE APPS`,
    "FULL STACK: REACT, NODE.JS, EXPRESS & MONGODB",
    "PIXEL-PERFECT AND PRODUCTION-READY",
    "I OWN THE WHOLE STACK, FRONTEND TO BACKEND",
    "LET'S BUILD SOMETHING THAT SHIPS",
    "FROM IDEA TO DEPLOYED PRODUCT",
    "CODE THAT STAYS CLEAN IN PRODUCTION",
  ];

  return (
    <div className="bg-primary text-secondary my-5 overflow-hidden py-3 lg:my-10">
      <Marquee duration={24}>
        {tickerItems.map((text, index) => (
          <span
            key={index}
            className="flex items-center pr-12 text-xl font-extrabold tracking-wide whitespace-nowrap uppercase sm:pr-20 sm:text-2xl"
          >
            {text}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
