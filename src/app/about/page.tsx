
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-card px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 font-semibold text-primary">
            ABOUT PIXELMART
          </p>

          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            A Marketplace Where Creativity Meets Opportunity
          </h1>

          <p className="text-lg leading-8 text-muted-foreground">
            PixelMart is a digital marketplace that connects talented
            creators with people looking for quality digital products.
            We make discovering, buying, and selling digital products
            simple and accessible.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 font-semibold text-primary">
              OUR STORY
            </p>

            <h2 className="mb-6 text-3xl font-bold text-foreground">
              Making Digital Creativity Accessible
            </h2>

            <p className="mb-4 leading-8 text-muted-foreground">
              The digital world is full of creative people building
              useful resources, tools, and products. But finding the
              right platform to share and sell those creations can
              sometimes be challenging.
            </p>

            <p className="leading-8 text-muted-foreground">
              PixelMart aims to make that experience easier by bringing
              creators and customers together in one convenient
              marketplace.
            </p>
          </div>

          <div className="flex min-h-72 items-center justify-center rounded-2xl bg-primary/10 p-10">
            <div className="text-center">
              <div className="mb-4 text-7xl">🎨</div>
              <h3 className="text-2xl font-bold text-foreground">
                Creativity Without Limits
              </h3>
              <p className="mt-3 text-muted-foreground">
                Discover. Create. Share.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-card px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 font-semibold text-primary">
            OUR MISSION
          </p>

          <h2 className="mb-6 text-3xl font-bold text-foreground">
            Empowering Creators, Inspiring Buyers
          </h2>

          <p className="text-lg leading-8 text-muted-foreground">
            Our mission is to create a simple and trustworthy digital
            marketplace where creators can showcase their work and
            customers can discover valuable digital products with
            confidence.
          </p>
        </div>
      </section>

      {/* What We Offer */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="mb-3 font-semibold text-primary">
            WHY PIXELMART
          </p>

          <h2 className="text-3xl font-bold text-foreground">
            What Makes Us Different
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="mb-5 text-4xl">🛍️</div>
            <h3 className="mb-3 text-xl font-bold text-foreground">
              For Buyers
            </h3>
            <p className="leading-7 text-muted-foreground">
              Explore digital products, compare options, and find
              resources that match your needs.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="mb-5 text-4xl">🚀</div>
            <h3 className="mb-3 text-xl font-bold text-foreground">
              For Creators
            </h3>
            <p className="leading-7 text-muted-foreground">
              Showcase your creativity, publish digital products,
              and reach potential customers.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="mb-5 text-4xl">🤝</div>
            <h3 className="mb-3 text-xl font-bold text-foreground">
              For Everyone
            </h3>
            <p className="leading-7 text-muted-foreground">
              Enjoy a convenient marketplace experience designed
              to connect people through digital creativity.
            </p>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-primary px-6 py-16 text-center text-primary-foreground">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 text-3xl font-bold">
            Be Part of the PixelMart Community
          </h2>

          <p className="mb-8 leading-7 opacity-90">
            Whether you are looking for something useful or ready to
            share your creativity, there is a place for you at PixelMart.
          </p>
        </div>
      </section>
    </main>
  );
}
