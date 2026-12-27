
import { FileText } from "lucide-react";

const Terms = () => {
  return (
    <div className="bg-white min-h-screen">

      {/* Page Header */}
      <section className="bg-green-50 py-16 px-6 text-center">
        <FileText size={42} className="text-green-700 mx-auto" />

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-5">
          Terms of Service
        </h1>

        <p className="text-gray-600 mt-4">
          Please read these terms carefully before using HireNGO.
        </p>
      </section>

      {/* Terms Content */}
      <section className="max-w-4xl mx-auto px-6 py-16 space-y-10">

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            1. Introduction
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Welcome to HireNGO. These Terms of Service govern your access
            to and use of the HireNGO platform. By accessing or using our
            website, you agree to comply with these terms.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            2. About Our Platform
          </h2>
          <p className="text-gray-600 leading-relaxed">
            HireNGO is a recruitment platform designed to connect jobseekers,
            students, NGOs, non-profit organizations, CSR foundations and
            social enterprises through meaningful career opportunities.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            3. User Responsibilities
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Users agree to provide accurate information, maintain the
            confidentiality of their account credentials and use the
            platform responsibly. Users must not submit misleading,
            fraudulent or unlawful information.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            4. Jobseekers and Applicants
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Jobseekers are responsible for ensuring that their profiles,
            resumes and application details are accurate and up to date.
            Applying for an opportunity does not guarantee selection
            or employment.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            5. Organizations and Employers
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Organizations using HireNGO must provide genuine information
            about their identity and opportunities. They are responsible
            for ensuring that their job postings are accurate, lawful
            and non-discriminatory.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            6. Platform Usage
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Users must not misuse the platform, attempt unauthorized
            access, distribute harmful content or interfere with the
            operation and security of HireNGO.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            7. Intellectual Property
          </h2>
          <p className="text-gray-600 leading-relaxed">
            The HireNGO name, branding, website design and original
            platform content are protected by applicable intellectual
            property laws. Users may not reproduce or distribute
            protected content without appropriate permission.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            8. Limitation of Liability
          </h2>
          <p className="text-gray-600 leading-relaxed">
            HireNGO aims to provide a reliable platform but does not
            guarantee the accuracy of every listing or the outcome
            of any recruitment process. Users should independently
            verify opportunities before making decisions.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            9. Changes to These Terms
          </h2>
          <p className="text-gray-600 leading-relaxed">
            HireNGO may update these Terms of Service when necessary.
            Continued use of the platform after updated terms are
            published indicates acceptance of the revised terms.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            10. Contact Information
          </h2>
          <p className="text-gray-600 leading-relaxed">
            For questions regarding these Terms of Service, users may
            contact the HireNGO administration through the official
            contact channels provided on the platform.
          </p>
        </div>

      </section>
    </div>
  );
};

export default Terms;
