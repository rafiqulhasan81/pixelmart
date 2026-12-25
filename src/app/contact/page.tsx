
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-card px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 font-semibold text-primary">
            CONTACT PIXELMART
          </p>

          <h1 className="mb-6 text-4xl font-bold text-foreground md:text-5xl">
            We Would Love to Hear From You
          </h1>

          <p className="text-lg leading-8 text-muted-foreground">
            Have a question, need assistance, or want to share your
            feedback? We are here to help make your PixelMart
            experience better.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 font-semibold text-primary">
              GET IN TOUCH
            </p>

            <h2 className="mb-6 text-3xl font-bold text-foreground">
              Let's Start a Conversation
            </h2>

            <p className="mb-10 leading-8 text-muted-foreground">
              Whether you are a buyer or a creator, your questions
              and feedback matter to us. Choose the appropriate
              contact option and get in touch.
            </p>

            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-2xl">
                  ✉️
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Email Support
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    For general questions and assistance.
                  </p>
                  <p className="mt-2 text-sm text-primary">
                    Contact us through our support email.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-2xl">
                  💬
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Buyer & Creator Support
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Need help with products, purchases, or selling?
                    We are ready to assist.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-2xl">
                  🤝
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Feedback & Suggestions
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Your ideas help us improve PixelMart.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Message Card */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <h2 className="mb-4 text-2xl font-bold text-foreground">
              How Can We Help?
            </h2>

            <p className="mb-8 leading-7 text-muted-foreground">
              For assistance with your account, purchases, or
              digital products, please use the appropriate support
              channel provided by PixelMart.
            </p>

            <div className="rounded-xl bg-primary/10 p-6">
              <h3 className="mb-3 font-semibold text-foreground">
                Explore PixelMart
              </h3>

              <p className="mb-5 text-sm leading-7 text-muted-foreground">
                Discover digital products created by talented
                creators and find something useful for your needs.
              </p>

              <Link
                href="/explore"
                className="inline-flex items-center rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
              >
                Explore Products →
              </Link>
            </div>

            <p className="mt-8 text-sm leading-6 text-muted-foreground">
              We appreciate your interest in PixelMart and look
              forward to connecting with you.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
