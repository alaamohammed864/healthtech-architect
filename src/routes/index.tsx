import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CustomCursor } from "@/components/healthtech/CustomCursor";
import { Navbar } from "@/components/healthtech/Navbar";
import { Hero } from "@/components/healthtech/Hero";
import { Niches } from "@/components/healthtech/Niches";
import { Compliance } from "@/components/healthtech/Compliance";
import { MvpFeatures } from "@/components/healthtech/MvpFeatures";
import { TechStack } from "@/components/healthtech/TechStack";
import { AiSection } from "@/components/healthtech/AiSection";
import { Roadmap } from "@/components/healthtech/Roadmap";
import { Quiz } from "@/components/healthtech/Quiz";
import { Footer } from "@/components/healthtech/Footer";
import { VideoModal, type VideoModalData } from "@/components/healthtech/VideoModal";
import { useReveal } from "@/hooks/useReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HealthTech Academy — بناء منصات تكنولوجيا الصحة" },
      {
        name: "description",
        content:
          "دليل تعليمي تفاعلي بالعربية عن تصميم منصات الصحة الرقمية، مع تنبيهات بشأن التنظيم والخصوصية والسلامة السريرية.",
      },
      { property: "og:title", content: "HealthTech Academy — بناء منصات تكنولوجيا الصحة" },
      {
        property: "og:description",
        content:
          "مفاهيم تعليمية حول منصات الصحة الرقمية، مع توضيح أن الامتثال يعتمد على السوق والسياق.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [modal, setModal] = useState<VideoModalData>(null);
  useReveal();

  return (
    <div>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Niches openModal={setModal} />
        <Compliance openModal={setModal} />
        <MvpFeatures openModal={setModal} />
        <TechStack />
        <AiSection />
        <Roadmap />
        <Quiz />
      </main>
      <Footer />
      <VideoModal data={modal} onClose={() => setModal(null)} />
    </div>
  );
}
