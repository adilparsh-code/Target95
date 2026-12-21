import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Container from "../components/ui/Container";

export const metadata = {
  title: "Intellectual Property & Brand Protection",
  description: "Intellectual-property and brand-use information for Target95.",
};

export default function IntellectualPropertyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      <Navbar />
      <div className="h-20 sm:h-24 lg:h-28" />
      <Container>
        <div className="py-10 sm:py-14">
          <article className="mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Intellectual Property &amp; Brand Protection</h1>
            <p className="mt-3 text-sm text-gray-500">Last reviewed: December 16, 2026</p>
            <div className="mt-8 space-y-7 leading-7 text-gray-700">
              <section>
                <h2 className="text-xl font-bold text-gray-900">Target95 brand identity</h2>
                <p className="mt-2">Target95 is the name used for this independent educational platform. The name, logo, visual identity, and related brand elements may be protected by applicable intellectual-property laws to the extent rights exist. This page does not represent that the TARGET95 name or logo is registered as a trademark.</p>
                <p className="mt-2">Do not use the Target95 name, logo, or visual identity in a way that falsely suggests ownership, operation, sponsorship, partnership, or endorsement by Target95. Do not create confusingly similar pages, accounts, or websites that impersonate the platform.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">Original platform material</h2>
                <p className="mt-2">Subject to third-party rights and any page-specific notices, independently created software code, explanations, examples, question wording, solutions, graphics, and editorial arrangements published by Target95 may be protected by copyright or other applicable rights.</p>
                <p className="mt-2">Access to the platform permits personal educational use only. Reproduction, bulk extraction, republishing, commercial redistribution, or use of substantial portions to create another database or service requires permission unless applicable law permits the use.</p>
                <p className="mt-2">Copyright and permitted-use details are set out in the <a href="/copyright" className="font-semibold text-blue-700 underline">Copyright Policy</a>.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">Third-party rights</h2>
                <p className="mt-2">CISCE, ICSE, ISC, school names, examination-board materials, third-party software, quotations, and other external marks or materials are not claimed as Target95 property. Their respective owners retain their rights. Any use on the platform is subject to applicable law and any relevant permission or licence.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">Reporting suspected misuse</h2>
                <p className="mt-2">To report suspected impersonation, unauthorized brand use, or copyright misuse involving Target95, use the <a href="/contact" className="font-semibold text-blue-700 underline">Contact page</a>. Include the relevant URL, a description of the issue, and information showing the rights or relationship you are authorized to represent. Do not submit confidential credentials.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">No legal registration claim</h2>
                <p className="mt-2">Publishing this notice does not itself register a trademark, establish ownership of third-party material, or guarantee that every reported infringement will be removable. Formal rights and remedies depend on the applicable law, evidence, and facts.</p>
              </section>
            </div>
          </article>
        </div>
      </Container>
      <Footer />
    </main>
  );
}
