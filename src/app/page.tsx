import { HomeView } from "@/modules/home/ui/views/home-view";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Actiq AI - Intelligent Meeting Assistant",
  description: "Transform your meetings into actionable insights with Actiq AI. Automated summaries, task extraction, and seamless integrations.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return <HomeView />;
}
