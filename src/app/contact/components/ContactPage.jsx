import ContactHeader from "./ContactHeader";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <section className="min-h-screen bg-[#07090e] text-slate-200 selection:bg-purple-600/30 selection:text-purple-300 font-sans antialiased py-10">

      <div className="mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        <ContactHeader />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">

          <ContactInfo />

          <ContactForm />

        </div>

      </div>
    </section>
  );
}