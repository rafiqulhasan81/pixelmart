
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | PixelMart",
  description:
    "Learn how PixelMart collects, uses, shares, and protects your personal information.",
};

type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: (
      <>
        <p>
          PixelMart (&ldquo;PixelMart&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is a digital marketplace
          that connects creators with buyers of digital products. We are
          committed to protecting your privacy and handling your personal
          information responsibly.
        </p>
        <p>
          This Privacy Policy explains what information we collect when you
          visit or use PixelMart, how we use and share that information, and
          the choices and rights you have. By creating an account or using the
          platform, you agree to the practices described in this policy.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "2. Information We Collect",
    content: (
      <>
        <p>We collect information you provide directly and data generated as you use PixelMart:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong className="font-semibold text-foreground">Account information:</strong>{" "}
            your name, email address, password (stored in hashed form by our
            authentication provider), account role (buyer, seller, or admin),
            and profile picture.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Profile and contact details:</strong>{" "}
            your phone number, city, and address if you choose to add them to
            your profile.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Orders and transactions:</strong>{" "}
            the products you purchase, order dates, amounts, and payment
            status. Payments are processed by our third-party payment partner;
            we do not store full card or bank account numbers.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Seller content:</strong>{" "}
            product listings, descriptions, pricing, images, and digital files
            that sellers upload to the marketplace.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Reviews and communications:</strong>{" "}
            ratings, reviews, feedback, and any messages you send to our
            support team.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Technical data:</strong>{" "}
            IP address, browser and device information, pages visited, and
            session information needed to keep you signed in and secure the
            platform.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "3. How We Use Your Information",
    content: (
      <>
        <p>We use the information we collect to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Create and manage your account and keep you signed in.</li>
          <li>
            Process orders, verify payments, and give buyers access to
            purchased digital products.
          </li>
          <li>
            Display your profile picture, name, and public creator or review
            cards within the marketplace where applicable.
          </li>
          <li>
            Review, approve, and moderate product listings and reviews to keep
            the marketplace trustworthy.
          </li>
          <li>
            Respond to support requests, feedback, and inquiries, and send
            important service-related messages about your account or orders.
          </li>
          <li>
            Detect, prevent, and address fraud, abuse, security incidents, and
            violations of our Terms &amp; Conditions.
          </li>
          <li>
            Understand how PixelMart is used so we can improve our features,
            recommendations, and overall user experience.
          </li>
          <li>Comply with applicable legal and regulatory obligations.</li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies-and-sessions",
    title: "4. Cookies and Sessions",
    content: (
      <p>
        PixelMart uses strictly necessary cookies and session tokens to keep
        you logged in, remember your preferences, and protect your account
        from unauthorized access. We do not use advertising cookies or sell
        data to advertisers. You can control or delete cookies through your
        browser settings, but disabling essential cookies may prevent you
        from signing in or completing orders.
      </p>
    ),
  },
  {
    id: "payments",
    title: "5. Payments",
    content: (
      <p>
        Payments on PixelMart are handled by a third-party payment gateway
        (SSLCommerz). When you make a purchase, you provide your payment
        details directly to the payment provider, which processes the
        transaction according to its own privacy and security practices. We
        receive limited information about the transaction, such as the payment
        status, amount, and order reference, so we can confirm your order and
        provide access to your products.
      </p>
    ),
  },
  {
    id: "sharing-information",
    title: "6. How We Share Information",
    content: (
      <>
        <p>
          We do not sell your personal information. We share information only
          in the following circumstances:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong className="font-semibold text-foreground">Service providers:</strong>{" "}
            trusted providers that help us host the platform, store data and
            uploaded files, authenticate users, process payments, and send
            service messages.
          </li>
          <li>
            <strong className="font-semibold text-foreground">With other users:</strong>{" "}
            seller names and public profile details appear on product pages.
            Reviews and the name and profile picture attached to them may be
            displayed publicly on the site. Information needed to complete a
            purchase may be shared with the relevant seller.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Legal and safety reasons:</strong>{" "}
            when required by law, legal process, or to protect the rights,
            property, or safety of PixelMart, our users, or the public.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Business transfers:</strong>{" "}
            in connection with a merger, acquisition, or sale of assets, in
            which case information may be transferred subject to appropriate
            confidentiality protections.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "data-retention-and-security",
    title: "7. Data Retention and Security",
    content: (
      <>
        <p>
          We retain your personal information for as long as your account is
          active or as needed to provide the marketplace, resolve disputes,
          enforce our agreements, and meet legal obligations. When information
          is no longer needed, we delete or anonymize it.
        </p>
        <p>
          We use reasonable technical and organizational measures, including
          encrypted connections and access controls, to protect your data.
          However, no method of transmission or storage is completely secure,
          and we cannot guarantee absolute security. Please keep your account
          credentials confidential and notify us promptly if you suspect
          unauthorized access.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "8. Your Rights and Choices",
    content: (
      <>
        <p>Depending on where you live, you may have the right to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Access the personal information we hold about you and request a
            copy.
          </li>
          <li>
            Correct inaccurate information — you can update most profile
            details, including your phone number, city, address, and profile
            picture, directly from your dashboard.
          </li>
          <li>
            Request deletion of your account and personal information, subject
            to legal and operational retention requirements.
          </li>
          <li>
            Object to or restrict certain processing, or withdraw consent
            where processing is based on consent.
          </li>
          <li>
            Lodge a complaint with your local data protection authority where
            applicable.
          </li>
        </ul>
        <p>
          To exercise these rights, email us at{" "}
          <a
            href="mailto:support@pixelmart.com"
            className="font-semibold text-primary underline-offset-2 hover:underline"
          >
            support@pixelmart.com
          </a>
          . We may need to verify your identity before acting on a request.
        </p>
      </>
    ),
  },
  {
    id: "childrens-privacy",
    title: "9. Children’s Privacy",
    content: (
      <p>
        PixelMart is not intended for children under the age of 13 (or the
        minimum age required in your jurisdiction). We do not knowingly
        collect personal information from children. If you believe a child has
        provided us with personal information, please contact us and we will
        take steps to delete it.
      </p>
    ),
  },
  {
    id: "third-party-links",
    title: "10. Third-Party Links and Services",
    content: (
      <p>
        The platform may contain links to third-party websites, tools, or
        services that we do not control. This Privacy Policy does not apply to
        those third parties, and we are not responsible for their privacy
        practices. We encourage you to review the privacy policies of any
        third-party service you use.
      </p>
    ),
  },
  {
    id: "changes-to-this-policy",
    title: "11. Changes to This Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time to reflect changes
        in our practices, features, or legal requirements. When we make
        changes, we will revise the &ldquo;Last updated&rdquo; date at the top
        of this page. If the changes are material, we will take reasonable
        steps to notify you, such as posting a notice on the site or emailing
        you. Your continued use of PixelMart after changes take effect means
        you accept the updated policy.
      </p>
    ),
  },
  {
    id: "contact-us",
    title: "12. Contact Us",
    content: (
      <p>
        If you have questions, concerns, or requests regarding this Privacy
        Policy or how we handle your information, contact us at{" "}
        <a
          href="mailto:support@pixelmart.com"
          className="font-semibold text-primary underline-offset-2 hover:underline"
        >
          support@pixelmart.com
        </a>{" "}
        or through our{" "}
        <Link
          href="/contact"
          className="font-semibold text-primary underline-offset-2 hover:underline"
        >
          Contact page
        </Link>
        .
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-card px-6 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 font-semibold text-primary">LEGAL</p>

          <h1 className="mb-5 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Privacy Policy
          </h1>

          <p className="text-base leading-8 text-slate-600 sm:text-lg">
            Your privacy matters at PixelMart. This policy explains what
            information we collect, how we use it, and the choices you have.
          </p>

          <p className="mt-5 text-sm text-slate-500">
            Last updated: December 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <div className="mb-10 rounded-2xl border border-violet-100 bg-violet-50/70 p-5 text-sm leading-7 text-foreground/80 sm:p-6">
          <strong className="font-semibold text-primary">
            In short:
          </strong>{" "}
          we collect only the information needed to run your account, process
          orders, and keep PixelMart safe. We never sell your personal data.
        </div>

        <article className="space-y-10">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28"
            >
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                {section.title}
              </h2>

              <div className="mt-3 space-y-3 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                {section.content}
              </div>
            </section>
          ))}
        </article>

        {/* Related Link */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-bold text-foreground">
              Looking for the rules of using PixelMart?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Read our Terms &amp; Conditions to understand your rights and
              responsibilities.
            </p>
          </div>

          <Link
            href="/terms"
            className="shrink-0 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent"
          >
            View Terms &amp; Conditions →
          </Link>
        </div>
      </section>
    </main>
  );
}
