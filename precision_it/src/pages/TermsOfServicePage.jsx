// Terms of Service Page Component
import React from "react";



export default function TermsOfServicePage() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12">
      <h1 className="text-4xl font-bold text-purple-600 mb-2">
        Terms of Service
      </h1>
      <p className="text-gray-500 text-sm mb-8 pb-8 border-b-2 border-gray-200">
        Last Updated: October 9, 2025
      </p>

      <p className="text-gray-600 mb-6">
        Welcome to our service. By accessing or using our services, you agree to
        be bound by these Terms of Service. Please read them carefully.
      </p>

      <Section title="1. Acceptance of Terms">
        <p className="text-gray-600 mb-6">
          By creating an account or using our services, you agree to these Terms
          of Service and our Privacy Policy. If you do not agree to these terms,
          you may not use our services.
        </p>
      </Section>

      <Section title="2. Eligibility">
        <p className="text-gray-600 mb-6">
          You must be at least 13 years old to use our services. If you are
          under 18, you must have permission from a parent or guardian. By using
          our services, you represent that you meet these requirements.
        </p>
      </Section>

      <Section title="3. User Accounts">
        <Subsection title="3.1 Account Creation">
          <p className="text-gray-600 mb-4">
            To access certain features, you must create an account. You agree
            to:
          </p>
          <ul className="list-disc ml-6 space-y-2 text-gray-600 mb-6">
            <li>Provide accurate, current, and complete information</li>
            <li>Maintain and update your information</li>
            <li>Keep your password secure and confidential</li>
            <li>Notify us immediately of any unauthorized access</li>
            <li>Be responsible for all activities under your account</li>
          </ul>
        </Subsection>

        <Subsection title="3.2 Account Termination">
          <p className="text-gray-600 mb-6">
            We reserve the right to suspend or terminate your account if you
            violate these Terms of Service or engage in activities that harm our
            services or other users.
          </p>
        </Subsection>
      </Section>

      <Section title="4. Acceptable Use">
        <p className="text-gray-600 mb-4">
          You agree not to use our services to:
        </p>
        <ul className="list-disc ml-6 space-y-2 text-gray-600 mb-6">
          <li>Violate any applicable laws or regulations</li>
          <li>Infringe on intellectual property rights</li>
          <li>Transmit harmful, offensive, or inappropriate content</li>
          <li>Harass, threaten, or harm other users</li>
          <li>Distribute spam or unsolicited messages</li>
          <li>Attempt to gain unauthorized access to our systems</li>
          <li>Interfere with the proper functioning of our services</li>
          <li>Use automated systems or bots without permission</li>
          <li>Impersonate others or misrepresent your identity</li>
        </ul>

        <HighlightBox>
          <span className="font-semibold">Violation Notice:</span> Any violation
          of these acceptable use policies may result in immediate termination
          of your account and potential legal action.
        </HighlightBox>
      </Section>

      <Section title="5. Content">
        <Subsection title="5.1 Your Content">
          <p className="text-gray-600 mb-6">
            You retain ownership of content you submit to our services. By
            submitting content, you grant us a worldwide, non-exclusive,
            royalty-free license to use, reproduce, modify, and distribute your
            content in connection with our services.
          </p>
        </Subsection>

        <Subsection title="5.2 Content Standards">
          <p className="text-gray-600 mb-4">
            You are solely responsible for your content. Your content must not:
          </p>
          <ul className="list-disc ml-6 space-y-2 text-gray-600 mb-6">
            <li>Violate any laws or third-party rights</li>
            <li>Contain malware or malicious code</li>
            <li>Be defamatory, obscene, or offensive</li>
            <li>Include private information of others without consent</li>
          </ul>
        </Subsection>

        <Subsection title="5.3 Our Content">
          <p className="text-gray-600 mb-6">
            All content provided by us, including text, graphics, logos, and
            software, is owned by us or our licensors and is protected by
            intellectual property laws.
          </p>
        </Subsection>
      </Section>

      <Section title="6. Payment and Subscriptions">
        <Subsection title="6.1 Fees">
          <p className="text-gray-600 mb-6">
            Some features may require payment. You agree to pay all applicable
            fees as described at the time of purchase.
          </p>
        </Subsection>

        <Subsection title="6.2 Billing">
          <p className="text-gray-600 mb-4">For subscription services:</p>
          <ul className="list-disc ml-6 space-y-2 text-gray-600 mb-6">
            <li>You will be billed in advance on a recurring basis</li>
            <li>
              You authorize us to charge your payment method automatically
            </li>
            <li>Prices may change with 30 days' notice</li>
            <li>You can cancel your subscription at any time</li>
          </ul>
        </Subsection>

        <Subsection title="6.3 Refunds">
          <p className="text-gray-600 mb-6">
            Refund policies vary by product and will be clearly stated at the
            time of purchase. Generally, fees are non-refundable except as
            required by law.
          </p>
        </Subsection>
      </Section>

      <Section title="7. Intellectual Property">
        <p className="text-gray-600 mb-6">
          Our services and all associated intellectual property rights remain
          our property or that of our licensors. You may not copy, modify,
          distribute, or create derivative works without our express permission.
        </p>
      </Section>

      <Section title="8. Third-Party Services">
        <p className="text-gray-600 mb-6">
          Our services may contain links to third-party websites or services. We
          are not responsible for the content, privacy policies, or practices of
          third-party services.
        </p>
      </Section>

      <Section title="9. Disclaimer of Warranties">
        <p className="text-gray-600 mb-6">
          Our services are provided "as is" and "as available" without
          warranties of any kind, either express or implied. We do not guarantee
          that our services will be uninterrupted, secure, or error-free.
        </p>
      </Section>

      <Section title="10. Limitation of Liability">
        <p className="text-gray-600 mb-6">
          To the maximum extent permitted by law, we shall not be liable for any
          indirect, incidental, special, consequential, or punitive damages
          arising from your use of our services.
        </p>
      </Section>

      <Section title="11. Indemnification">
        <p className="text-gray-600 mb-6">
          You agree to indemnify and hold us harmless from any claims, damages,
          losses, and expenses arising from your violation of these Terms of
          Service or your use of our services.
        </p>
      </Section>

      <Section title="12. Dispute Resolution">
        <Subsection title="12.1 Governing Law">
          <p className="text-gray-600 mb-6">
            These Terms shall be governed by and construed in accordance with
            the laws of [Your Jurisdiction], without regard to its conflict of
            law provisions.
          </p>
        </Subsection>

        <Subsection title="12.2 Arbitration">
          <p className="text-gray-600 mb-6">
            Any disputes arising from these Terms or our services shall be
            resolved through binding arbitration, except where prohibited by
            law.
          </p>
        </Subsection>
      </Section>

      <Section title="13. Changes to Terms">
        <p className="text-gray-600 mb-6">
          We reserve the right to modify these Terms at any time. We will notify
          you of material changes via email or through our services. Your
          continued use after changes constitutes acceptance of the new Terms.
        </p>
      </Section>

      <Section title="14. Termination">
        <p className="text-gray-600 mb-6">
          You may terminate your account at any time by contacting us. We may
          terminate or suspend your access immediately, without notice, for any
          violation of these Terms.
        </p>
      </Section>

      <Section title="15. Severability">
        <p className="text-gray-600 mb-6">
          If any provision of these Terms is found to be unenforceable, the
          remaining provisions will remain in full force and effect.
        </p>
      </Section>

      <Section title="16. Entire Agreement">
        <p className="text-gray-600 mb-6">
          These Terms, along with our Privacy Policy, constitute the entire
          agreement between you and us regarding the use of our services.
        </p>
      </Section>

      <ContactBox title="17. Contact Information">
        <p className="text-gray-600 mb-4">
          For questions about these Terms of Service, please contact us:
        </p>
        <p className="text-gray-600">
          <span className="font-semibold">Email:</span>{" "}
          training@it-precision.com
          <br />
          <span className="font-semibold">Address:</span> PLOT NO. 80, SATYA SAI
          BABA SOCIETY, WADI, NAGPUR, MAHARASHTRA -440023
          <br />
          <span className="font-semibold">Phone:</span> +91-7517011323
        </p>
      </ContactBox>
    </div>
  );
}
