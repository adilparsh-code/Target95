import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Container from "../components/ui/Container";

export const metadata = {
  title: "Educational Disclaimer",
  description: "Educational, examination-board independence, and accuracy disclaimer for Target95.",
};

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      <Navbar />
      <div className="h-20 sm:h-24 lg:h-28" />
      <Container>
        <div className="py-10 sm:py-14">
          <article className="mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Educational Disclaimer</h1>
            <p className="mt-3 text-sm text-gray-500">Last reviewed: December 16, 2026</p>
            <div className="mt-8 space-y-7 leading-7 text-gray-700">
              <section>
                <h2 className="text-xl font-bold text-gray-900">Independent platform; no board affiliation</h2>
                <p className="mt-2">Target95 is an independent educational platform. It is not affiliated with, endorsed by, sponsored by, or officially associated with the Council for the Indian School Certificate Examinations (CISCE), ICSE, or ISC.</p>
                <p className="mt-2">References to CISCE, ICSE, ISC, curricula, examination formats, or board names are used only to identify the educational context. All third-party names, marks, logos, publications, and materials remain the property of their respective owners. No partnership, authorization, or endorsement is implied.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">Educational information</h2>
                <p className="mt-2">Target95 provides learning resources, explanations, practice questions, worked examples, and other study support. Content is intended for educational assistance and should be checked against the latest official syllabus, circulars, specimen papers, and instructions issued by the relevant board or school.</p>
                <p className="mt-2">Syllabi, examination formats, and official instructions may change. Target95 does not replace official board publications, classroom teaching, or advice from a student&apos;s school.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">Accuracy and outcomes</h2>
                <p className="mt-2">We make reasonable efforts to review educational content, but errors, omissions, or technical issues may occur. Report a suspected error through the Contact page with the relevant page URL and details so it can be reviewed.</p>
                <p className="mt-2">Individual learning and examination outcomes depend on many factors. Target95 does not guarantee a particular grade, score, admission, or examination result.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">Third-party services and links</h2>
                <p className="mt-2">The platform may rely on third-party infrastructure or link to external resources. Those services and resources are governed by their own terms and policies. Their inclusion does not imply endorsement by Target95.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">Contact</h2>
                <p className="mt-2">For questions or corrections, use the <a href="/contact" className="font-semibold text-blue-700 underline">Contact page</a>. Do not send passwords, authentication codes, or full payment-card details.</p>
              </section>
            </div>
          </article>
        </div>
      </Container>
      <Footer />
    </main>
  );
}
