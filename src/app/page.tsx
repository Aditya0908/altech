import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ChallengeMatrix } from "@/components/ChallengeMatrix";
import { SolutionsSchematic } from "@/components/SolutionsSchematic";
import { CaseStudyLogs } from "@/components/CaseStudyLogs";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ChallengeMatrix />
        <SolutionsSchematic />
        <CaseStudyLogs />
      </main>
      <Footer />
    </>
  );
}
