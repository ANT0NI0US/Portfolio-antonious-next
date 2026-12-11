import ProjectDetailsSplitSection from "../ProjectDetailsSplitSection";

interface ChallengesProps {
  challengesData?: string[];
  subTitle: string;
}

export default function Challenges({
  challengesData,
  subTitle,
}: ChallengesProps) {
  return (
    <ProjectDetailsSplitSection
      sectionClassName="border-b-light/5 border-b pt-5 sm:pt-10"
      header={{
        subTitle: subTitle,
        mainTitle: "Challenges Solved",
      }}
      data={challengesData}
      firstImage={{
        src: "https://i.ibb.co/tpWsS8k3/problem-solving-one.png",
        alt: "Challenges illustration",
      }}
      secondImage={{
        src: "https://i.ibb.co/FLsSCxnT/problem-solving-two.png",
        alt: "Challenges illustration",
      }}
      firstSectionImageOrder="right"
      secondSectionImageOrder="left"
      listVariant="number"
      gradientPosition="right"
    />
  );
}
