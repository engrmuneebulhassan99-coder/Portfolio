import Header from "@/components/Header";
import { Footer, WhatsAppButton } from "@/components/site";
import { getSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer settings={settings} />
      <WhatsAppButton number={settings.whatsappNumber} />
    </>
  );
}
