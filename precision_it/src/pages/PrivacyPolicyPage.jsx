import React, { useState } from "react";
import Footer from "./Footer";

export default function App() {
  const [activePage, setActivePage] = useState("terms");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePageChange = (page) => {
    setActivePage(page);
    scrollToTop();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-300 to-indigo-300 text-black py-8 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold mb-2">IT PRECISION</h1>
            <p className="text-xl font-semibold">INSTITUTE OF TECHNOLOGY</p>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-md border-b-2 border-purple-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 py-4">
            <button
              onClick={() => (window.location.href = "/")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-gray-600 hover:text-indigo-700 hover:bg-indigo-50 transition-all duration-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Home
            </button>
            <button
              onClick={() => handlePageChange("terms")}
              className={`px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 ${
                activePage === "terms"
                  ? "bg-gradient-to-r from-purple-400 to-indigo-400 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Terms & Conditions
            </button>
            <button
              onClick={() => handlePageChange("privacy")}
              className={`px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 ${
                activePage === "privacy"
                  ? "bg-gradient-to-r from-purple-400 to-indigo-400 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activePage === "terms" ? <TermsPage /> : <PrivacyPage />}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

function TermsPage() {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-purple-300 to-indigo-500 bg-clip-text text-transparent mb-3">
          Terms & Conditions
        </h2>
        <p className="text-gray-500 text-sm">Effective Date: October 9, 2025</p>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 mb-8 border-l-4 border-purple-500">
        <p className="text-gray-700 leading-relaxed">
          Please read these Terms & Conditions carefully before enrolling in any
          course offered by IT Precision Institute of Technology. By registering
          and participating in our training programs, you agree to abide by
          these terms.
        </p>
      </div>

      <Section number="1" title="Admission & Enrollment">
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Admission is confirmed only after successful payment of
              registration fees as per institute policy.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Candidates must provide accurate personal details (name, email,
              phone number, etc.) at the time of enrollment.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              The institute reserves the right to reject admission in case of
              incomplete or false information.
            </span>
          </li>
        </ul>
      </Section>

      <Section number="2" title="Course Fees & Payment">
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Course fees once paid are{" "}
              <strong>non-refundable and non-transferable</strong>, except in
              cases where the course is cancelled by the institute.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Payment must be made through the approved payment methods (bank
              transfer, UPI, credit/debit card, etc.).
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Fees must be cleared before accessing the full course or
              certification.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Any installment-based payment must be completed within the agreed
              timeline; failure to do so may lead to suspension of course
              access.
            </span>
          </li>
        </ul>
      </Section>

      <Section number="3" title="Course Delivery & Access">
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Training will be delivered online through the institute's chosen
              platforms (Zoom, Google Meet, LMS portal, etc.).
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Candidates are responsible for arranging their own internet
              connectivity, devices, and software required for attending
              classes.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Course access (videos, materials, LMS login) is valid only for the
              duration specified at the time of admission.
            </span>
          </li>
        </ul>
      </Section>

      <Section number="4" title="Study Material & Intellectual Property">
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              All study materials, video lectures, assignments, and notes
              provided are the intellectual property of the institute.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Candidates are granted personal, non-transferable access to use
              materials only for their own learning.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              <strong>
                Sharing, copying, selling, or distributing study content without
                written consent is strictly prohibited
              </strong>{" "}
              and may lead to legal action.
            </span>
          </li>
        </ul>
      </Section>

      <Section number="5" title="Attendance & Participation">
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Regular attendance in live/online classes is expected to gain
              maximum benefit from the training.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              The institute will not be responsible for any loss of learning due
              to candidate's absence.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Recordings (if provided) are for reference only and may not be
              available indefinitely.
            </span>
          </li>
        </ul>
        <AlertBox>
          If a student is unable to attend any live training session, the
          institute will provide access to the recorded lecture of that session
          for reference and learning purposes. The student shall not be entitled
          to request a one-on-one class or a separate re-scheduled session for
          the missed topic.
        </AlertBox>
      </Section>

      <Section number="6" title="Assessments & Certification">
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Candidates must complete all assignments, projects, and
              assessments to be eligible for certification.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Certification will only be issued to candidates who meet the
              minimum attendance and performance criteria.
            </span>
          </li>
        </ul>
      </Section>

      <Section number="7" title="Code of Conduct">
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Candidates are advised to maintain professionalism and respectful
              behavior during classes, chat groups, or any institute-managed
              communication channels.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              The institute strongly discourages the exchange of personal
              contact details (including phone numbers, social media, etc.)
              between candidates, especially where it may lead to personal
              disputes or misconduct.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Any personal conflicts, disputes, or issues (including those
              arising from interactions between candidates of opposite genders)
              are strictly prohibited.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              The institute will not interfere in personal or legal disputes
              (police complaints, harassment claims, or similar actions) of
              candidates.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              In case of severe misconduct affecting the learning environment,
              the institute reserves the right to suspend or terminate the
              admission of the candidates involved,{" "}
              <strong>without refund</strong>.
            </span>
          </li>
        </ul>
      </Section>

      <Section number="8" title="Technical Support & Limitations">
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              The institute provides reasonable technical support for accessing
              course materials.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              The institute is not liable for technical issues on the
              candidate's side (poor internet, outdated devices, etc.).
            </span>
          </li>
        </ul>
      </Section>

      <Section number="9" title="Privacy & Data Usage">
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Candidate's personal data will be used strictly for academic,
              certification, and administrative purposes.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              The institute will not sell or misuse candidate's information for
              unauthorized purposes.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              The Institute reserves the right to use the candidate's
              photograph, name, course details, and placement information
              (including company name, designation, and location) for marketing,
              advertising, and promotional purposes.
            </span>
          </li>
        </ul>
      </Section>

      <Section number="10" title="Refund & Cancellation Policy">
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              <strong>
                No refund will be issued once the admission is confirmed and
                access to course material is provided.
              </strong>
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              In case the institute cancels the course, the paid amount by
              candidate will be refunded.
            </span>
          </li>
        </ul>
      </Section>

      <Section number="11" title="Marketing and Promotional Rights">
        <p className="text-gray-700 leading-relaxed">
          The institute reserves the right to use a student's name, photograph,
          testimonial, and details of employment or placement (including company
          name and designation) for promotional, advertising, and marketing
          purposes across print, digital, and social media platforms. Such usage
          will be solely intended to highlight student success stories and
          institute achievements, without any financial obligation to the
          student.
        </p>
      </Section>

      <Section number="12" title="Amendments">
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              The institute reserves the right to amend these terms & conditions
              at any time as required.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Candidates will be informed of updates, and continued engagement
              implies acceptance of the amended terms.
            </span>
          </li>
        </ul>
      </Section>
    </div>
  );
}

function PrivacyPage() {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-purple-300 to-indigo-500 bg-clip-text text-transparent mb-3">
          Privacy Policy
        </h2>
        <p className="text-gray-500 text-sm">Effective Date: October 9, 2025</p>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 mb-8 border-l-4 border-purple-500">
        <p className="text-gray-700 leading-relaxed">
          At IT Precision Institute of Technology, we respect your privacy and
          are committed to protecting your personal information. This Privacy
          Policy outlines how we collect, use, and safeguard your data.
        </p>
      </div>

      <Section number="1" title="Information We Collect">
        <p className="text-gray-700 mb-4">
          We collect the following types of information:
        </p>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              <strong>Personal Information:</strong> Name, email address, phone
              number, and other contact details provided during enrollment.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              <strong>Academic Information:</strong> Course enrollment details,
              attendance records, assignment submissions, and assessment
              results.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              <strong>Payment Information:</strong> Transaction details for
              course fees (processed securely through approved payment
              gateways).
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              <strong>Technical Data:</strong> IP address, device information,
              and usage data when accessing our online platforms.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              <strong>Photographs and Testimonials:</strong> Images and feedback
              shared for promotional purposes.
            </span>
          </li>
        </ul>
      </Section>

      <Section number="2" title="How We Use Your Information">
        <p className="text-gray-700 mb-4">
          We use your personal information for the following purposes:
        </p>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              To process your enrollment and manage your course participation
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              To provide access to course materials, recordings, and LMS
              platforms
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              To communicate important updates regarding classes, schedules, and
              policies
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              To issue certificates upon successful completion of courses
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>To process payments and maintain financial records</span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>To improve our training programs and services</span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              For marketing, advertising, and promotional purposes (including
              student success stories and placements)
            </span>
          </li>
        </ul>
      </Section>

      <Section number="3" title="Marketing and Promotional Use">
        <p className="text-gray-700 leading-relaxed mb-4">
          By enrolling in our institute, you consent to the use of your
          photograph, name, course details, and placement information (including
          company name, designation, and location) for marketing, advertising,
          and promotional purposes across:
        </p>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>Print media (brochures, flyers, newspapers)</span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Digital platforms (website, social media, online advertisements)
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>Promotional videos and testimonials</span>
          </li>
        </ul>
      </Section>

      <Section number="4" title="Information Sharing">
        <p className="text-gray-700 mb-4">
          We do not sell or rent your personal information to third parties.
          However, we may share your information in the following circumstances:
        </p>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              <strong>Service Providers:</strong> With trusted third-party
              platforms (Zoom, Google Meet, payment gateways) necessary for
              delivering our services.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              <strong>Legal Requirements:</strong> When required by law or to
              protect our rights and safety.
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              <strong>Marketing Partners:</strong> For promotional purposes as
              outlined in our Terms & Conditions.
            </span>
          </li>
        </ul>
      </Section>

      <Section number="5" title="Data Security">
        <p className="text-gray-700 leading-relaxed">
          We implement reasonable security measures to protect your personal
          information from unauthorized access, disclosure, or misuse. However,
          no method of transmission over the internet is completely secure, and
          we cannot guarantee absolute security.
        </p>
      </Section>

      <Section number="6" title="Data Retention">
        <p className="text-gray-700 leading-relaxed">
          We retain your personal information for as long as necessary to
          fulfill the purposes outlined in this Privacy Policy, including
          maintaining academic records, issuing certifications, and complying
          with legal obligations.
        </p>
      </Section>

      <Section number="7" title="Your Rights">
        <p className="text-gray-700 mb-4">You have the right to:</p>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>Access your personal information held by the institute</span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>Request correction of inaccurate information</span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-3 mt-1">•</span>
            <span>
              Withdraw consent for marketing communications (subject to our
              promotional rights as per Terms & Conditions)
            </span>
          </li>
        </ul>
        <AlertBox>
          Please note that certain uses of your information (such as promotional
          materials featuring student success stories) are governed by the Terms
          & Conditions you agreed to upon enrollment.
        </AlertBox>
      </Section>

      <Section number="8" title="Cookies and Tracking">
        <p className="text-gray-700 leading-relaxed">
          Our website and online platforms may use cookies and similar tracking
          technologies to enhance user experience, analyze usage patterns, and
          deliver personalized content. You can manage cookie preferences
          through your browser settings.
        </p>
      </Section>

      <Section number="9" title="Third-Party Links">
        <p className="text-gray-700 leading-relaxed">
          Our platforms may contain links to third-party websites or services.
          We are not responsible for the privacy practices of these external
          sites. We encourage you to review their privacy policies.
        </p>
      </Section>

      <Section number="10" title="Changes to Privacy Policy">
        <p className="text-gray-700 leading-relaxed">
          We reserve the right to update this Privacy Policy at any time. Any
          changes will be posted on our website, and continued use of our
          services constitutes acceptance of the updated policy.
        </p>
      </Section>

      <Section number="11" title="Contact Us">
        <p className="text-gray-700 mb-4">
          If you have any questions or concerns about this Privacy Policy or how
          we handle your personal information, please contact us:
        </p>
        <div className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-lg p-6">
          <div className="space-y-2 text-gray-700">
            <p>
              <strong>Email:</strong> training@it-precision.com
            </p>
            <p>
              <strong>Phone:</strong> +91-7517011323
            </p>
            <p>
              <strong>Website:</strong> www.it-precision.com
            </p>
            <p>
              <strong>Address:</strong> Plot No. 80, Satya Sai Baba Society,
              Near NIT Garden, Wadi, Nagpur, Maharashtra - 440023
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}

function Section({ number, title, children }) {
  return (
    <div className="mb-8 pb-6 border-b border-gray-200 last:border-b-0">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
        <span className="bg-gradient-to-r from-purple-400 to-indigo-400 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3 shadow-md">
          {number}
        </span>
        {title}
      </h3>
      <div className="ml-11">{children}</div>
    </div>
  );
}

function AlertBox({ children }) {
  return (
    <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-lg mt-4 shadow-sm">
      <div className="flex items-start">
        <svg
          className="w-5 h-5 text-amber-500 mr-3 mt-0.5 flex-shrink-0"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
        <p className="text-gray-700 text-sm leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
