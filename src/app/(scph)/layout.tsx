import type { Metadata } from "next";
import { ScphNavbar } from "@/components/scph/navbar";
import { ScphFooter } from "@/components/scph/footer";
import { getMergedScphFooter } from "@/sanity/footer";

export const metadata: Metadata = {
  title: {
    default: "Sunway Centre for Planetary Health",
    template: "%s | Sunway Centre for Planetary Health",
  },
};

export default async function ScphLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const footerData = await getMergedScphFooter();
  return (
    <>
      <ScphNavbar email={footerData.contactEmail} />
      <main className="min-h-[65vh]">{children}</main>
      <ScphFooter data={footerData} />
    </>
  );
}
