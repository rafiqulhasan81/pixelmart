
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | PixelMart",
  description:
    "Read the Terms & Conditions that govern the use of the PixelMart digital marketplace.",
};

type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

const sections: LegalSection[] = [
  {
    id: "acceptance-of-terms",
    title: "1. Acceptance of Terms",
    content: (
      <>
        <p>
          Welcome to PixelMart. These Terms &amp; Conditions
          (&ldquo;Terms&rdquo;) govern your access to and use of the PixelMart
          website, services, and digital marketplace (collectively, the
          &ldquo;Platform&rdquo;).
        </p>
        <p>
          By creating an account, browsing, buying, or selling on PixelMart,
          you agree to be bound by these Terms and by our{" "}
          <Link
            href="/privacy"
            className="font-semibold text-primary underline-offset-2 hover:underline"
          >
            Privacy Policy
          </Link>
          . If you do not agree with these Terms, please do not use the
          Platform.
        </p>
      </>
    ),
  },
  {
    id: "eligibility-and-accounts",
    title: "2. Eligibility and Accounts",
    content: (
      <>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            You must be at least 13 years old (or the minimum age of legal
            capacity in your jurisdiction) to use PixelMart. If you are under
            the age of majority, you may use the Platform only with the
            involvement of a parent or legal guardian.
          </li>
          <li>
            You agree to provide accurate, current, and complete information
            when registering and to keep your account details up to date.
          </li>
          <li>
            You are responsible for maintaining the confidentiality of your
            login credentials and for all activity that occurs under your
            account. Notify us immediately if you suspect unauthorized use.
          </li>
          <li>
            Accounts are assigned a role — buyer, seller, or admin. Seller
            access may require an application and approval. You may not create
            accounts for fraudulent purposes or impersonate another person.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "buying-digital-products",
    title: "3. Buying Digital Products",
    content: (
      <>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            PixelMart displays approved digital products listed by creators.
            Product descriptions, prices, and availability are set by sellers
            and may change without notice.
          </li>
          <li>
            When you place an order, you agree to pay the listed price (and any
            applicable taxes or fees shown at checkout). Orders are subject to
            payment verification and acceptance.
          </li>
          <li>
            Because digital products are delivered electronically, you are
            responsible for reviewing the product details, format, and
            compatibility requirements before purchasing.
          </li>
          <li>
            Access to purchased digital products is provided to the account
            used at checkout and may be subject to the license terms described
            in the product listing.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "selling-on-pixelmart",
    title: "4. Selling on PixelMart",
    content: (
      <>
        <p>If you use PixelMart as a seller or creator, you additionally agree that:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            You own or have all necessary rights and licenses to the products,
            files, images, and descriptions you upload.
          </li>
          <li>
            Your listings are accurate, complete, and not misleading, and your
            digital files are free of malware, viruses, or harmful code.
          </li>
          <li>
            Products are subject to review and may be approved, rejected, or
            removed by PixelMart administrators. We may request changes or
            remove content that violates these Terms.
          </li>
          <li>
            You will comply with all applicable laws and will not list
            prohibited, illegal, infringing, or harmful content.
          </li>
          <li>
            Fees, commissions, payouts, and earning details, where applicable,
            are presented in the seller dashboard and may be updated with
            notice.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "licenses-and-intellectual-property",
    title: "5. Licenses and Intellectual Property",
    content: (
      <>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Unless a listing states otherwise, purchasing a product grants you
            a license to use it as described in the listing. You may not
            resell, redistribute, share, or claim ownership of purchased
            products unless the listing or applicable law expressly permits
            it.
          </li>
          <li>
            Creators retain ownership of the intellectual property in the
            products they list. By uploading content, you grant PixelMart a
            non-exclusive, worldwide, royalty-free license to host, display,
            and promote that content on the Platform for the purpose of
            operating the marketplace.
          </li>
          <li>
            The PixelMart name, logo, design, and site content are owned by or
            licensed to PixelMart and may not be used without our prior
            written permission.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "payments",
    title: "6. Payments",
    content: (
      <p>
        Payments are processed through a third-party payment gateway, currently
        SSLCommerz. By making a purchase, you authorize the payment provider to
        charge your selected payment method for the total order amount. We do
        not store your full card or bank account details. PixelMart is not
        responsible for errors, delays, or outages caused by third-party
        payment providers, though we will make reasonable efforts to help
        resolve payment issues affecting your order.
      </p>
    ),
  },
  {
    id: "refunds-and-cancellations",
    title: "7. Refunds and Cancellations",
    content: (
      <>
        <p>
          Digital products are delivered electronically and are generally
          non-refundable once purchased or accessed, except where required by
          applicable law. We may approve a refund at our discretion in cases
          such as:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>The product was not delivered or cannot be accessed.</li>
          <li>
            The delivered product is materially different from its description.
          </li>
          <li>A duplicate or unauthorized charge occurred.</li>
        </ul>
        <p>
          Refund requests should be submitted to{" "}
          <a
            href="mailto:support@pixelmart.com"
            className="font-semibold text-primary underline-offset-2 hover:underline"
          >
            support@pixelmart.com
          </a>{" "}
          within a reasonable time after purchase with your order details.
          Approved refunds are returned through the original payment method.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "8. Acceptable Use",
    content: (
      <>
        <p>You agree not to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Violate any applicable law or infringe the rights of others,
            including intellectual property rights.
          </li>
          <li>
            Upload or share viruses, malware, spam, or any harmful or
            unlawful content.
          </li>
          <li>
            Post false, misleading, abusive, harassing, hateful, or obscene
            content, including in reviews or product listings.
          </li>
          <li>
            Attempt to gain unauthorized access to other accounts, servers, or
            systems, or interfere with the proper working of the Platform.
          </li>
          <li>
            Scrape, copy, or systematically harvest content or data from the
            Platform without permission.
          </li>
          <li>
            Manipulate reviews, ratings, prices, or payment processes, or
            engage in fraudulent transactions.
          </li>
        </ul>
        <p>
          We may suspend or terminate access for violations of this section
          and may remove content that breaches these Terms.
        </p>
      </>
    ),
  },
  {
    id: "user-content",
    title: "9. Reviews and User Content",
    content: (
      <p>
        You are responsible for any content you submit, including reviews,
        ratings, profile information, and product listings. By submitting
        content, you grant PixelMart a non-exclusive, royalty-free license to
        display, distribute, and use that content in connection with operating
        and promoting the Platform. You represent that your content is
        truthful, lawful, and does not violate the rights of any third party.
        PixelMart reserves the right to edit or remove content that violates
        these Terms or is otherwise inappropriate.
      </p>
    ),
  },
  {
    id: "disclaimers",
    title: "10. Disclaimers",
    content: (
      <p>
        The Platform is provided on an &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo; basis. To the fullest extent permitted by law,
        PixelMart disclaims all warranties, express or implied, including
        implied warranties of merchantability, fitness for a particular
        purpose, and non-infringement. PixelMart does not warrant that the
        Platform will be uninterrupted, secure, or error-free, or that any
        product listed by a creator will meet your expectations. Creators are
        solely responsible for the products and content they publish.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "11. Limitation of Liability",
    content: (
      <p>
        To the maximum extent permitted by applicable law, PixelMart and its
        team shall not be liable for any indirect, incidental, special,
        consequential, or punitive damages, or for any loss of profits,
        revenue, data, or goodwill, arising out of or related to your use of
        the Platform or any product purchased through it. Our total liability
        for any claim relating to a purchase shall not exceed the amount you
        paid to PixelMart for the product giving rise to the claim.
      </p>
    ),
  },
  {
    id: "termination",
    title: "12. Termination",
    content: (
      <p>
        You may stop using the Platform at any time. We may suspend or
        terminate your account or restrict your access if we reasonably
        believe you have violated these Terms, engaged in fraudulent or
        harmful activity, or if required by law. Provisions concerning
        intellectual property, disclaimers, limitation of liability, and
        disputes shall survive termination.
      </p>
    ),
  },
  {
    id: "changes-to-terms",
    title: "13. Changes to These Terms",
    content: (
      <p>
        We may update these Terms from time to time to reflect changes in the
        Platform, our practices, or legal requirements. When we do, we will
        revise the &ldquo;Last updated&rdquo; date at the top of this page.
        Material changes will be communicated through a notice on the site or
        by email where appropriate. Your continued use of PixelMart after
        updated Terms take effect constitutes your acceptance of those Terms.
      </p>
    ),
  },
  {
    id: "contact-us",
    title: "14. Contact Us",
    content: (
      <p>
        If you have any questions about these Terms &amp; Conditions, please
        contact us at{" "}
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

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-card px-6 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 font-semibold text-primary">LEGAL</p>

          <h1 className="mb-5 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Terms &amp; Conditions
          </h1>

          <p className="text-base leading-8 text-slate-600 sm:text-lg">
            Please read these terms carefully. They outline the rules,
            responsibilities, and agreements that apply when you use PixelMart.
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
          be honest, respect creators and buyers, pay for what you download,
          and only sell work you have the right to share. Using PixelMart
          means you accept these rules.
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
              Want to know how we handle your data?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Read our Privacy Policy to learn what information we collect and
              how it is protected.
            </p>
          </div>

          <Link
            href="/privacy"
            className="shrink-0 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent"
          >
            View Privacy Policy →
          </Link>
        </div>
      </section>
    </main>
  );
}
