import ContactHero from "@/components/user/contact/ContactHero";
import ContactLayout from "@/components/user/contact/ContactLayout";
import ContactInfoCards from "@/components/user/contact/ContactInfoCards";

export default function ContactPage() {
  return (
    <div className="bg-[#F8FAFC]">
      <ContactHero />
      <ContactInfoCards />
      <ContactLayout />
    </div>
  );
}
