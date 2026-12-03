import type { Metadata } from "next";
import { getConferences } from "@/lib/notion";
import ConferencesContent from "./ConferencesContent";

export const metadata: Metadata = {
  title: "Conferences",
  description:
    "Conferences where EVP Lab members present chronic pain research.",
  alternates: { canonical: "/conferences" },
};

export const revalidate = 60;

export default async function ConferencesPage() {
  const conferences = await getConferences();
  return <ConferencesContent conferences={conferences} />;
}
