import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { getProfileSettings } from "@/lib/supabase/queries";

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await getProfileSettings();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar fullName={profile.full_name} cvUrl={profile.cv_url} />
      <main className="flex-1">{children}</main>
      <Footer fullName={profile.full_name} />
    </div>
  );
}
