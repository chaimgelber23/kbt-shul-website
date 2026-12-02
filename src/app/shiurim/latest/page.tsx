import { fetchAllShiurim } from "@/lib/shiurim";
import AllShiurimClient from "@/components/shiurim/AllShiurimClient";
import type { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "All Shiurim, Newest First | Rav Dovid Steinhauer | Kahal Beis Tefilla",
  description:
    "Every shiur from Rav Dovid Steinhauer, newest first. Listen to the latest Parsha, Machshava, Halacha and Navi shiurim.",
};

export default async function AllShiurimPage() {
  const allShiurim = await fetchAllShiurim();
  return <AllShiurimClient shiurim={allShiurim} />;
}
