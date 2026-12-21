import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Container from "../components/ui/Container";

export const metadata = {
  title: "Privacy Policy",
  description: "How Target95 handles account, learning and platform information.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      <Navbar />
      <div className="h-20 sm:h-24 lg:h-28" />
      <Container>
        <div className="py-10 sm:py-14">
          <article className="mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Privacy Policy</h1>
            <p className="mt-3 text-sm text-gray-500">Last reviewed: December 16, 2026</p>
            <div className="mt-8 space-y-7 leading-7 text-gray-700">
              <section>
                <h2 className="text-xl font-bold text-gray-900">1. Who operates Target95</h2>
                <p className="mt-2">Target95 is an independent educational platform. This policy describes the account and learning information that the platform is designed to handle. The final published policy must be kept aligned with the services, SDKs, vendors and settings actually enabled in production.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">2. Information reflected in the current application</h2>
                <p className="mt-2">The application includes account registration and authentication, user profiles, learning progress, bookmarks, practice sessions, mock-test attempts and results. Depending on the features you use, records associated with your account may include your name, email address, selected board/class, saved questions, practice activity, progress markers and assessment results.</p>
                <p className="mt-2">The website may also receive technical information needed to deliver pages, protect accounts, diagnose errors and maintain service security. The exact categories depend on the hosting, authentication, monitoring and other providers enabled for the deployed version.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">3. How information is used</h2>
                <p className="mt-2">Account and learning records are used to provide sign-in, save learning activity, show progress, support practice and assessment features, and protect the platform against misuse. Do not rely on this list as a complete vendor-specific processing inventory until the production configuration has been audited.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">4. Storage and service providers</h2>
                <p className="mt-2">The repository includes Firebase client and server dependencies, and Firestore security rules govern several account and learning-data collections. This alone does not establish the production storage region, every enabled Firebase product, retention period, or all subprocessors. Those details must be verified against the live Firebase and hosting configuration before publication.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">5. Sharing and disclosure</h2>
                <p className="mt-2">Information may be processed by infrastructure or service providers when necessary to operate the platform, and may be disclosed where required by applicable law or to address security, fraud, or legal claims. The final policy should identify the actual providers and purposes used in production. Do not assume that data is never shared with processors merely because it is not sold.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">6. Security</h2>
                <p className="mt-2">The application uses authentication and access-control rules to restrict access to account-linked learning records. No internet service can be guaranteed completely secure. Users should protect their credentials and report suspected unauthorized access through the Contact page.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">7. Retention, access and deletion requests</h2>
                <p className="mt-2">You may contact Target95 to ask about personal information associated with your account, request correction, or request deletion where applicable law provides that right. A request may require identity verification and may be subject to legal, security, backup or record-retention requirements. Do not treat this statement as confirmation that self-service export or complete immediate deletion is currently implemented.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">8. Children and student information</h2>
                <p className="mt-2">Target95 is an educational platform that may be used by school students. Age, parental consent, and child-data requirements must be handled according to applicable Indian law and the actual audience and processing practices. Do not enter another person&apos;s personal information without appropriate authority. The operator must complete a child-data and consent review before relying on this page as the final production policy.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">9. Cookies, analytics and third-party tools</h2>
                <p className="mt-2">The exact cookies, analytics tools, embedded services and tracking technologies depend on the production deployment. They must be inventoried and described accurately, including how users can manage any non-essential technologies where required. This policy does not assert that a particular analytics vendor is enabled.</p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">10. Changes and contact</h2>
                <p className="mt-2">This policy may be updated when the platform, providers or legal requirements change. For privacy questions or requests, use the <a href="/contact" className="font-semibold text-blue-700 underline">Contact page</a>. Before production publication, the operator must verify the monitored privacy-contact email and any required grievance contact details.</p>
              </section>
            </div>
          </article>
        </div>
      </Container>
      <Footer />
    </main>
  );
}
