import Navbar from "@/components/user/layout/Navbar";
import Footer from "@/components/user/layout/Footer";

export default function UserLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex-grow flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex flex-col">{children}</main>
      <Footer />
      {/* Scroll To Top, WhatsApp Button, and Newsletter can be added here later */}
    </div>
  );
}
