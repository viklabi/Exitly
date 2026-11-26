import type { Metadata } from "next";
import BrowseContent from "@/components/browse/BrowseContent";

export const metadata: Metadata = {
  title: "Browse startups",
  description:
    "Explore 1,284 revenue-verified SaaS, mobile apps, and marketplaces for sale on Exitly.",
};

export default function BrowsePage() {
  return <BrowseContent />;
}