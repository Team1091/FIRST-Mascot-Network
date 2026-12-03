import { createFileRoute } from "@tanstack/react-router";
import HeroSection from "@/components/info/HeroSection";
import StatsBand from "@/components/info/StatsBand";
import MissionSection from "@/components/info/MissionSection";
import AudienceSection from "@/components/info/AudienceSection";
import HowItWorks from "@/components/info/HowItWorks";
import JoinCta from "@/components/info/JoinCta";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "FIRST Mascot Network — Connect teams through their mascots" },
      {
        name: "description",
        content:
          "The FIRST Mascot Network connects robotics teams and mentors through the mascots they build, wear, and cheer with. Share your mascot, trade build knowledge, and join live threads.",
      },
    ],
  }),
  component: InfoPage,
});

function InfoPage() {
  return (
    <>
      <HeroSection />
      <StatsBand />
      <MissionSection />
      <AudienceSection />
      <HowItWorks />
      <JoinCta />
    </>
  );
}
