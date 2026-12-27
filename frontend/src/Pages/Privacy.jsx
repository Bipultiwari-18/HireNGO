
import { ShieldCheck } from "lucide-react";

const Privacy = () => {
  return (
    <div className="bg-white min-h-screen">

      {/* Page Header */}
      <section className="bg-green-50 py-16 px-6 text-center">
        <ShieldCheck size={42} className="text-green-700 mx-auto" />

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-5">
          Privacy Policy
        </h1>

        <p className="text-gray-600 mt-4">
          Your privacy matters to us. Learn how HireNGO handles information.
        </p>
      </section>

      {/* Privacy Content */}
      <section className="max-w-4xl mx-auto px-6 py-16 space-y-10">

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            1. Introduction
          </h2>
          <p className="text-gray-600 leading-relaxed">
            HireNGO respects the privacy of its users. This Privacy Policy
            explains how information may be collected, used and protected
            when individuals access or use our platform.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            2. Information We Collect
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Depending on the services used, information may include names,
            email addresses, contact details, educational qualifications,
            professional experience, resumes and organization details.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            3. How We Use Information
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Information may be used to support account management,
            facilitate recruitment activities, connect applicants with
            organizations, improve platform functionality and communicate
            relevant updates.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            4. Information Sharing
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Information may be shared with relevant organizations when
            applicants apply for opportunities. Information may also be
            disclosed where required by applicable law. We do not intend
            to sell users' personal information.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            5. Data Security
          </h2>
          <p className="text-gray-600 leading-relaxed">
            HireNGO aims to use appropriate technical and organizational
            measures to protect user information against unauthorized
            access, alteration, disclosure or destruction. However, no
            online system can guarantee absolute security.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            6. Cookies and Website Usage
          </h2>
          <p className="text-gray-600 leading-relaxed">
            The platform may use cookies or similar technologies to
            support website functionality, understand usage patterns
            and improve the user experience.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            7. User Rights
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Users may request access to, correction of or deletion of
            their personal information, subject to applicable laws
            and legitimate operational or legal requirements.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            8. Third-Party Services
          </h2>
          <p className="text-gray-600 leading-relaxed">
            HireNGO may contain links to third-party websites or services.
            Their privacy practices are governed by their own policies,
            and users should review those policies independently.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            9. Changes to This Policy
          </h2>
          <p className="text-gray-600 leading-relaxed">
            This Privacy Policy may be updated when necessary. Any
            revised version will be published on this page with
            appropriate updates to the policy information.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            10. Contact Information
          </h2>
          <p className="text-gray-600 leading-relaxed">
            For questions or requests relating to privacy, users may
            contact the HireNGO administration through the official
            contact channels provided on the platform.
          </p>
        </div>

      </section>
    </div>
  );
};

export default Privacy;
