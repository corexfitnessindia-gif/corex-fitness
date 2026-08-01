import { ContactPanel } from "@/components/contact-panel";
import { Footer, Header } from "@/components/site-header";

export default function Commercial() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-[#10110f] px-5 py-20 md:px-10">
          <div className="mx-auto max-w-7xl">
            <p className="eyebrow">CoreX commercial</p>
            <h1 className="mt-4 max-w-4xl font-display text-5xl tracking-[-.06em] md:text-8xl">
              BUILD A GYM THAT KEEPS PEOPLE COMING BACK.
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-6 text-white/65">
              From layout to installation, CoreX equips high-performance clubs, hotels, studios and corporate facilities.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:px-10">
          <div>
            <h2 className="font-display text-4xl">YOUR END-TO-END PARTNER.</h2>
            <div className="mt-7 grid gap-4">
              {[
                "Space planning & 2D layouts",
                "Equipment selection and quotation",
                "Professional delivery & installation",
                "Preventive maintenance support",
              ].map((item) => (
                <div className="rounded-xl border border-white/10 p-4 text-sm" key={item}>
                  ✓ {item}
                </div>
              ))}
            </div>
          </div>

          <ContactPanel
            title="Request a commercial quotation"
            message="Share your project type, city, target opening timeline, and the kind of facility you are building. CoreX will respond directly with the next step."
            subject="CoreX commercial quotation request"
            bodyLines={["Your name:", "Company / facility name:", "City:", "Project type:", "", "Please share a quotation for this project."]}
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
